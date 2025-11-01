import { Music2, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-hero py-6 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Music2 className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">GarryTunes</span>
          </Link>
          <Link to="/">
            <Button variant="secondary">Back Home</Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-gradient">Terms of Service</h1>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using GarryTunes, you accept and agree to be bound by the terms 
                and provisions of this agreement. If you do not agree to these terms, please do 
                not use our service.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">2. Use License</h2>
              <p className="text-muted-foreground mb-4">
                Permission is granted to temporarily download music through GarryTunes for 
                personal, non-commercial use only. This is the grant of a license, not a 
                transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Use the content for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software on the platform</li>
                <li>Remove any copyright or proprietary notations from materials</li>
                <li>Transfer the materials to another person</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">3. User Responsibilities</h2>
              <p className="text-muted-foreground">
                Users are responsible for ensuring they have the right to download and use any 
                content. You agree to use GarryTunes only for lawful purposes and in compliance 
                with all applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">4. Copyright</h2>
              <p className="text-muted-foreground">
                All content downloaded through GarryTunes is subject to copyright laws. We do 
                not host any files ourselves - all content is sourced from publicly available 
                APIs. Users must respect copyright laws and only download content they have 
                the right to use.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">5. Disclaimer</h2>
              <p className="text-muted-foreground">
                The materials on GarryTunes are provided on an 'as is' basis. We make no 
                warranties, expressed or implied, and hereby disclaim all other warranties 
                including, without limitation, implied warranties of merchantability, fitness 
                for a particular purpose, or non-infringement.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">6. Limitations</h2>
              <p className="text-muted-foreground">
                In no event shall GarryTunes or its suppliers be liable for any damages 
                arising out of the use or inability to use the materials on our platform.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">7. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may revise these terms of service at any time without notice. By using 
                this platform, you agree to be bound by the current version of these terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">8. Contact Information</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms of Service, please contact us 
                through our contact page.
              </p>
            </section>
          </div>

          <div className="mt-12 p-6 bg-card/50 border border-border rounded-lg">
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
