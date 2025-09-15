'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Headphones, Download, Users, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const featuredTracks = [
    {
      id: '1',
      title: 'Ocean Ambience 3D',
      description: 'Immersive underwater soundscape with spatial audio',
      duration: '5:42',
      tags: ['ambient', 'nature', '3d'],
    },
    {
      id: '2',
      title: 'Urban Pulse',
      description: 'City sounds with dynamic spatial positioning',
      duration: '4:18',
      tags: ['urban', 'electronic', 'spatial'],
    },
    {
      id: '3',
      title: 'Forest Symphony',
      description: '3D nature recording with binaural audio',
      duration: '7:23',
      tags: ['nature', 'binaural', 'relaxing'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "C'XER 3D Audio Library",
            "alternateName": "C'XER",
            "description": "Immersive 3D audio library curated by MH IDRIS featuring spatial audio, binaural sound, and interactive 3D audio experiences",
            "url": "https://cxer.example.com",
            "creator": {
              "@type": "Person",
              "name": "MH IDRIS",
              "url": "https://cxer.example.com/about"
            },
            "potentialAction": {
              "@type": "ListenAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://cxer.example.com/library"
              }
            },
            "genre": ["Audio", "3D Audio", "Spatial Audio", "Binaural", "Sound Design"],
            "inLanguage": "en",
            "isAccessibleForFree": true,
            "keywords": "3D audio, spatial audio, binaural, audio library, sound design, immersive audio, Web Audio API, HRTF",
            "mainEntity": {
              "@type": "CreativeWork",
              "name": "3D Audio Collection",
              "description": "A curated collection of immersive 3D audio experiences and spatial sound recordings"
            }
          })
        }}
      />
      
      {/* Organization Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "C'XER",
            "alternateName": "C'XER 3D Audio Library",
            "description": "A curated 3D audio library featuring immersive spatial audio experiences",
            "url": "https://cxer.example.com",
            "logo": {
              "@type": "ImageObject",
              "url": "https://cxer.example.com/logo.svg"
            },
            "founder": {
              "@type": "Person",
              "name": "MH IDRIS"
            },
            "sameAs": [
              "https://twitter.com/cxer_audio",
              "https://github.com/mhidris"
            ],
            "knowsAbout": [
              "3D Audio",
              "Spatial Audio",
              "Binaural Recording",
              "Sound Design",
              "Web Audio API",
              "Audio Engineering"
            ]
          })
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center">
                <span className="text-white font-bold text-lg">C'</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
                XER
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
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
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="outline">
                Admin
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Audio Spheres Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full audio-sphere opacity-20 blur-xl"></div>
          <div className="absolute top-3/4 right-1/4 w-48 h-48 rounded-full audio-sphere opacity-20 blur-xl"></div>
          <div className="absolute top-1/2 left-3/4 w-24 h-24 rounded-full audio-sphere opacity-20 blur-xl"></div>
          <div className="absolute top-1/3 right-1/3 w-40 h-40 rounded-full audio-sphere opacity-20 blur-xl rotating"></div>
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold mb-4">
                <span className="bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
                  C'XER
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                3D Audio Library — Experience Sound in Three Dimensions
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-neon-cyan hover:bg-neon-cyan/90 text-black font-semibold neon-glow">
                <Play className="mr-2 h-5 w-5" />
                Explore Library
              </Button>
              <Button size="lg" variant="outline" className="border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:text-white">
                <Headphones className="mr-2 h-5 w-5" />
                Demo Experience
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <Card className="glass-effect border-neon-cyan/20">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Spatial Audio</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Interactive 3D sound positioning with binaural rendering
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-effect border-neon-magenta/20">
                <CardHeader>
                  <CardTitle className="text-neon-magenta">High Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Studio-grade audio with lossless streaming options
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-effect border-neon-cyan/20">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Curated Collection</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Hand-picked immersive audio experiences
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tracks */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              Featured Tracks
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our most popular 3D audio experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTracks.map((track) => (
              <Card key={track.id} className="glass-effect hover:neon-glow transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg group-hover:text-neon-cyan transition-colors">
                      {track.title}
                    </CardTitle>
                    <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardDescription>{track.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">{track.duration}</span>
                    <div className="flex gap-2">
                      {track.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Play className="mr-2 h-3 w-3" />
                      Play
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-neon-cyan to-neon-magenta hover:from-neon-cyan/90 hover:to-neon-magenta/90 text-black font-semibold">
              View Full Library
              <Headphones className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Admin Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Admin Portal</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Managed by MH IDRIS — Upload, manage, and curate the 3D audio collection
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-neon-cyan" />
                    Admin Access
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Secure dashboard for audio file management, metadata editing, and analytics
                  </p>
                  <Button variant="outline" className="w-full">
                    Admin Login
                  </Button>
                </CardContent>
              </Card>
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-neon-magenta" />
                    Group Hub
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Explore other websites and projects managed by MH IDRIS
                  </p>
                  <Button variant="outline" className="w-full">
                    View Group Sites
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t glass-effect">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center">
                <span className="text-white font-bold text-sm">C'</span>
              </div>
              <span className="text-sm text-muted-foreground">
                © 2024 C'XER. Managed by MH IDRIS.
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Privacy
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}