'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Shield, Globe, Copyright } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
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

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
            Terms of Service
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Please read these terms of service carefully before using C'XER 3D Audio Library.
          </p>
        </div>

        {/* Terms Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to C'XER, a 3D audio library created and managed by MH IDRIS. By accessing and using our service, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                These terms constitute a legally binding agreement between you and MH IDRIS regarding your use of the C'XER 3D Audio Library website and services.
              </p>
            </CardContent>
          </Card>

          {/* Acceptance of Terms */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using C'XER, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using C'XER's particular services, you shall be subject to any posted guidelines or rules applicable to such services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The use of C'XER does not give you ownership of any intellectual property rights in the content you access. You may not use content from C'XER without express written permission.
              </p>
            </CardContent>
          </Card>

          {/* Use License */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">2. Use License</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Permission is granted to temporarily download one copy of the materials (information or software) on C'XER's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="text-muted-foreground space-y-2 ml-6">
                <li>• Modify or copy the materials</li>
                <li>• Use the materials for any commercial purpose</li>
                <li>• Attempt to decompile or reverse engineer any software contained on C'XER</li>
                <li>• Remove any copyright or other proprietary notations from the materials</li>
                <li>• Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">3. Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                The materials on C'XER's website are provided on an 'as is' basis. C'XER makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Further, C'XER does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.
              </p>
            </CardContent>
          </Card>

          {/* Limitations */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">4. Limitations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                In no event shall C'XER or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on C'XER's website, even if C'XER or a C'XER authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.
              </p>
            </CardContent>
          </Card>

          {/* Accuracy of Materials */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">5. Accuracy of Materials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Technical, scientific, or medical errors may occur on the C'XER website. C'XER makes no guarantees about the accuracy, completeness, or suitability of the information and materials found or offered on this website for any particular purpose.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You acknowledge that such information and materials may contain inaccuracies or errors, and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.
              </p>
            </CardContent>
          </Card>

          {/* Audio Content Usage */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">6. Audio Content Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                All audio content available on C'XER is the property of MH IDRIS or respective content creators. You may stream audio content for personal, non-commercial use only. Downloading audio content is permitted only where explicitly indicated and for personal use only.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You may not:
              </p>
              <ul className="text-muted-foreground space-y-2 ml-6">
                <li>• Redistribute or sell audio content from C'XER</li>
                <li>• Use audio content for commercial purposes without explicit permission</li>
                <li>• Modify or alter audio content</li>
                <li>• Claim ownership of any audio content</li>
                <li>• Use audio content in violation of any applicable laws or regulations</li>
              </ul>
            </CardContent>
          </Card>

          {/* Links */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">7. Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                C'XER has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by C'XER of the site. Use of any such linked website is at the user's own risk.
              </p>
            </CardContent>
          </Card>

          {/* Modifications */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">8. Modifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                C'XER may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">9. Governing Law</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws of applicable jurisdiction and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  <strong>Email:</strong> admin@cxer.example
                </p>
                <p className="text-muted-foreground">
                  <strong>Administrator:</strong> MH IDRIS
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Copyright className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                2024 C'XER. All rights reserved.
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Privacy Policy
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}