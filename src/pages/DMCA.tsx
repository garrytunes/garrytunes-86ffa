import { Music2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const DMCA = () => {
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
            <AlertTriangle className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold text-gradient">DMCA Policy</h1>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-semibold mb-4">Copyright Infringement Notice</h2>
              <p className="text-muted-foreground">
                GarryTunes respects the intellectual property rights of others and expects its 
                users to do the same. We respond to notices of alleged copyright infringement 
                that comply with the Digital Millennium Copyright Act (DMCA).
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Important Disclaimer</h2>
              <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-6">
                <p className="text-muted-foreground">
                  <strong>GarryTunes does not host any files.</strong> All content is sourced 
                  from publicly available APIs and third-party services. We act as a search 
                  and download facilitation service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Filing a DMCA Notice</h2>
              <p className="text-muted-foreground mb-4">
                If you believe that content available through our service infringes your 
                copyright, you may send a DMCA notice containing the following information:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Identification of the copyrighted work claimed to have been infringed</li>
                <li>Identification of the material that is claimed to be infringing</li>
                <li>Your contact information (address, phone number, and email)</li>
                <li>A statement that you have a good faith belief that use of the material is not authorized</li>
                <li>A statement that the information in the notification is accurate</li>
                <li>Your physical or electronic signature</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">How to Submit a Notice</h2>
              <p className="text-muted-foreground mb-4">
                Please send your DMCA notice to:
              </p>
              <div className="bg-card/50 border border-border rounded-lg p-6">
                <p className="text-muted-foreground">
                  <strong>Email:</strong> dmca@garrytunes.com<br />
                  <strong>Subject Line:</strong> DMCA Takedown Request
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Counter-Notification</h2>
              <p className="text-muted-foreground">
                If you believe that your content was removed by mistake or misidentification, 
                you may file a counter-notification with us. The counter-notification must 
                include specific information as required by the DMCA.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Repeat Infringers</h2>
              <p className="text-muted-foreground">
                We have a policy of terminating, in appropriate circumstances, users who are 
                repeat infringers of copyrights.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">No Liability</h2>
              <p className="text-muted-foreground">
                GarryTunes is not responsible for content provided by third-party sources. 
                We do not monitor or control the content made available through external APIs 
                and services.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">User Responsibility</h2>
              <p className="text-muted-foreground">
                Users are solely responsible for ensuring they have the right to download 
                and use any content obtained through GarryTunes. All downloads are for 
                personal use only.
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

export default DMCA;
