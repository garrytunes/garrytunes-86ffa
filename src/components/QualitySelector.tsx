import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, FileVideo } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface QualityOption {
  quality: string;
  resolution: string;
  estimatedSize: string;
  bitrate: string;
  value: string;
}

interface QualitySelectorProps {
  isOpen: boolean;
  onClose: () => void;
  qualityOptions: QualityOption[];
  onSelectQuality: (quality: string) => void;
  title: string;
}

const QualitySelector = ({ isOpen, onClose, qualityOptions, onSelectQuality, title }: QualitySelectorProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileVideo className="w-5 h-5 text-primary" />
            Select Video Quality
          </DialogTitle>
          <DialogDescription className="line-clamp-1 mt-2">
            {title}
          </DialogDescription>
          <p className="text-sm text-muted-foreground mt-2">
            Choose your preferred quality. Higher quality = larger file size.
          </p>
        </DialogHeader>
        
        <ScrollArea className="max-h-[400px] pr-4">
          <div className="space-y-3">
            {qualityOptions.map((option) => (
              <Button
                key={option.value}
                variant="outline"
                className="w-full h-auto p-4 flex flex-col items-start gap-2 hover:bg-accent hover:border-primary transition-all"
                onClick={() => {
                  onSelectQuality(option.value);
                  onClose();
                }}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-lg font-semibold">{option.quality}</span>
                  <Download className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1 text-sm text-muted-foreground text-left w-full">
                  <div className="flex justify-between w-full">
                    <span>Resolution:</span>
                    <span className="font-medium">{option.resolution}</span>
                  </div>
                  <div className="flex justify-between w-full">
                    <span>Est. Size:</span>
                    <span className="font-medium">{option.estimatedSize}</span>
                  </div>
                  <div className="flex justify-between w-full">
                    <span>Bitrate:</span>
                    <span className="font-medium">{option.bitrate}</span>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default QualitySelector;
