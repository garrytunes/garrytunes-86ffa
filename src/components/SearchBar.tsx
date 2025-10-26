import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface SearchBarProps {
  onSearch: (results: any[], query?: string) => void;
  onSearchStart?: () => void;
}

const SearchBar = ({ onSearch, onSearchStart }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast({
        title: "Empty search",
        description: "Please enter a song, artist, or album name",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    onSearchStart?.();

    try {
      console.log('Searching for:', searchQuery);
      
      const { data, error } = await supabase.functions.invoke('youtube-search', {
        body: { query: searchQuery },
      });

      if (error) {
        console.error('Search error:', error);
        toast({
          title: "Search failed",
          description: error.message || "Failed to search for music",
          variant: "destructive",
        });
        return;
      }

      console.log('Search results:', data);

      if (data.results && data.results.length > 0) {
        onSearch(data.results, searchQuery);
        toast({
          title: "Search complete",
          description: `Found ${data.results.length} results for "${searchQuery}"`,
        });
      } else {
        onSearch([], searchQuery);
        toast({
          title: "No results",
          description: `No music found for "${searchQuery}"`,
        });
      }
    } catch (error: any) {
      console.error('Search exception:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
      <div className="relative flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-full shadow-glow p-2 transition-smooth hover:shadow-xl">
        <div className="flex-1 flex items-center gap-3 px-4">
          <Search className="w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for any song, artist, or album..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled={isSearching}
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
          />
        </div>
        <Button 
          type="submit"
          size="lg"
          disabled={isSearching}
          className="rounded-full gradient-primary text-white font-semibold px-8 hover:opacity-90 transition-smooth"
        >
          {isSearching ? "Searching..." : "Search"}
        </Button>
      </div>
    </form>
  );
};

export default SearchBar;
