import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const audioFile = await db.audioFile.findUnique({
      where: { id },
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
    });

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Audio file not found' },
        { status: 404 }
      );
    }

    // Format response
    const formattedFile = {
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
      plays: audioFile.downloads.length,
      downloads: audioFile.downloads.filter(d => d.timestamp).length,
      uploadedBy: audioFile.user.name || audioFile.user.email,
    };

    return NextResponse.json(formattedFile);
  } catch (error) {
    console.error('Error fetching audio file:', error);
    return NextResponse.json(
      { error: 'Failed to fetch audio file' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();

    const { title, description, tags, isPublic, allowDownload } = body;

    // Check if file exists
    const existingFile = await db.audioFile.findUnique({
      where: { id },
    });

    if (!existingFile) {
      return NextResponse.json(
        { error: 'Audio file not found' },
        { status: 404 }
      );
    }

    // Generate new slug if title changed
    let slug = existingFile.slug;
    if (title && title !== existingFile.title) {
      slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Check if new slug already exists
      const slugExists = await db.audioFile.findFirst({
        where: {
          slug,
          id: { not: id },
        },
      });

      if (slugExists) {
        return NextResponse.json(
          { error: 'A file with this title already exists.' },
          { status: 400 }
        );
      }
    }

    // Update audio file
    const updatedFile = await db.audioFile.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(slug && { slug }),
        ...(description !== undefined && { description }),
        ...(tags !== undefined && { tags: JSON.stringify(tags) }),
        ...(isPublic !== undefined && { isPublic }),
        ...(allowDownload !== undefined && { allowDownload }),
      },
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
    });

    // Format response
    const formattedFile = {
      id: updatedFile.id,
      title: updatedFile.title,
      slug: updatedFile.slug,
      description: updatedFile.description,
      durationSec: updatedFile.durationSec,
      sampleRate: updatedFile.sampleRate,
      channels: updatedFile.channels,
      sizeBytes: updatedFile.sizeBytes,
      mimeType: updatedFile.mimeType,
      tags: updatedFile.tags ? JSON.parse(updatedFile.tags) : [],
      uploadedAt: updatedFile.uploadedAt,
      isPublic: updatedFile.isPublic,
      allowDownload: updatedFile.allowDownload,
      plays: updatedFile.downloads.length,
      downloads: updatedFile.downloads.filter(d => d.timestamp).length,
      uploadedBy: updatedFile.user.name || updatedFile.user.email,
    };

    return NextResponse.json(formattedFile);
  } catch (error) {
    console.error('Error updating audio file:', error);
    return NextResponse.json(
      { error: 'Failed to update audio file' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Check if file exists
    const existingFile = await db.audioFile.findUnique({
      where: { id },
    });

    if (!existingFile) {
      return NextResponse.json(
        { error: 'Audio file not found' },
        { status: 404 }
      );
    }

    // In a real implementation, you would:
    // 1. Delete the file from S3 or other storage
    // 2. Delete the waveform image
    // 3. Delete database records

    // Delete downloads first (due to foreign key constraint)
    await db.download.deleteMany({
      where: { audioId: id },
    });

    // Delete audio file
    await db.audioFile.delete({
      where: { id },
    });

    return NextResponse.json({
      message: 'Audio file deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting audio file:', error);
    return NextResponse.json(
      { error: 'Failed to delete audio file' },
      { status: 500 }
    );
  }
}