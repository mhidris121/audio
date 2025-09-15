'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Download, Share, Heart, Clock, Headphones, FileAudio, Waveform } from 'lucide-react';
import Link from 'next/link';
import AudioPlayer3D from '@/components/AudioPlayer3D';

interface TrackData {
  id: string;
  title: string;
  slug: string;
  description?: string;
  durationSec?: number;
  sampleRate?: number;
  channels?: number;
  sizeBytes?: number;
  mimeType: string;
  filename?: string;
  tags?: string;
  uploadedAt: string;
  isPublic: boolean;
  allowDownload: boolean;
  plays: number;
  downloads: number;
}

export default function TrackPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [track, setTrack] = useState<TrackData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [show3DPlayer, setShow3DPlayer] = useState(false);

  // Mock track data
  const mockTracks: { [key: string]: TrackData } = {
    'ocean-ambience-3d': {
      id: '1',
      title: 'Ocean Ambience 3D',
      slug: 'ocean-ambience-3d',
      filename: 'uploads/ocean-ambience-3d.wav',
      description: 'Immersive underwater soundscape with spatial audio positioning. This track features realistic ocean sounds recorded with binaural microphones, creating a truly immersive 3D audio experience. Listen as the waves crash around you in three-dimensional space.',
      durationSec: 342,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 16400000,
      mimeType: 'audio/wav',
      tags: '["ambient", "nature", "3d", "underwater", "binaural"]',
      uploadedAt: '2024-01-15T10:30:00Z',
      isPublic: true,
      allowDownload: true,
      plays: 1247,
      downloads: 89,
    },
    'urban-pulse': {
      id: '2',
      title: 'Urban Pulse',
      slug: 'urban-pulse',
      filename: 'uploads/urban-pulse.mp3',
      description: 'City sounds with dynamic spatial positioning and urban atmosphere. Experience the heartbeat of the city with carefully positioned audio sources that create a realistic urban environment. From distant traffic to nearby footsteps, every sound has its place in 3D space.',
      durationSec: 258,
      sampleRate: 44100,
      channels: 2,
      sizeBytes: 12300000,
      mimeType: 'audio/mp3',
      tags: '["urban", "electronic", "spatial", "city", "atmospheric"]',
      uploadedAt: '2024-01-14T15:45:00Z',
      isPublic: true,
      allowDownload: true,
      plays: 892,
      downloads: 156,
    },
    'forest-symphony': {
      id: '3',
      title: 'Forest Symphony',
      slug: 'forest-symphony',
      filename: 'uploads/forest-symphony.flac',
      description: '3D nature recording with binaural audio and forest ambiance. Immerse yourself in a pristine forest environment where birds sing from specific directions, wind rustles through trees at varying distances, and streams flow naturally through the soundscape.',
      durationSec: 443,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 21200000,
      mimeType: 'audio/flac',
      tags: '["nature", "binaural", "relaxing", "forest", "wildlife"]',
      uploadedAt: '2024-01-13T09:20:00Z',
      isPublic: true,
      allowDownload: true,
      plays: 2156,
      downloads: 234,
    },
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const trackData = mockTracks[slug];
      setTrack(trackData || null);
      setIsLoading(false);
    }, 1000);
  }, [slug]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading track...</p>
        </div>
      </div>
    );
  }

  if (!track) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Track Not Found</h1>
          <p className="text-muted-foreground mb-4">The requested track could not be found.</p>
          <Link href="/library">
            <Button>Back to Library</Button>
          </Link>
        </div>
      </div>
    );
  }

  const tags = track.tags ? JSON.parse(track.tags) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/library">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C'</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
                  XER
                </h1>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-foreground hover:text-neon-cyan transition-colors">
                Home
              </Link>
              <Link href="/library" className="text-foreground hover:text-neon-cyan transition-colors">
                Library
              </Link>
              <Link href="/about" className="text-foreground hover:text-neon-cyan transition-colors">
                About
              </Link>
              <Link href="/group" className="text-foreground hover:text-neon-cyan transition-colors">
                Group
              </Link>
              <Link href="/contact" className="text-foreground hover:text-neon-cyan transition-colors">
                Contact
              </Link>
            </nav>
            <Button variant="outline">
              Admin
            </Button>
          </div>
        </div>
      </header>

      {show3DPlayer ? (
        <AudioPlayer3D
          audioUrl={track.filename ? `/${track.filename}` : undefined}
          title={track.title}
          autoPlay={true}
        />
      ) : (
        <div className="container mx-auto px-4 py-8">
          {/* Track Header */}
          <div className="glass-effect rounded-lg p-8 mb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-magenta p-1">
                  <div className="w-full h-full rounded-lg bg-background flex items-center justify-center">
                    <Waveform className="h-24 w-24 text-neon-cyan" />
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h1 className="text-4xl font-bold">{track.title}</h1>
                  <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
                    3D Audio
                  </Badge>
                  <Badge variant="outline">
                    {track.mimeType.split('/')[1].toUpperCase()}
                  </Badge>
                </div>
                
                <p className="text-lg text-muted-foreground mb-6">
                  {track.description}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Clock className="h-4 w-4 text-muted-foreground mr-1" />
                      <span className="text-sm text-muted-foreground">Duration</span>
                    </div>
                    <span className="font-semibold">{formatDuration(track.durationSec || 0)}</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Headphones className="h-4 w-4 text-muted-foreground mr-1" />
                      <span className="text-sm text-muted-foreground">Quality</span>
                    </div>
                    <span className="font-semibold">{track.sampleRate ? `${track.sampleRate/1000}kHz` : 'N/A'}</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <FileAudio className="h-4 w-4 text-muted-foreground mr-1" />
                      <span className="text-sm text-muted-foreground">Size</span>
                    </div>
                    <span className="font-semibold">{formatFileSize(track.sizeBytes || 0)}</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Heart className="h-4 w-4 text-muted-foreground mr-1" />
                      <span className="text-sm text-muted-foreground">Plays</span>
                    </div>
                    <span className="font-semibold">{track.plays.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag: string) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <Button 
                    size="lg" 
                    className="bg-neon-cyan hover:bg-neon-cyan/90 text-black"
                    onClick={() => setShow3DPlayer(true)}
                  >
                    <Waveform className="mr-2 h-5 w-5" />
                    Play in 3D
                  </Button>
                  {track.allowDownload && (
                    <Button size="lg" variant="outline">
                      <Download className="mr-2 h-5 w-5" />
                      Download
                    </Button>
                  )}
                  <Button size="lg" variant="outline">
                    <Share className="mr-2 h-5 w-5" />
                    Share
                  </Button>
                  <Button size="lg" variant="outline">
                    <Heart className="mr-2 h-5 w-5" />
                    Favorite
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Track Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Waveform Preview */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Waveform Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-32 bg-muted/20 rounded-lg flex items-center justify-center">
                    <Waveform className="h-16 w-16 text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Waveform visualization</span>
                  </div>
                </CardContent>
              </Card>

              {/* Audio Information */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Technical Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Sample Rate:</span>
                      <span className="ml-2 font-medium">{track.sampleRate} Hz</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Bit Depth:</span>
                      <span className="ml-2 font-medium">16-bit</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Channels:</span>
                      <span className="ml-2 font-medium">{track.channels} (Stereo)</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Format:</span>
                      <span className="ml-2 font-medium">{track.mimeType.split('/')[1].toUpperCase()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">File Size:</span>
                      <span className="ml-2 font-medium">{formatFileSize(track.sizeBytes || 0)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="ml-2 font-medium">{formatDuration(track.durationSec || 0)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">About This Track</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {track.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Uploaded on {formatDate(track.uploadedAt)}</span>
                      <span>{track.downloads} downloads</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* 3D Audio Features */}
              <Card className="glass-effect border-neon-cyan/20">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">3D Audio Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Spatial Audio</span>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      Enabled
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Binaural Rendering</span>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      Enabled
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">HRTF Support</span>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      Available
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Interactive Positioning</span>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      Enabled
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-effect border-neon-magenta/20">
                <CardHeader>
                  <CardTitle className="text-neon-magenta">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setShow3DPlayer(true)}
                  >
                    <Waveform className="mr-2 h-4 w-4" />
                    Open 3D Player
                  </Button>
                  {track.allowDownload && (
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="mr-2 h-4 w-4" />
                      Download File
                    </Button>
                  )}
                  <Button variant="outline" className="w-full justify-start">
                    <Share className="mr-2 h-4 w-4" />
                    Copy Link
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Heart className="mr-2 h-4 w-4" />
                    Add to Favorites
                  </Button>
                </CardContent>
              </Card>

              {/* Related Tracks */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Related Tracks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3 p-2 rounded hover:bg-white/5 cursor-pointer">
                    <div className="w-12 h-12 rounded bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center">
                      <Waveform className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">Urban Pulse</div>
                      <div className="text-xs text-muted-foreground">4:18 • Electronic</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-2 rounded hover:bg-white/5 cursor-pointer">
                    <div className="w-12 h-12 rounded bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center">
                      <Waveform className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm">Forest Symphony</div>
                      <div className="text-xs text-muted-foreground">7:23 • Nature</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}