import { Music2, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Privacy = () => {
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
            <Shield className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-gradient">Privacy Policy</h1>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-semibold mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                At GarryTunes, we collect minimal information to provide you with the best 
                service possible:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Search queries to help you find music</li>
                <li>Usage data to improve our service</li>
                <li>Device information for technical optimization</li>
                <li>Cookies for enhanced user experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the collected information for:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Providing and maintaining our service</li>
                <li>Improving user experience</li>
                <li>Analyzing usage patterns</li>
                <li>Detecting and preventing technical issues</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">3. Data Protection</h2>
              <p className="text-muted-foreground">
                We implement industry-standard security measures to protect your data. However, 
                no method of transmission over the internet is 100% secure, and we cannot 
                guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">4. Third-Party Services</h2>
              <p className="text-muted-foreground">
                GarryTunes may use third-party services that collect information used to 
                identify you. These services have their own privacy policies, and we encourage 
                you to review them.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">5. Cookies</h2>
              <p className="text-muted-foreground">
                We use cookies to enhance your browsing experience. You can choose to disable 
                cookies through your browser settings, but this may limit some features of 
                our service.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">6. Your Rights</h2>
              <p className="text-muted-foreground mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of certain data collection</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">7. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our service is not intended for children under 13. We do not knowingly collect 
                personal information from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">8. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update our Privacy Policy from time to time. We will notify you of any 
                changes by posting the new policy on this page.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us through 
                our contact page.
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

export default Privacy;
