import { Download, Play, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";

interface SongCardProps {
  id?: string;
  title: string;
  artist: string;
  thumbnail: string;
  duration?: string;
  videoId?: string;
}

const SongCard = ({ id, title, artist, thumbnail, duration, videoId }: SongCardProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }

    setIsDownloading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('youtube-download', {
        body: { videoId, title },
      });

      if (error) {
        console.error('Download error:', error);
        toast({
          title: "Download failed",
          description: error.message || "Failed to initiate download",
          variant: "destructive",
        });
        return;
      }

      console.log('Download response:', data);

      // Open YouTube link in new tab (user can use browser extensions for download)
      if (data.youtubeUrl) {
        window.open(data.youtubeUrl, '_blank');
      }

      toast({
        title: "Opening YouTube",
        description: "Use a browser extension or online converter to download MP3",
      });
    } catch (error: any) {
      console.error('Download exception:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePlay = () => {
    if (videoId) {
      window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
    } else {
      toast({
        title: "Playing",
        description: `Now playing "${title}"`,
      });
    }
  };

  const handleShare = async () => {
    if (videoId) {
      const shareUrl = `https://www.youtube.com/watch?v=${videoId}`;
      
      if (navigator.share) {
        try {
          await navigator.share({
            title: title,
            text: `Check out ${title} by ${artist}`,
            url: shareUrl,
          });
        } catch (error) {
          // User cancelled or share failed
          copyToClipboard(shareUrl);
        }
      } else {
        copyToClipboard(shareUrl);
      }
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Link copied!",
      description: "Share link copied to clipboard",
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
        <h3 className="font-semibold text-lg truncate mb-1" title={title}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground truncate mb-3" title={artist}>
          {artist}
        </p>
        
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="flex-1 gradient-primary text-white font-medium rounded-full hover:opacity-90"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            <Download className="w-4 h-4 mr-2" />
            {isDownloading ? "Processing..." : "Download"}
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
