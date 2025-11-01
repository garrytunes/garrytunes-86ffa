import { useState } from "react";
import Hero from "@/components/Hero";
import TrendingSection from "@/components/TrendingSection";
import SearchResults from "@/components/SearchResults";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (results: any[], query?: string) => {
    setSearchResults(results);
    if (query) setSearchQuery(query);
    setHasSearched(true);
  };

  const handleSearchStart = () => {
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero onSearch={handleSearch} onSearchStart={handleSearchStart} />
      
      {hasSearched ? (
        <SearchResults results={searchResults} searchQuery={searchQuery} />
      ) : (
        <div id="trending">
          <TrendingSection />
        </div>
      )}
      
      <Footer />
    </div>
  );
};

export default Index;
