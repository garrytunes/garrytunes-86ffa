import { Download, Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";
import VideoPlayer from "./VideoPlayer";
import QualitySelector from "./QualitySelector";

interface SongCardProps {
  id?: string;
  title: string;
  artist: string;
  thumbnail: string;
  duration?: string;
  videoId?: string;
}

const SongCard = ({ id, title, artist, thumbnail, duration, videoId }: SongCardProps) => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isQualitySelectorOpen, setIsQualitySelectorOpen] = useState(false);

  const qualityOptions = [
    { quality: "4K (2160p)", resolution: "3840x2160", estimatedSize: "~500MB", bitrate: "High", value: "2160" },
    { quality: "1440p", resolution: "2560x1440", estimatedSize: "~300MB", bitrate: "High", value: "1440" },
    { quality: "1080p (Full HD)", resolution: "1920x1080", estimatedSize: "~150MB", bitrate: "High", value: "1080" },
    { quality: "720p (HD)", resolution: "1280x720", estimatedSize: "~80MB", bitrate: "Medium", value: "720" },
    { quality: "480p", resolution: "854x480", estimatedSize: "~40MB", bitrate: "Medium", value: "480" },
    { quality: "360p", resolution: "640x360", estimatedSize: "~20MB", bitrate: "Low", value: "360" },
    { quality: "240p", resolution: "426x240", estimatedSize: "~10MB", bitrate: "Low", value: "240" },
    { quality: "144p", resolution: "256x144", estimatedSize: "~5MB", bitrate: "Low", value: "144" },
  ];

  const handleDownloadMP3 = async () => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }

    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const downloadUrl = `${supabaseUrl}/functions/v1/download-audio?url=${encodeURIComponent(videoUrl)}`;
    
    toast({
      title: "Download started!",
      description: "Your MP3 is being downloaded",
    });
    
    // Open the download URL in a new window to trigger download
    window.open(downloadUrl, '_blank');
  };

  const handleDownloadMP4 = async (quality: string) => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }

    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const downloadUrl = `${supabaseUrl}/functions/v1/download-video?url=${encodeURIComponent(videoUrl)}&quality=${quality}`;
    
    toast({
      title: "Download started!",
      description: `Downloading ${quality}p MP4...`,
    });
    
    // Open the download URL in a new window to trigger download
    window.open(downloadUrl, '_blank');
  };

  const handleMP4ButtonClick = () => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }
    setIsQualitySelectorOpen(true);
  };


  const handlePlay = () => {
    if (videoId) {
      setIsPlayerOpen(true);
    } else {
      toast({
        title: "Error",
        description: "Video not available",
        variant: "destructive",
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
    <>
      <VideoPlayer 
        videoId={videoId || ''} 
        title={title} 
        isOpen={isPlayerOpen} 
        onClose={() => setIsPlayerOpen(false)} 
      />
      
      <QualitySelector
        isOpen={isQualitySelectorOpen}
        onClose={() => setIsQualitySelectorOpen(false)}
        qualityOptions={qualityOptions}
        onSelectQuality={handleDownloadMP4}
        title={title}
      />
    
    <Card className="group overflow-hidden shadow-card hover:shadow-glow transition-smooth bg-card border-border">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full bg-primary/90 hover:bg-primary text-primary-foreground w-16 h-16"
              onClick={handlePlay}
            >
              <Play className="w-8 h-8 fill-current" />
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
        
        <div className="flex flex-col gap-2">
          <Button
            size="sm"
            className="w-full gradient-primary text-white font-medium rounded-full hover:opacity-90"
            onClick={handlePlay}
          >
            <Play className="w-4 h-4 mr-2" />
            Play Music
          </Button>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              size="sm"
              variant="outline"
              className="rounded-full"
              onClick={handleDownloadMP3}
            >
              <Download className="w-4 h-4 mr-1" />
              MP3
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="rounded-full"
              onClick={handleMP4ButtonClick}
            >
              <Video className="w-4 h-4 mr-1" />
              MP4
            </Button>
          </div>
        </div>
        
        {duration && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Duration: {duration}
          </p>
        )}
      </div>
    </Card>
    </>
  );
};

export default SongCard;
