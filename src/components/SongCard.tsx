import { Download, Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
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
  const [isDownloading, setIsDownloading] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isQualitySelectorOpen, setIsQualitySelectorOpen] = useState(false);
  const [qualityOptions, setQualityOptions] = useState<any[]>([]);

  const handleDownloadMP3 = async () => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }

    setIsDownloading(true);
    
    toast({
      title: "Preparing download...",
      description: "Getting download link",
    });
    
    try {
      const { data, error } = await supabase.functions.invoke('youtube-download-mp3', {
        body: { videoId, title },
      });

      if (error) {
        console.error('Download error:', error);
        throw error;
      }

      console.log('MP3 download response:', data);

      if (data.downloadUrl) {
        // Create a hidden anchor element to trigger download
        const link = document.createElement('a');
        link.href = data.downloadUrl;
        link.download = `${title.replace(/[^a-z0-9]/gi, '_')}.mp3`;
        link.setAttribute('type', 'audio/mpeg');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
          title: "Download started",
          description: "Your MP3 file is downloading",
        });
      } else if (data.requiresManualDownload) {
        window.open(data.converterUrl, '_blank');
        toast({
          title: "Download page opened",
          description: "Click 'Convert' to download MP3",
        });
      }
    } catch (error: any) {
      console.error('Download exception:', error);
      // Fallback to direct converter URL
      window.open(`https://ytmp3.nu/youtube-to-mp3/?url=https://www.youtube.com/watch?v=${videoId}`, '_blank');
      toast({
        title: "Download page opened",
        description: "Click 'Convert' to download MP3",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadMP4 = async () => {
    if (!videoId) {
      toast({
        title: "Error",
        description: "Video ID not available",
        variant: "destructive",
      });
      return;
    }

    setIsDownloading(true);
    
    toast({
      title: "Loading quality options...",
      description: "Please wait",
    });
    
    try {
      const { data, error } = await supabase.functions.invoke('youtube-download-mp4', {
        body: { videoId, title },
      });

      if (error) {
        console.error('Quality fetch error:', error);
        throw error;
      }

      console.log('Quality options:', data);
      setQualityOptions(data.qualityOptions || []);
      setIsQualitySelectorOpen(true);
      
      toast({
        title: "Select quality",
        description: "Choose your preferred video quality",
      });
    } catch (error: any) {
      console.error('Quality fetch exception:', error);
      // Fallback to direct download page
      window.open(`https://www.y2mate.com/youtube/${videoId}`, '_blank');
      toast({
        title: "Download page opened",
        description: "Select MP4 format and quality to download",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleQualitySelect = async (quality: string) => {
    const qualityInfo = qualityOptions.find(q => q.value === quality);
    const sizeInfo = qualityInfo ? ` (${qualityInfo.estimatedSize})` : '';
    
    setIsDownloading(true);
    toast({
      title: "Preparing download...",
      description: `Getting ${quality}p MP4 link`,
    });

    try {
      // Try to get direct download link from API
      const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
      const response = await fetch('https://api.cobalt.tools/api/json', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: youtubeUrl,
          vCodec: 'h264',
          vQuality: quality,
          aFormat: 'mp3',
          filenamePattern: 'basic',
          isAudioOnly: false
        })
      });

      const data = await response.json();

      if (data.status === 'redirect' || data.status === 'stream') {
        // Create download link
        const link = document.createElement('a');
        link.href = data.url;
        link.download = `${title.replace(/[^a-z0-9]/gi, '_')}_${quality}p.mp4`;
        link.setAttribute('type', 'video/mp4');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
          title: "Download started",
          description: `Your ${quality}p MP4 file is downloading${sizeInfo}`,
          duration: 5000,
        });
      } else {
        throw new Error('Could not get direct download link');
      }
    } catch (error) {
      console.error('Direct download failed:', error);
      // Fallback to converter page
      const downloadUrl = `https://www.y2mate.com/youtube/${videoId}`;
      window.open(downloadUrl, '_blank');
      
      toast({
        title: "Download page opened",
        description: `Select ${quality}p MP4 format to download${sizeInfo}`,
        duration: 5000,
      });
    } finally {
      setIsDownloading(false);
    }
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
        onSelectQuality={handleQualitySelect}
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
              disabled={isDownloading}
            >
              <Download className="w-4 h-4 mr-1" />
              MP3
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="rounded-full"
              onClick={handleDownloadMP4}
              disabled={isDownloading}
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
