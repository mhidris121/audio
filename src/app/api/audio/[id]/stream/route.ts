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

    // Set headers
    const headers = new Headers();
    headers.set('Content-Type', audioFile.mimeType);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Cache-Control', 'public, max-age=3600');

    // Handle range requests for streaming
    const range = request.headers.get('range');
    if (range) {
      const bytesPrefix = 'bytes=';
      if (range.startsWith(bytesPrefix)) {
        const bytesRange = range.substring(bytesPrefix.length);
        const parts = bytesRange.split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

        if (start >= fileSize || end >= fileSize || start > end) {
          return NextResponse.json(
            { error: 'Invalid range request' },
            { status: 416 }
          );
        }

        headers.set('Content-Range', `bytes ${start}-${end}/${fileSize}`);
        headers.set('Content-Length', (end - start + 1).toString());

        // Create read stream for the specific range
        const fileStream = fs.createReadStream(filePath, { start, end });

        // Log the play (in a real implementation, you might want to debounce this)
        await db.download.create({
          data: {
            audioId: id,
            ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
            userAgent: request.headers.get('user-agent') || 'unknown',
          },
        });

        return new NextResponse(fileStream as any, {
          status: 206,
          headers,
        });
      }
    }

    // Full file request
    headers.set('Content-Length', fileSize.toString());

    // Log the play
    await db.download.create({
      data: {
        audioId: id,
        ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    // Create read stream for the full file
    const fileStream = fs.createReadStream(filePath);

    return new NextResponse(fileStream as any, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('Error streaming audio file:', error);
    return NextResponse.json(
      { error: 'Failed to stream audio file' },
      { status: 500 }
    );
  }
}