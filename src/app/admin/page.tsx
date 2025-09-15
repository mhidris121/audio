'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Upload, 
  Play, 
  Pause, 
  Download, 
  Trash2, 
  Edit, 
  Plus, 
  BarChart3, 
  Users, 
  FileAudio,
  Settings,
  LogOut,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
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
  plays: number;
  downloads: number;
}

interface UploadStats {
  totalFiles: number;
  totalSize: number;
  totalPlays: number;
  totalDownloads: number;
  recentUploads: number;
}

export default function AdminPage() {
  const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    tags: '',
    isPublic: true,
    allowDownload: true,
  });

  // Mock data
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
      plays: 1247,
      downloads: 89,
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
      plays: 892,
      downloads: 156,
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
      plays: 2156,
      downloads: 234,
    },
  ];

  const mockStats: UploadStats = {
    totalFiles: 24,
    totalSize: 512000000, // 512 MB
    totalPlays: 15420,
    totalDownloads: 892,
    recentUploads: 5,
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAudioFiles(mockAudioFiles);
      setIsLoading(false);
    }, 1000);
  }, []);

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
      month: 'short',
      day: 'numeric',
    });
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadForm({
        ...uploadForm,
        title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
      });
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setSelectedFile(null);
          setUploadForm({
            title: '',
            description: '',
            tags: '',
            isPublic: true,
            allowDownload: true,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const deleteAudioFile = (id: string) => {
    setAudioFiles(prev => prev.filter(file => file.id !== id));
  };

  const togglePublic = (id: string) => {
    setAudioFiles(prev => 
      prev.map(file => 
        file.id === id ? { ...file, isPublic: !file.isPublic } : file
      )
    );
  };

  const toggleDownload = (id: string) => {
    setAudioFiles(prev => 
      prev.map(file => 
        file.id === id ? { ...file, allowDownload: !file.allowDownload } : file
      )
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin dashboard...</p>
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
              <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
                Admin Portal
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="outline">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-effect border-neon-cyan/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-neon-cyan">Total Files</CardTitle>
              <FileAudio className="h-4 w-4 text-neon-cyan" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.totalFiles}</div>
              <p className="text-xs text-muted-foreground">
                +{mockStats.recentUploads} this week
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-neon-magenta/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-neon-magenta">Storage Used</CardTitle>
              <BarChart3 className="h-4 w-4 text-neon-magenta" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatFileSize(mockStats.totalSize)}</div>
              <p className="text-xs text-muted-foreground">
                Audio files only
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-neon-cyan/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-neon-cyan">Total Plays</CardTitle>
              <Play className="h-4 w-4 text-neon-cyan" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.totalPlays.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across all tracks
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-neon-magenta/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-neon-magenta">Downloads</CardTitle>
              <Download className="h-4 w-4 text-neon-magenta" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.totalDownloads.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Total downloads
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="uploads" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="uploads">Upload New</TabsTrigger>
            <TabsTrigger value="manage">Manage Files</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="uploads">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan">Upload New Audio File</CardTitle>
                <CardDescription>
                  Upload 3D audio files to the library. Supported formats: MP3, WAV, FLAC, OGG
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* File Upload */}
                <div className="space-y-4">
                  <Label htmlFor="file-upload">Select Audio File</Label>
                  <div className="border-2 border-dashed border-neon-cyan/30 rounded-lg p-8 text-center">
                    <input
                      id="file-upload"
                      type="file"
                      accept="audio/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      disabled={isUploading}
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Upload className="h-12 w-12 text-neon-cyan mx-auto mb-4" />
                      <p className="text-lg font-medium mb-2">
                        {selectedFile ? selectedFile.name : 'Choose audio file or drag and drop'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        MP3, WAV, FLAC, OGG up to 200MB
                      </p>
                    </label>
                  </div>
                </div>

                {/* Upload Form */}
                {selectedFile && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        value={uploadForm.title}
                        onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                        placeholder="Enter track title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tags">Tags (comma-separated)</Label>
                      <Input
                        id="tags"
                        value={uploadForm.tags}
                        onChange={(e) => setUploadForm({ ...uploadForm, tags: e.target.value })}
                        placeholder="ambient, nature, 3d"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={uploadForm.description}
                        onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                        placeholder="Describe this audio track..."
                        rows={3}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="is-public"
                        checked={uploadForm.isPublic}
                        onCheckedChange={(checked) => setUploadForm({ ...uploadForm, isPublic: checked })}
                      />
                      <Label htmlFor="is-public">Make public</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="allow-download"
                        checked={uploadForm.allowDownload}
                        onCheckedChange={(checked) => setUploadForm({ ...uploadForm, allowDownload: checked })}
                      />
                      <Label htmlFor="allow-download">Allow downloads</Label>
                    </div>
                  </div>
                )}

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uploading...</span>
                      <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-neon-cyan h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Upload Button */}
                <div className="flex justify-end">
                  <Button
                    onClick={handleUpload}
                    disabled={!selectedFile || isUploading}
                    className="bg-neon-cyan hover:bg-neon-cyan/90 text-black"
                  >
                    {isUploading ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload File
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manage Files Tab */}
          <TabsContent value="manage">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan">Manage Audio Files</CardTitle>
                <CardDescription>
                  View, edit, and manage all audio files in the library
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Plays</TableHead>
                      <TableHead>Downloads</TableHead>
                      <TableHead>Public</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {audioFiles.map((file) => (
                      <TableRow key={file.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{file.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {file.mimeType.split('/')[1].toUpperCase()}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {file.durationSec ? formatDuration(file.durationSec) : 'N/A'}
                        </TableCell>
                        <TableCell>
                          {file.sizeBytes ? formatFileSize(file.sizeBytes) : 'N/A'}
                        </TableCell>
                        <TableCell>{file.plays.toLocaleString()}</TableCell>
                        <TableCell>{file.downloads.toLocaleString()}</TableCell>
                        <TableCell>
                          <Switch
                            checked={file.isPublic}
                            onCheckedChange={() => togglePublic(file.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="icon">
                              <Play className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteAudioFile(file.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-cyan">Top Tracks</CardTitle>
                  <CardDescription>Most played audio files</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {audioFiles
                      .sort((a, b) => b.plays - a.plays)
                      .slice(0, 5)
                      .map((file, index) => (
                        <div key={file.id} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                              <span className="text-sm font-bold text-neon-cyan">{index + 1}</span>
                            </div>
                            <div>
                              <div className="font-medium">{file.title}</div>
                              <div className="text-sm text-muted-foreground">
                                {file.plays.toLocaleString()} plays
                              </div>
                            </div>
                          </div>
                          <Badge variant="secondary">
                            {formatDuration(file.durationSec || 0)}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="text-neon-magenta">Recent Activity</CardTitle>
                  <CardDescription>Latest uploads and downloads</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Ocean Ambience 3D uploaded</div>
                        <div className="text-sm text-muted-foreground">2 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <Download className="h-4 w-4 text-blue-500" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Forest Symphony downloaded</div>
                        <div className="text-sm text-muted-foreground">5 hours ago</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Urban Pulse uploaded</div>
                        <div className="text-sm text-muted-foreground">1 day ago</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                        <XCircle className="h-4 w-4 text-red-500" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Old track removed</div>
                        <div className="text-sm text-muted-foreground">2 days ago</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}