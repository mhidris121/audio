'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Globe, Code, Music, Video, Gamepad, BookOpen, Users } from 'lucide-react';
import Link from 'next/link';

interface GroupSite {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  icon: string;
  tags: string[];
  featured: boolean;
}

export default function GroupPage() {
  const groupSites: GroupSite[] = [
    {
      id: '1',
      title: 'AudioLab Pro',
      description: 'Professional audio editing and mastering suite with advanced spatial audio tools',
      url: 'https://audiolab.example.com',
      category: 'Audio Production',
      icon: '🎚️',
      tags: ['audio', 'production', 'tools', 'professional'],
      featured: true,
    },
    {
      id: '2',
      title: 'Spatial Sound Design',
      description: 'Educational platform for learning 3D audio design and immersive sound techniques',
      url: 'https://spatialsound.example.com',
      category: 'Education',
      icon: '🎓',
      tags: ['education', 'tutorial', '3d audio', 'learning'],
      featured: true,
    },
    {
      id: '3',
      title: 'Game Audio Hub',
      description: 'Resources and tools for game developers working with interactive audio systems',
      url: 'https://gameaudio.example.com',
      category: 'Game Development',
      icon: '🎮',
      tags: ['gaming', 'audio', 'development', 'interactive'],
      featured: false,
    },
    {
      id: '4',
      title: 'VR Audio Experience',
      description: 'Virtual reality audio experiences and binaural sound demonstrations',
      url: 'https://vraudio.example.com',
      category: 'VR/AR',
      icon: '🥽',
      tags: ['vr', 'ar', 'binaural', 'immersive'],
      featured: true,
    },
    {
      id: '5',
      title: 'Music Theory 3D',
      description: 'Interactive music theory lessons with 3D sound visualization',
      url: 'https://musictheory3d.example.com',
      category: 'Education',
      icon: '🎼',
      tags: ['music', 'theory', 'education', 'interactive'],
      featured: false,
    },
    {
      id: '6',
      title: 'Field Recording Archive',
      description: 'Curated collection of high-quality field recordings from around the world',
      url: 'https://fieldrecording.example.com',
      category: 'Audio Library',
      icon: '🌍',
      tags: ['field recording', 'archive', 'nature', 'soundscape'],
      featured: false,
    },
    {
      id: '7',
      title: 'Audio Programming Blog',
      description: 'Technical articles and tutorials about Web Audio API and audio programming',
      url: 'https://audioprogramming.example.com',
      category: 'Blog',
      icon: '💻',
      tags: ['programming', 'web audio', 'tutorial', 'technical'],
      featured: false,
    },
    {
      id: '8',
      title: 'Sound Design Community',
      description: 'Community forum for sound designers to share work and collaborate',
      url: 'https://sounddesign.example.com',
      category: 'Community',
      icon: '👥',
      tags: ['community', 'forum', 'collaboration', 'sound design'],
      featured: false,
    },
  ];

  const categories = [
    { name: 'All', count: groupSites.length, icon: '🌐' },
    { name: 'Featured', count: groupSites.filter(s => s.featured).length, icon: '⭐' },
    { name: 'Audio Production', count: groupSites.filter(s => s.category === 'Audio Production').length, icon: '🎚️' },
    { name: 'Education', count: groupSites.filter(s => s.category === 'Education').length, icon: '🎓' },
    { name: 'Game Development', count: groupSites.filter(s => s.category === 'Game Development').length, icon: '🎮' },
    { name: 'VR/AR', count: groupSites.filter(s => s.category === 'VR/AR').length, icon: '🥽' },
  ];

  const getCategoryIcon = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'Audio Production': '🎚️',
      'Education': '🎓',
      'Game Development': '🎮',
      'VR/AR': '🥽',
      'Audio Library': '🌍',
      'Blog': '💻',
      'Community': '👥',
    };
    return categoryMap[category] || '🌐';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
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
              <Link href="/group" className="text-neon-cyan font-semibold">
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

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
            Group Hub
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore other websites and projects where MH IDRIS is admin. Discover a diverse collection of audio-related platforms, tools, and communities.
          </p>
          <div className="flex justify-center gap-4">
            <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
              <Users className="w-3 h-3 mr-1" />
              {groupSites.length} Projects
            </Badge>
            <Badge variant="secondary" className="bg-neon-magenta/20 text-neon-magenta">
              <Globe className="w-3 h-3 mr-1" />
              {categories.length - 1} Categories
            </Badge>
            <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
              <Code className="w-3 h-3 mr-1" />
              Open Source
            </Badge>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-neon-cyan">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card
                key={category.name}
                className="glass-effect hover:neon-glow transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="font-medium text-sm">{category.name}</div>
                  <div className="text-xs text-muted-foreground">{category.count} sites</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Sites */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-neon-cyan flex items-center gap-2">
            ⭐ Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupSites
              .filter(site => site.featured)
              .map((site) => (
                <Card key={site.id} className="glass-effect hover:neon-glow transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl">{site.icon}</div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-neon-cyan transition-colors">
                            {site.title}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            {getCategoryIcon(site.category)}
                            {site.category}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                        Featured
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {site.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {site.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full group-hover:border-neon-cyan group-hover:text-neon-cyan transition-colors"
                      onClick={() => window.open(site.url, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Visit Site
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>

        {/* All Sites */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-neon-magenta">All Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupSites.map((site) => (
              <Card key={site.id} className="glass-effect hover:neon-glow transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-3xl">{site.icon}</div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-neon-magenta transition-colors">
                          {site.title}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1">
                          {getCategoryIcon(site.category)}
                          {site.category}
                        </CardDescription>
                      </div>
                    </div>
                    {site.featured && (
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                        ⭐
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {site.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {site.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {site.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{site.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full group-hover:border-neon-magenta group-hover:text-neon-magenta transition-colors"
                    onClick={() => window.open(site.url, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Visit Site
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <Card className="glass-effect mt-12">
          <CardHeader>
            <CardTitle className="text-neon-cyan flex items-center gap-2">
              <Users className="h-5 w-5" />
              Group Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-cyan mb-2">{groupSites.length}</div>
                <div className="text-sm text-muted-foreground">Total Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-magenta mb-2">
                  {groupSites.filter(s => s.featured).length}
                </div>
                <div className="text-sm text-muted-foreground">Featured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-cyan mb-2">{categories.length - 1}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-magenta mb-2">100K+</div>
                <div className="text-sm text-muted-foreground">Total Users</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="glass-effect mt-8">
          <CardContent className="text-center py-8">
            <h3 className="text-2xl font-bold mb-4">Have a Project to Add?</h3>
            <p className="text-muted-foreground mb-6">
              If you have a project that you think would be a good fit for the MH IDRIS group, get in touch!
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/contact">
                <Button className="bg-neon-cyan hover:bg-neon-cyan/90 text-black">
                  Contact MH IDRIS
                </Button>
              </Link>
              <Link href="/library">
                <Button variant="outline" className="border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:text-white">
                  Browse C'XER Library
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}