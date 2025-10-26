import { Music2 } from "lucide-react";
import SearchBar from "./SearchBar";

interface HeroProps {
  onSearch: (results: any[]) => void;
  onSearchStart?: () => void;
}

const Hero = ({ onSearch, onSearchStart }: HeroProps) => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <div className="flex items-center justify-center mb-6">
          <Music2 className="w-16 h-16 text-white drop-shadow-lg" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
          GarryTunes
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-2 font-medium">
          Search. Play. Download. Enjoy.
        </p>
        
        <p className="text-base md:text-lg text-white/80 mb-12 max-w-2xl mx-auto">
          Discover and download your favorite music from around the world. Fast, easy, and free.
        </p>

        <SearchBar onSearch={onSearch} onSearchStart={onSearchStart} />
      </div>
    </section>
  );
};

export default Hero;
