import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminEmail = 'admin@cxer.example';
  const adminPassword = 'admin123'; // In production, use a strong password

  // Check if admin user already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'MH IDRIS',
        role: 'admin',
        // In a real implementation, you would store the hashed password
        // For demo purposes, we're using simple password comparison
      },
    });

    console.log('✅ Admin user created:', adminUser.email);
  } else {
    console.log('ℹ️  Admin user already exists:', existingAdmin.email);
  }

  // Create some sample group links
  const sampleLinks = [
    {
      title: 'AudioLab Pro',
      url: 'https://audiolab.example.com',
      description: 'Professional audio editing and mastering suite with advanced spatial audio tools',
      iconUrl: '🎚️',
      isGroupLink: true,
    },
    {
      title: 'Spatial Sound Design',
      url: 'https://spatialsound.example.com',
      description: 'Educational platform for learning 3D audio design and immersive sound techniques',
      iconUrl: '🎓',
      isGroupLink: true,
    },
    {
      title: 'Game Audio Hub',
      url: 'https://gameaudio.example.com',
      description: 'Resources and tools for game developers working with interactive audio systems',
      iconUrl: '🎮',
      isGroupLink: true,
    },
  ];

  for (const linkData of sampleLinks) {
    const existingLink = await prisma.link.findFirst({
      where: {
        title: linkData.title,
        url: linkData.url,
      },
    });

    if (!existingLink) {
      // Get the admin user to associate with the link
      const adminUser = await prisma.user.findUnique({
        where: { email: adminEmail },
      });

      if (adminUser) {
        const link = await prisma.link.create({
          data: {
            ...linkData,
            addedBy: adminUser.id,
          },
        });
        console.log('✅ Group link created:', link.title);
      }
    } else {
      console.log('ℹ️  Group link already exists:', existingLink.title);
    }
  }

  // Create some sample audio files
  const sampleAudioFiles = [
    {
      title: 'Ocean Ambience 3D',
      slug: 'ocean-ambience-3d',
      description: 'Immersive underwater soundscape with spatial audio positioning',
      filename: 'uploads/ocean-ambience-3d.wav',
      mimeType: 'audio/wav',
      durationSec: 342,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 16400000,
      tags: JSON.stringify(['ambient', 'nature', '3d', 'underwater']),
      isPublic: true,
      allowDownload: true,
    },
    {
      title: 'Urban Pulse',
      slug: 'urban-pulse',
      description: 'City sounds with dynamic spatial positioning and urban atmosphere',
      filename: 'uploads/urban-pulse.mp3',
      mimeType: 'audio/mp3',
      durationSec: 258,
      sampleRate: 44100,
      channels: 2,
      sizeBytes: 12300000,
      tags: JSON.stringify(['urban', 'electronic', 'spatial', 'city']),
      isPublic: true,
      allowDownload: true,
    },
    {
      title: 'Forest Symphony',
      slug: 'forest-symphony',
      description: '3D nature recording with binaural audio and forest ambiance',
      filename: 'uploads/forest-symphony.flac',
      mimeType: 'audio/flac',
      durationSec: 443,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 21200000,
      tags: JSON.stringify(['nature', 'binaural', 'relaxing', 'forest']),
      isPublic: true,
      allowDownload: true,
    },
  ];

  for (const audioData of sampleAudioFiles) {
    const existingAudio = await prisma.audioFile.findUnique({
      where: { slug: audioData.slug },
    });

    if (!existingAudio) {
      // Get the admin user to associate with the audio file
      const adminUser = await prisma.user.findUnique({
        where: { email: adminEmail },
      });

      if (adminUser) {
        const audioFile = await prisma.audioFile.create({
          data: {
            ...audioData,
            uploadedBy: adminUser.id,
          },
        });
        console.log('✅ Audio file created:', audioFile.title);
      }
    } else {
      console.log('ℹ️  Audio file already exists:', existingAudio.title);
    }
  }

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });