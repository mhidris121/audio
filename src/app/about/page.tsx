'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Headphones, Users, Globe, Heart, Award } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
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
              <Link href="/about" className="text-neon-cyan font-semibold">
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

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
            About C'XER
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the story behind the 3D audio library and experience sound in a completely new dimension
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* English Version */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan flex items-center gap-2">
                  <Headphones className="h-5 w-5" />
                  What is C'XER?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  C'XER is a cutting-edge 3D audio library created and curated by MH IDRIS. Our platform brings you the most immersive audio experiences by leveraging advanced spatial audio technology and binaural recording techniques.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Here at C'XER, you can stream immersive binaural and spatial audio content, interact with live 3D audio scenes, and download tracks for personal use (where permitted). We bridge the gap between studio-quality sound and accessible web technology using modern Web Audio APIs and immersive binaural rendering.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
                    3D Audio
                  </Badge>
                  <Badge variant="secondary" className="bg-neon-magenta/20 text-neon-magenta">
                    Binaural
                  </Badge>
                  <Badge variant="secondary" className="bg-neon-cyan/20 text-neon-cyan">
                    Spatial Sound
                  </Badge>
                  <Badge variant="secondary" className="bg-neon-magenta/20 text-neon-magenta">
                    Immersive
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Our Technology
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  C'XER utilizes state-of-the-art Web Audio API to create realistic 3D soundscapes. Our spatial audio engine allows precise positioning of sound sources in three-dimensional space, creating an unparalleled listening experience.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-neon-cyan">Key Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Real-time 3D audio positioning</li>
                      <li>• HRTF (Head-Related Transfer Function) support</li>
                      <li>• Interactive sound source manipulation</li>
                      <li>• Binaural recording techniques</li>
                      <li>• Adaptive audio rendering</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-neon-magenta">Technical Specs:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• High-resolution audio up to 24-bit/96kHz</li>
                      <li>• Multiple format support (WAV, FLAC, MP3)</li>
                      <li>• Low-latency streaming</li>
                      <li>• Cross-platform compatibility</li>
                      <li>• Mobile-optimized playback</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Meet the Curator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  MH IDRIS is the passionate audio engineer and curator behind C'XER. With years of experience in spatial audio design and sound engineering, MH IDRIS has carefully selected and crafted each audio experience to deliver maximum immersion and emotional impact.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every track in the C'XER library represents countless hours of field recording, studio processing, and technical innovation to bring you the most realistic and engaging 3D audio experiences available on the web.
                </p>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black">
                    View Portfolio
                  </Button>
                  <Button variant="outline" className="border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:text-white">
                    Contact MH IDRIS
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="glass-effect border-neon-cyan/20">
              <CardHeader>
                <CardTitle className="text-neon-cyan text-lg">Library Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Tracks</span>
                  <span className="font-semibold text-neon-cyan">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Duration</span>
                  <span className="font-semibold text-neon-cyan">2.5 hours</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Categories</span>
                  <span className="font-semibold text-neon-cyan">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Plays</span>
                  <span className="font-semibold text-neon-cyan">15K+</span>
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className="glass-effect border-neon-magenta/20">
              <CardHeader>
                <CardTitle className="text-neon-magenta text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { name: 'Nature & Ambience', count: 8, color: 'text-neon-cyan' },
                  { name: 'Urban & City', count: 5, color: 'text-neon-magenta' },
                  { name: 'Electronic', count: 4, color: 'text-neon-cyan' },
                  { name: 'Experimental', count: 3, color: 'text-neon-magenta' },
                  { name: 'Atmospheric', count: 4, color: 'text-neon-cyan' },
                ].map((category) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{category.name}</span>
                    <span className={`text-sm font-semibold ${category.color}`}>
                      {category.count}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-lg">Start Exploring</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Ready to experience audio in three dimensions?
                </p>
                <div className="space-y-2">
                  <Link href="/library">
                    <Button className="w-full bg-neon-cyan hover:bg-neon-cyan/90 text-black">
                      Browse Library
                    </Button>
                  </Link>
                  <Link href="/group">
                    <Button variant="outline" className="w-full border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:text-white">
                      Explore Group
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bengali Version */}
        <Card className="glass-effect mb-12">
          <CardHeader>
            <CardTitle className="text-neon-magenta flex items-center gap-2">
              <Globe className="h-5 w-5" />
              বাংলা সংস্করণ
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed text-lg">
              C'XER একটি 3D অডিও লাইব্রেরি যেটি পরিচালনা করেন MH IDRIS। এখানে তুমি ইমার্সিভ বাইনারাল ও স্পেশাল অডিও অনলাইনে শুনতে পারবে, ইন্টারঅ্যাক্টিভ 3D প্লেয়ারে সোর্স অবস্থান পরিবর্তন করে স্পেসিয়ালাইজেশন অনুভব করতে পারবে, এবং অনুমতি থাকলে অডিও ডাউনলোড করতেও পারবে।
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              আমরা আধুনিক Web Audio API এবং ইমার্সিভ বাইনারাল রেন্ডারিং ব্যবহার করে স্টুডিও-কোয়ালিটি সাউন্ডকে ব্রাউজারে নিয়ে আসি, যা তোমাকে দেবে এক অভূতপূর্ব অডিও অভিজ্ঞতা।
            </p>
          </CardContent>
        </Card>

        {/* Mission Statement */}
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="text-neon-cyan flex items-center gap-2">
              <Heart className="h-5 w-5" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Immersive Experience</h3>
                <p className="text-sm text-muted-foreground">
                  Creating the most realistic and engaging 3D audio experiences possible
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-magenta to-neon-cyan flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Accessibility</h3>
                <p className="text-sm text-muted-foreground">
                  Making spatial audio technology accessible to everyone through the web
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Pushing the boundaries of what's possible with web-based audio technology
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}