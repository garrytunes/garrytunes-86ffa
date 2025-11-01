import { Music2, Heart, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto">
        {/* Copyright Disclaimer */}
        <Alert className="mb-8 border-destructive/50 bg-destructive/10">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-sm">
            <strong>Copyright Disclaimer:</strong> All music downloads are for personal use only. 
            GarryTunes respects copyright laws. Users are responsible for ensuring they have the 
            right to download and use any content. We do not host any files - all content is 
            sourced from publicly available APIs.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Music2 className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold">GarryTunes</span>
            </div>
            <p className="text-muted-foreground">
              Your ultimate destination for discovering and downloading music from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="/" className="hover:text-primary transition-smooth">
                  Home
                </a>
              </li>
              <li>
                <a href="/#trending" className="hover:text-primary transition-smooth">
                  Trending
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-primary transition-smooth">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-primary transition-smooth">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="/terms" className="hover:text-primary transition-smooth">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-primary transition-smooth">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/dmca" className="hover:text-primary transition-smooth">
                  DMCA Policy
                </a>
              </li>
              <li>
                <a href="/cookies" className="hover:text-primary transition-smooth">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-destructive fill-destructive" /> by GarryTunes Team
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} GarryTunes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
