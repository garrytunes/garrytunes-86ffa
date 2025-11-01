import { Music2, Cookie } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Cookies = () => {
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
            <Cookie className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-gradient">Cookie Policy</h1>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-semibold mb-4">What Are Cookies?</h2>
              <p className="text-muted-foreground">
                Cookies are small text files that are stored on your device when you visit 
                our website. They help us provide you with a better experience by remembering 
                your preferences and understanding how you use our service.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Types of Cookies We Use</h2>
              
              <div className="space-y-6">
                <div className="bg-card/50 border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Essential Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies are necessary for the website to function properly. They 
                    enable basic functions like page navigation and access to secure areas.
                  </p>
                </div>

                <div className="bg-card/50 border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Analytics Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies help us understand how visitors interact with our website 
                    by collecting and reporting information anonymously.
                  </p>
                </div>

                <div className="bg-card/50 border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Preference Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies allow our website to remember choices you make (such as 
                    your preferred language or region) and provide enhanced features.
                  </p>
                </div>

                <div className="bg-card/50 border border-border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Marketing Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies track your online activity to help us deliver more relevant 
                    advertising or to limit how many times you see an advertisement.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">How We Use Cookies</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>To keep you signed in to your account</li>
                <li>To remember your preferences and settings</li>
                <li>To analyze site traffic and usage patterns</li>
                <li>To improve our service and user experience</li>
                <li>To provide personalized content and features</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Managing Cookies</h2>
              <p className="text-muted-foreground mb-4">
                You have the right to decide whether to accept or reject cookies. You can 
                set your browser to refuse all cookies or to indicate when a cookie is being 
                sent. However, if you disable cookies, some features of our service may not 
                function properly.
              </p>
              <p className="text-muted-foreground">
                Most web browsers allow you to control cookies through their settings. Here's 
                how to manage cookies in popular browsers:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                <li>Chrome: Settings → Privacy and Security → Cookies</li>
                <li>Firefox: Settings → Privacy & Security → Cookies and Site Data</li>
                <li>Safari: Preferences → Privacy → Cookies and Website Data</li>
                <li>Edge: Settings → Cookies and Site Permissions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Third-Party Cookies</h2>
              <p className="text-muted-foreground">
                In addition to our own cookies, we may also use various third-party cookies 
                to report usage statistics, deliver advertisements, and provide social media 
                features.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Updates to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Cookie Policy from time to time to reflect changes in 
                technology or legislation. We encourage you to review this page periodically.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about our use of cookies, please contact us through 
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

export default Cookies;
