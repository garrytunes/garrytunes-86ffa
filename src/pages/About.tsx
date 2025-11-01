import { Music2, Heart, Users, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const About = () => {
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
            About GarryTunes
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your ultimate destination for discovering and downloading music from around the world.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg gradient-card hover-lift">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Passion</h3>
              <p className="text-muted-foreground">
                We're passionate about making music accessible to everyone, everywhere.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg gradient-card hover-lift">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Community</h3>
              <p className="text-muted-foreground">
                Join millions of music lovers who trust GarryTunes for their daily music needs.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg gradient-card hover-lift">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Goal</h3>
              <p className="text-muted-foreground">
                To provide the fastest, easiest, and most reliable music download experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              GarryTunes was born from a simple idea: music should be accessible to everyone. 
              We noticed that finding and downloading your favorite songs was often complicated, 
              slow, or unreliable.
            </p>
            <p>
              Our team of music enthusiasts and tech experts came together to create a platform 
              that puts user experience first. We built GarryTunes to be fast, intuitive, and 
              completely free to use.
            </p>
            <p>
              Today, GarryTunes serves millions of users worldwide, helping them discover and 
              enjoy music from every corner of the globe. We're constantly improving our service 
              and adding new features based on your feedback.
            </p>
            <p>
              Thank you for being part of our journey. Together, we're making the world a more 
              musical place! 🎵
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
