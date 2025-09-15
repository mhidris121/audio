'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Mail, Phone, MessageCircle, Send, ExternalLink, Globe } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const socialLinks = [
    { platform: 'GitHub', url: 'https://github.com/mhidris', icon: '🐙' },
    { platform: 'Twitter', url: 'https://twitter.com/mhidris', icon: '🐦' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/mhidris', icon: '💼' },
    { platform: 'SoundCloud', url: 'https://soundcloud.com/mhidris', icon: '🎵' },
    { platform: 'YouTube', url: 'https://youtube.com/@mhidris', icon: '📺' },
  ];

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
              <Link href="/group" className="text-foreground hover:text-neon-cyan transition-colors">
                Group
              </Link>
              <Link href="/contact" className="text-neon-cyan font-semibold">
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
            Contact MH IDRIS
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with the curator behind C'XER. Whether you have questions about the audio library, collaboration opportunities, or just want to say hello, I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-neon-cyan flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Send a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and I'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-4">
                      Thank you for reaching out. I'll get back to you soon.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        placeholder="What's this about?"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Your message..."
                        rows={6}
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-neon-cyan hover:bg-neon-cyan/90 text-black"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Direct Contact */}
            <Card className="glass-effect border-neon-cyan/20">
              <CardHeader>
                <CardTitle className="text-neon-cyan text-lg">Direct Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-neon-cyan" />
                  <div>
                    <div className="font-medium text-sm">Email</div>
                    <div className="text-sm text-muted-foreground">admin@cxer.example</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-neon-cyan" />
                  <div>
                    <div className="font-medium text-sm">Phone</div>
                    <div className="text-sm text-muted-foreground">Available upon request</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-4 w-4 text-neon-cyan" />
                  <div>
                    <div className="font-medium text-sm">Location</div>
                    <div className="text-sm text-muted-foreground">Remote / Worldwide</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="glass-effect border-neon-magenta/20">
              <CardHeader>
                <CardTitle className="text-neon-magenta text-lg">Find Me Online</CardTitle>
                <CardDescription>
                  Search MH IDRIS on all platforms to find official profiles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{link.icon}</span>
                      <span className="text-sm font-medium group-hover:text-neon-magenta transition-colors">
                        {link.platform}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-neon-magenta transition-colors" />
                  </a>
                ))}
              </CardContent>
            </Card>

            {/* Response Time */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-lg">Response Time</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Email Response</span>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    24-48 hours
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Project Inquiries</span>
                  <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                    3-5 days
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Collaboration</span>
                  <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                    1 week
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/library" className="block text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                  Browse Audio Library
                </Link>
                <Link href="/about" className="block text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                  Learn More About C'XER
                </Link>
                <Link href="/group" className="block text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                  Explore Other Projects
                </Link>
                <a
                  href="https://github.com/mhidris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                >
                  View GitHub Profile
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bengali Version */}
        <Card className="glass-effect mt-12">
          <CardHeader>
            <CardTitle className="text-neon-magenta flex items-center gap-2">
              বাংলা সংস্করণ
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <h3 className="text-lg font-semibold">যোগাযোগ — MH IDRIS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">ইমেইল</h4>
                <p className="text-muted-foreground mb-4">admin@cxer.example</p>
                
                <h4 className="font-semibold mb-2">সোশ্যাল</h4>
                <p className="text-muted-foreground mb-4">
                  সকল প্ল্যাটফর্মে MH IDRIS খোঁজলেই অফিসিয়াল প্রোফাইল পাওয়া যাবে।
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">যোগাযোগের মাধ্যম</h4>
                <p className="text-muted-foreground mb-4">
                  অথবা এই পাতার ফর্ম ব্যবহার করে সরাসরি বার্তা পাঠাও — বার্তাগুলো MH IDRIS-এর কাছে যাবে।
                </p>
                
                <h4 className="font-semibold mb-2">প্রতিক্রিয়া সময়</h4>
                <p className="text-muted-foreground">
                  ইমেইলের উত্তর ২৪-৪৮ ঘন্টার মধ্যে দেওয়া হয়।
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}