'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, FileText, Database, Cookie, Eye, Lock } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            At C'XER, we are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
        </div>

        {/* Privacy Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to C'XER 3D Audio Library. This Privacy Policy outlines how we collect, use, store, and protect your personal information when you use our website and services. We are committed to ensuring your privacy is protected and being transparent about our data practices.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By using C'XER, you agree to the collection and use of information in accordance with this policy. This policy has been created with the goal of being transparent about our data practices and protecting your personal information.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">1. Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We may collect several types of information from and about users of our website, including:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-neon-cyan mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Personal Identifiable Information
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    When you register for an account or contact us, we may collect personal information such as your name, email address, and other contact information. For admin users, we collect additional information necessary for account management.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-neon-cyan mb-2 flex items-center gap-2">
                    <Database className="h-4 w-4" />
                    Usage Data
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We automatically collect information about your interaction with our website, including your IP address, browser type, pages visited, time spent on pages, and other diagnostic data. This helps us understand how users interact with our service.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-neon-cyan mb-2 flex items-center gap-2">
                    <Cookie className="h-4 w-4" />
                    Cookies and Tracking Technologies
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">2. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="text-muted-foreground space-y-2 ml-6">
                <li>• To provide and maintain our service</li>
                <li>• To manage user accounts and provide customer support</li>
                <li>• To analyze usage patterns and improve our website</li>
                <li>• To monitor and analyze trends and user behavior</li>
                <li>• To provide technical support and respond to inquiries</li>
                <li>• To comply with legal obligations and protect our rights</li>
                <li>• To send administrative communications and updates</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">3. Data Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We value your trust in providing us your personal information, and we are committed to protecting it. We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </CardContent>
          </Card>

          {/* Your Data Protection Rights */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">4. Your Data Protection Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You have certain data protection rights. We aim to take reasonable measures to allow you to correct, amend, delete, or limit the use of your personal data. These rights include:
              </p>
              <ul className="text-muted-foreground space-y-2 ml-6">
                <li>• <strong>Access:</strong> The right to request copies of your personal data</li>
                <li>• <strong>Rectification:</strong> The right to request correction of inaccurate personal data</li>
                <li>• <strong>Erasure:</strong> The right to request deletion of your personal data</li>
                <li>• <strong>Restriction:</strong> The right to restrict processing of your personal data</li>
                <li>• <strong>Object:</strong> The right to object to processing of your personal data</li>
              </ul>
            </CardContent>
          </Card>

          {/* Audio Content Privacy */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">5. Audio Content Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                When you stream or download audio content from C'XER, we may collect information about your listening habits, preferences, and interactions with our audio content. This information helps us improve our service and provide personalized recommendations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell or share your individual listening data with third parties for their commercial purposes. Aggregate, anonymized data may be used for analytics and service improvement.
              </p>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">6. Third-Party Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to third-party websites, products, or services that are not owned or controlled by C'XER. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We strongly advise you to review the privacy policy of every third-party site you visit. Your use of third-party services is at your own risk and subject to their respective privacy policies.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">7. Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our service is not intended for use by children under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                If we become aware that we have collected personal information from children without verification of parental consent, we take steps to remove that information from our servers.
              </p>
            </CardContent>
          </Card>

          {/* Changes to This Privacy Policy */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan">8. Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this policy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </CardContent>
          </Card>

          {/* Contact Us */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="text-neon-cyan flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  <strong>Email:</strong> admin@cxer.example
                </p>
                <p className="text-muted-foreground">
                  <strong>Administrator:</strong> MH IDRIS
                </p>
                <p className="text-muted-foreground">
                  <strong>Response Time:</strong> We will respond to your privacy-related inquiries within 24-48 hours.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Your privacy is important to us.
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors">
                Terms of Service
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