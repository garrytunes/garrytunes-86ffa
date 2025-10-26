import { Flame } from "lucide-react";
import SongCard from "./SongCard";

const TrendingSection = () => {
  // Mock trending songs data
  const trendingSongs = [
    {
      title: "Blinding Lights",
      artist: "The Weeknd",
      thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
      duration: "3:20",
    },
    {
      title: "Shape of You",
      artist: "Ed Sheeran",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      duration: "3:53",
    },
    {
      title: "Levitating",
      artist: "Dua Lipa",
      thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
      duration: "3:23",
    },
    {
      title: "Stay",
      artist: "The Kid LAROI & Justin Bieber",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      duration: "2:21",
    },
    {
      title: "Good 4 U",
      artist: "Olivia Rodrigo",
      thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop",
      duration: "2:58",
    },
    {
      title: "Peaches",
      artist: "Justin Bieber ft. Daniel Caesar",
      thumbnail: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
      duration: "3:18",
    },
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <Flame className="w-8 h-8 text-secondary" />
          <h2 className="text-3xl md:text-4xl font-bold">Trending Now</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {trendingSongs.map((song, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <SongCard {...song} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
