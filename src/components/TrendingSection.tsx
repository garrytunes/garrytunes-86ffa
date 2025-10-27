import { Flame } from "lucide-react";
import SongCard from "./SongCard";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

const TrendingSection = () => {
  const [trendingSongs, setTrendingSongs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTrendingSongs();
  }, []);

  const fetchTrendingSongs = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.functions.invoke('youtube-trending');

      if (error) {
        console.error('Failed to fetch trending songs:', error);
        toast({
          title: "Error",
          description: "Failed to load trending songs",
          variant: "destructive",
        });
        return;
      }

      if (data?.results) {
        setTrendingSongs(data.results);
      }
    } catch (error) {
      console.error('Exception fetching trending songs:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <Flame className="w-8 h-8 text-secondary" />
          <h2 className="text-3xl md:text-4xl font-bold">Trending Now</h2>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {[...Array(12)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-muted aspect-square rounded-lg mb-4"></div>
                <div className="bg-muted h-4 rounded mb-2"></div>
                <div className="bg-muted h-3 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {trendingSongs.map((song, index) => (
              <div 
                key={song.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SongCard {...song} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingSection;
