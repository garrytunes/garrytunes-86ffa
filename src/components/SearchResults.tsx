import { Music } from "lucide-react";
import SongCard from "./SongCard";

interface SearchResultsProps {
  results: any[];
  searchQuery: string;
}

const SearchResults = ({ results, searchQuery }: SearchResultsProps) => {
  if (results.length === 0) {
    return (
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto text-center">
          <Music className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">No results found</h2>
          <p className="text-muted-foreground">
            Try searching for a different song, artist, or album
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <Music className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Search Results</h2>
            <p className="text-muted-foreground mt-1">
              Found {results.length} results for "{searchQuery}"
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {results.map((song, index) => (
            <div 
              key={song.id || index} 
              className="animate-fade-in" 
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <SongCard {...song} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchResults;
