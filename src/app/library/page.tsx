'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Play, Download, Search, Filter, Clock, Headphones, FileAudio } from 'lucide-react';
import Link from 'next/link';

interface AudioFile {
  id: string;
  title: string;
  slug: string;
  description?: string;
  durationSec?: number;
  sampleRate?: number;
  channels?: number;
  sizeBytes?: number;
  mimeType: string;
  tags?: string;
  uploadedAt: string;
  isPublic: boolean;
  allowDownload: boolean;
}

export default function LibraryPage() {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [filteredFiles, setFilteredFiles] = useState<AudioFile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [durationRange, setDurationRange] = useState([0, 600]); // 0 to 10 minutes
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for demonstration
  const mockAudioFiles: AudioFile[] = [
    {
      id: '1',
      title: 'Ocean Ambience 3D',
      slug: 'ocean-ambience-3d',
      description: 'Immersive underwater soundscape with spatial audio positioning',
      durationSec: 342,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 16400000,
      mimeType: 'audio/wav',
      tags: '["ambient", "nature", "3d", "underwater"]',
      uploadedAt: '2024-01-15T10:30:00Z',
      isPublic: true,
      allowDownload: true,
    },
    {
      id: '2',
      title: 'Urban Pulse',
      slug: 'urban-pulse',
      description: 'City sounds with dynamic spatial positioning and urban atmosphere',
      durationSec: 258,
      sampleRate: 44100,
      channels: 2,
      sizeBytes: 12300000,
      mimeType: 'audio/mp3',
      tags: '["urban", "electronic", "spatial", "city"]',
      uploadedAt: '2024-01-14T15:45:00Z',
      isPublic: true,
      allowDownload: true,
    },
    {
      id: '3',
      title: 'Forest Symphony',
      slug: 'forest-symphony',
      description: '3D nature recording with binaural audio and forest ambiance',
      durationSec: 443,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 21200000,
      mimeType: 'audio/flac',
      tags: '["nature", "binaural", "relaxing", "forest"]',
      uploadedAt: '2024-01-13T09:20:00Z',
      isPublic: true,
      allowDownload: true,
    },
    {
      id: '4',
      title: 'Digital Dreams',
      slug: 'digital-dreams',
      description: 'Electronic soundscape with futuristic 3D audio effects',
      durationSec: 312,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 15000000,
      mimeType: 'audio/wav',
      tags: '["electronic", "futuristic", "3d", "digital"]',
      uploadedAt: '2024-01-12T14:15:00Z',
      isPublic: true,
      allowDownload: false,
    },
    {
      id: '5',
      title: 'Mountain Echo',
      slug: 'mountain-echo',
      description: 'Majestic mountain sounds with natural reverberation and spatial audio',
      durationSec: 385,
      sampleRate: 48000,
      channels: 2,
      sizeBytes: 18400000,
      mimeType: 'audio/flac',
      tags: '["nature", "mountain", "spatial", "acoustic"]',
      uploadedAt: '2024-01-11T11:30:00Z',
      isPublic: true,
      allowDownload: true,
    },
    {
      id: '6',
      title: 'Cosmic Journey',
      slug: 'cosmic-journey',
      description: 'Space-themed ambient audio with 3D positioning and ethereal sounds',
      durationSec: 480,
      sampleRate: 44100,
      channels: 2,
      sizeBytes: 23000000,
      mimeType: 'audio/mp3',
      tags: '["ambient", "space", "cosmic", "ethereal"]',
      uploadedAt: '2024-01-10T16:45:00Z',
      isPublic: true,
      allowDownload: true,
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAudioFiles(mockAudioFiles);
      setFilteredFiles(mockAudioFiles);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = audioFiles;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(file => 
        file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        file.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Tag filter
    if (selectedTag !== 'all') {
      filtered = filtered.filter(file => {
        const tags = file.tags ? JSON.parse(file.tags) : [];
        return tags.includes(selectedTag);
      });
    }

    // Duration filter
    filtered = filtered.filter(file => {
      if (!file.durationSec) return true;
      return file.durationSec >= durationRange[0] && file.durationSec <= durationRange[1];
    });

    // Sort
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime());
        break;
      case 'duration-asc':
        filtered.sort((a, b) => (a.durationSec || 0) - (b.durationSec || 0));
        break;
      case 'duration-desc':
        filtered.sort((a, b) => (b.durationSec || 0) - (a.durationSec || 0));
        break;
      case 'title-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    setFilteredFiles(filtered);
  }, [audioFiles, searchTerm, selectedTag, durationRange, sortBy]);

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

  const getAllTags = () => {
    const tagSet = new Set<string>();
    audioFiles.forEach(file => {
      if (file.tags) {
        const tags = JSON.parse(file.tags);
        tags.forEach((tag: string) => tagSet.add(tag));
      }
    });
    return Array.from(tagSet);
  };

  const tags = getAllTags();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading audio library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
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
              <Link href="/" className="text-foreground hover:text-neon-cyan transition-colors">
                Home
              </Link>
              <Link href="/library" className="text-neon-cyan font-semibold">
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
              <Button variant="outline">
                Admin
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
            Audio Library
          </h1>
          <p className="text-lg text-muted-foreground">
            Explore our collection of immersive 3D audio experiences
          </p>
        </div>

        {/* Filters Section */}
        <div className="glass-effect rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tracks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Tag Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Tags</label>
              <Select value={selectedTag} onValueChange={setSelectedTag}>
                <SelectTrigger>
                  <SelectValue placeholder="Select tag" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tags</SelectItem>
                  {tags.map(tag => (
                    <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="duration-asc">Duration (Shortest)</SelectItem>
                  <SelectItem value="duration-desc">Duration (Longest)</SelectItem>
                  <SelectItem value="title-asc">Title (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Count */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Results</label>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <FileAudio className="h-4 w-4" />
                <span>{filteredFiles.length} tracks found</span>
              </div>
            </div>
          </div>

          {/* Duration Range Filter */}
          <div className="mt-4 space-y-2">
            <label className="text-sm font-medium">
              Duration: {formatDuration(durationRange[0])} - {formatDuration(durationRange[1])}
            </label>
            <Slider
              value={durationRange}
              onValueChange={setDurationRange}
              max={600}
              min={0}
              step={30}
              className="w-full"
            />
          </div>
        </div>

        {/* Audio Files Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFiles.map((file) => {
            const tags = file.tags ? JSON.parse(file.tags) : [];
            
            return (
              <Card key={file.id} className="glass-effect hover:neon-glow transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg group-hover:text-neon-cyan transition-colors line-clamp-1">
                      {file.title}
                    </CardTitle>
                    <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {file.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* File Info */}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>{file.durationSec ? formatDuration(file.durationSec) : 'N/A'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Headphones className="h-3 w-3 text-muted-foreground" />
                        <span>{file.sampleRate ? `${file.sampleRate/1000}kHz` : 'N/A'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FileAudio className="h-3 w-3 text-muted-foreground" />
                        <span>{file.sizeBytes ? formatFileSize(file.sizeBytes) : 'N/A'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs bg-muted px-1 rounded">
                          {file.mimeType.split('/')[1].toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {tags.slice(0, 3).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Play className="mr-2 h-3 w-3" />
                        Play 3D
                      </Button>
                      {file.allowDownload && (
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* No Results */}
        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <FileAudio className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No tracks found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedTag('all');
              setDurationRange([0, 600]);
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}