import { useState, useEffect } from "react";
import { NewsCard } from "@/components/NewsCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-news.jpg";

interface Article {
  title: string;
  description: string;
  urlToImage?: string;
  source: { name: string };
  publishedAt: string;
  url: string;
}

const Index = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchNews();
  }, [selectedCategory]);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('fetch-news', {
        body: { category: selectedCategory }
      });

      if (error) {
        throw error;
      }

      if (data.status === "error") {
        throw new Error(data.message);
      }

      setArticles(data.articles || []);
    } catch (error) {
      console.error("Error fetching news:", error);
      // Use mock data as fallback
      setArticles(getMockArticles(selectedCategory));
      toast({
        title: "Error Loading News",
        description: "Showing sample articles. Please check your NewsAPI key.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getMockArticles = (category: string): Article[] => {
    const mockData = {
      general: [
        {
          title: "Breaking: Major Technology Breakthrough Announced",
          description: "Scientists have made a groundbreaking discovery that could revolutionize the way we approach renewable energy solutions.",
          urlToImage: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800",
          source: { name: "Tech News Daily" },
          publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
        {
          title: "Global Markets Show Strong Recovery Signs",
          description: "Financial analysts report positive trends as international markets demonstrate resilience and growth potential.",
          urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
          source: { name: "Financial Times" },
          publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
      business: [
        {
          title: "Startup Funding Reaches New Heights in Q4",
          description: "Venture capital investments surge as innovative startups attract record-breaking funding rounds.",
          urlToImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
          source: { name: "Business Insider" },
          publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
      sports: [
        {
          title: "Championship Finals Set Record Viewership",
          description: "The highly anticipated finals draw millions of viewers worldwide in what's being called the game of the decade.",
          urlToImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
          source: { name: "Sports World" },
          publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
      entertainment: [
        {
          title: "New Blockbuster Film Breaks Box Office Records",
          description: "The latest cinematic release shatters expectations with unprecedented opening weekend numbers.",
          urlToImage: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800",
          source: { name: "Entertainment Weekly" },
          publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
      science: [
        {
          title: "Researchers Discover New Species in Deep Ocean",
          description: "Marine biologists unveil fascinating findings from recent deep-sea exploration missions.",
          urlToImage: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800",
          source: { name: "Science Daily" },
          publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
      health: [
        {
          title: "New Study Reveals Benefits of Regular Exercise",
          description: "Comprehensive research highlights the profound impact of physical activity on overall well-being.",
          urlToImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800",
          source: { name: "Health Magazine" },
          publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
          url: "#",
        },
      ],
    };

    return mockData[category as keyof typeof mockData] || mockData.general;
  };

  const filteredArticles = articles.filter(
    (article) =>
      article.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent">
        <div className="absolute inset-0 opacity-10">
          <img
            src={heroImage}
            alt="News Background"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container relative mx-auto px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">Stay Informed, Stay Ahead</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Welcome to NewsFlash
            </h1>
            <p className="mb-8 text-lg text-white/90 sm:text-xl">
              Your smart source for breaking news, trending stories, and personalized content from around the world
            </p>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-2 text-2xl font-bold">Latest News</h2>
            <p className="text-muted-foreground">
              Discover stories that matter to you
            </p>
          </div>
        </div>

        <div className="mb-8">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* News Grid */}
        {loading ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Loading articles...</p>
            </div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <p className="text-xl font-medium">No articles found</p>
              <p className="mt-2 text-muted-foreground">
                Try adjusting your search or category filter
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <NewsCard
                key={`${article.url}-${index}`}
                title={article.title}
                description={article.description || "No description available"}
                image={article.urlToImage}
                source={article.source.name}
                category={selectedCategory}
                publishedAt={article.publishedAt}
                url={article.url}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-bold">NewsFlash</h3>
              <p className="text-sm text-muted-foreground">
                Your trusted source for breaking news and trending stories.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Categories</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Business</li>
                <li>Technology</li>
                <li>Sports</li>
                <li>Entertainment</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Contact</li>
                <li>Careers</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Twitter</li>
                <li>Facebook</li>
                <li>Instagram</li>
                <li>LinkedIn</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 NewsFlash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
