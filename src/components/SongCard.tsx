import { Download, Play, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

interface SongCardProps {
  title: string;
  artist: string;
  thumbnail: string;
  duration?: string;
}

const SongCard = ({ title, artist, thumbnail, duration }: SongCardProps) => {
  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: `Downloading "${title}" by ${artist}`,
    });
    // Download functionality will be implemented with backend
  };

  const handlePlay = () => {
    toast({
      title: "Playing",
      description: `Now playing "${title}"`,
    });
  };

  const handleShare = () => {
    toast({
      title: "Share",
      description: "Share functionality coming soon!",
    });
  };

  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-glow transition-smooth bg-card border-border">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full bg-white/90 hover:bg-white"
              onClick={handlePlay}
            >
              <Play className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground truncate mb-3">{artist}</p>
        
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="flex-1 gradient-primary text-white font-medium rounded-full hover:opacity-90"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="rounded-full"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
        
        {duration && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Duration: {duration}
          </p>
        )}
      </div>
    </Card>
  );
};

export default SongCard;
