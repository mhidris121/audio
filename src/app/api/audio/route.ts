import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const search = searchParams.get('search') || '';
    const tag = searchParams.get('tag') || '';
    const sortBy = searchParams.get('sort') || 'newest';

    const offset = (page - 1) * limit;

    // Build where clause
    let whereClause: any = {
      isPublic: true,
    };

    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (tag) {
      whereClause.tags = {
        contains: tag,
      };
    }

    // Build order by
    let orderBy: any = { uploadedAt: 'desc' };
    switch (sortBy) {
      case 'oldest':
        orderBy = { uploadedAt: 'asc' };
        break;
      case 'duration-asc':
        orderBy = { durationSec: 'asc' };
        break;
      case 'duration-desc':
        orderBy = { durationSec: 'desc' };
        break;
      case 'title-asc':
        orderBy = { title: 'asc' };
        break;
      case 'plays':
        orderBy = { downloads: { _count: 'desc' } };
        break;
    }

    // Get audio files with download count
    const audioFiles = await db.audioFile.findMany({
      where: whereClause,
      include: {
        downloads: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy,
      skip: offset,
      take: limit,
    });

    // Get total count for pagination
    const total = await db.audioFile.count({ where: whereClause });

    // Format response
    const formattedFiles = audioFiles.map((file) => ({
      id: file.id,
      title: file.title,
      slug: file.slug,
      description: file.description,
      durationSec: file.durationSec,
      sampleRate: file.sampleRate,
      channels: file.channels,
      sizeBytes: file.sizeBytes,
      mimeType: file.mimeType,
      tags: file.tags ? JSON.parse(file.tags) : [],
      uploadedAt: file.uploadedAt,
      isPublic: file.isPublic,
      allowDownload: file.allowDownload,
      plays: file.downloads.length,
      downloads: file.downloads.filter(d => d.timestamp).length,
      uploadedBy: file.user.name || file.user.email,
    }));

    return NextResponse.json({
      data: formattedFiles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching audio files:', error);
    return NextResponse.json(
      { error: 'Failed to fetch audio files' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const tags = formData.get('tags') as string;
    const isPublic = formData.get('isPublic') === 'true';
    const allowDownload = formData.get('allowDownload') === 'true';

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['audio/mp3', 'audio/wav', 'audio/flac', 'audio/ogg'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only MP3, WAV, FLAC, and OGG are allowed.' },
        { status: 400 }
      );
    }

    // Validate file size (200MB limit)
    const maxSize = 200 * 1024 * 1024; // 200MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 200MB.' },
        { status: 400 }
      );
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Check if slug already exists
    const existingFile = await db.audioFile.findUnique({
      where: { slug },
    });

    if (existingFile) {
      return NextResponse.json(
        { error: 'A file with this title already exists.' },
        { status: 400 }
      );
    }

    // Get user info from headers (set by middleware)
    const userId = request.headers.get('user-id');
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Check if slug already exists
    const existingFile = await db.audioFile.findUnique({
      where: { slug },
    });

    if (existingFile) {
      return NextResponse.json(
        { error: 'A file with this title already exists.' },
        { status: 400 }
      );
    }

    // Create uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Generate filename
    const fileExtension = file.name.split('.').pop();
    const filename = `${slug}.${fileExtension}`;
    const filePath = path.join(uploadsDir, filename);

    // Save the file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(filePath, buffer);

    // Extract metadata using a simple approach (in production, use ffprobe)
    const metadata = await extractAudioMetadata(buffer, file.type);
    
    // Generate waveform image filename (placeholder for now)
    const waveformFilename = `${slug}-waveform.png`;
    const waveformImagePath = path.join(uploadsDir, waveformFilename);

    // Create a simple waveform visualization (in production, use a proper library)
    await generateWaveform(buffer, waveformImagePath);

    // Create database record
    const audioFile = await db.audioFile.create({
      data: {
        title,
        slug,
        description,
        filename: `uploads/${filename}`,
        mimeType: file.type,
        sizeBytes: file.size,
        waveformImageKey: `uploads/${waveformFilename}`,
        tags: JSON.stringify(tags ? tags.split(',').map(t => t.trim()) : []),
        isPublic,
        allowDownload,
        uploadedBy: userId,
        durationSec: metadata.duration,
        sampleRate: metadata.sampleRate,
        channels: metadata.channels,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json({
      id: audioFile.id,
      title: audioFile.title,
      slug: audioFile.slug,
      description: audioFile.description,
      durationSec: audioFile.durationSec,
      sampleRate: audioFile.sampleRate,
      channels: audioFile.channels,
      sizeBytes: audioFile.sizeBytes,
      mimeType: audioFile.mimeType,
      tags: audioFile.tags ? JSON.parse(audioFile.tags) : [],
      uploadedAt: audioFile.uploadedAt,
      isPublic: audioFile.isPublic,
      allowDownload: audioFile.allowDownload,
      plays: 0,
      downloads: 0,
      uploadedBy: audioFile.user.name || audioFile.user.email,
    });
  } catch (error) {
    console.error('Error creating audio file:', error);
    return NextResponse.json(
      { error: 'Failed to create audio file' },
      { status: 500 }
    );
  }
}

// Helper function to extract audio metadata
async function extractAudioMetadata(buffer: Buffer, mimeType: string): Promise<{
  duration: number;
  sampleRate: number;
  channels: number;
}> {
  // This is a simplified metadata extraction
  // In production, you would use a library like ffprobe or music-metadata
  
  // Default values
  const metadata = {
    duration: 180, // Default 3 minutes
    sampleRate: 48000, // Default sample rate
    channels: 2, // Default stereo
  };

  // Simple heuristic-based extraction (very basic)
  // In real implementation, use proper audio analysis libraries
  
  // Estimate duration based on file size and typical bitrates
  const fileSize = buffer.length;
  let estimatedBitrate = 320; // kbps for MP3
  if (mimeType === 'audio/wav') {
    estimatedBitrate = 1411; // kbps for CD quality WAV
  } else if (mimeType === 'audio/flac') {
    estimatedBitrate = 800; // kbps for typical FLAC
  } else if (mimeType === 'audio/ogg') {
    estimatedBitrate = 192; // kbps for OGG
  }
  
  // Calculate duration: (fileSize * 8) / (bitrate * 1000)
  metadata.duration = Math.round((fileSize * 8) / (estimatedBitrate * 1000));
  
  // Ensure minimum duration
  if (metadata.duration < 1) metadata.duration = 1;
  if (metadata.duration > 3600) metadata.duration = 3600; // Max 1 hour

  return metadata;
}

// Helper function to generate waveform image
async function generateWaveform(buffer: Buffer, outputPath: string): Promise<void> {
  // This is a simplified waveform generation
  // In production, you would use a proper audio visualization library
  
  try {
    // Create a simple canvas-based waveform
    const { createCanvas } = await import('canvas');
    const canvas = createCanvas(800, 200);
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = '#0b0f14';
    ctx.fillRect(0, 0, 800, 200);
    
    // Generate random waveform data (in production, analyze actual audio)
    const waveformSamples = 200;
    const samples = [];
    for (let i = 0; i < waveformSamples; i++) {
      samples.push(Math.random() * 100 + 50); // Random height between 50-150
    }
    
    // Draw waveform
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const barWidth = 800 / waveformSamples;
    for (let i = 0; i < samples.length; i++) {
      const x = i * barWidth;
      const height = samples[i];
      const y = (200 - height) / 2;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    
    ctx.stroke();
    
    // Add gradient overlay
    const gradient = ctx.createLinearGradient(0, 0, 800, 0);
    gradient.addColorStop(0, '#00ffff40');
    gradient.addColorStop(0.5, '#ff00ff40');
    gradient.addColorStop(1, '#00ffff40');
    
    ctx.fillStyle = gradient;
    for (let i = 0; i < samples.length; i++) {
      const x = i * barWidth;
      const height = samples[i];
      const y = (200 - height) / 2;
      ctx.fillRect(x, y, barWidth - 1, height);
    }
    
    // Save the image
    const out = fs.createWriteStream(outputPath);
    const stream = canvas.createPNGStream();
    stream.pipe(out);
    
    await new Promise((resolve, reject) => {
      out.on('finish', resolve);
      out.on('error', reject);
    });
    
  } catch (error) {
    console.error('Error generating waveform:', error);
    // Create a placeholder image if canvas fails
    const placeholderSvg = `
      <svg width="800" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="200" fill="#0b0f14"/>
        <text x="400" y="100" text-anchor="middle" fill="#00ffff" font-family="Arial" font-size="16">
          Waveform Visualization
        </text>
      </svg>
    `;
    
    fs.writeFileSync(outputPath, placeholderSvg);
  }
}