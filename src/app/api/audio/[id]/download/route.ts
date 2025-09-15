import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Get audio file info
    const audioFile = await db.audioFile.findUnique({
      where: { id },
    });

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Audio file not found' },
        { status: 404 }
      );
    }

    if (!audioFile.isPublic) {
      return NextResponse.json(
        { error: 'Audio file is not public' },
        { status: 403 }
      );
    }

    if (!audioFile.allowDownload) {
      return NextResponse.json(
        { error: 'Downloads are not allowed for this file' },
        { status: 403 }
      );
    }

    // Get the file path
    const filePath = path.join(process.cwd(), 'public', audioFile.filename);
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: 'Audio file not found on disk' },
        { status: 404 }
      );
    }

    // Get file stats
    const stats = fs.statSync(filePath);
    const fileSize = stats.size;

    // Log the download
    await db.download.create({
      data: {
        audioId: id,
        ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    // Set headers for file download
    const headers = new Headers();
    headers.set('Content-Type', audioFile.mimeType);
    headers.set('Content-Length', fileSize.toString());
    headers.set('Content-Disposition', `attachment; filename="${audioFile.title}.${audioFile.mimeType.split('/')[1]}"`);
    headers.set('Cache-Control', 'public, max-age=3600');

    // Create read stream for the file
    const fileStream = fs.createReadStream(filePath);

    return new NextResponse(fileStream as any, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('Error downloading audio file:', error);
    return NextResponse.json(
      { error: 'Failed to download audio file' },
      { status: 500 }
    );
  }
}