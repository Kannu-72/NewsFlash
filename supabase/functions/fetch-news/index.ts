import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Try to read JSON safely
    let category = "general";
    try {
      const body = await req.json();
      if (body?.category) category = body.category;
    } catch {
      console.warn("No JSON body provided, using default category 'general'");
    }

    // ✅ Load API key securely from environment
    const NEWS_API_KEY = Deno.env.get("NEWS_API_KEY");
    console.log(
      "Loaded NEWS_API_KEY:",
      NEWS_API_KEY ? "✅ Found" : "❌ Missing"
    );

    if (!NEWS_API_KEY) {
      throw new Error("NEWS_API_KEY is not configured in environment");
    }

    console.log("Fetching news for category:", category);

    // Build the API endpoint dynamically
    const endpoint =
      category === "general"
        ? `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`
        : `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${NEWS_API_KEY}`;

    // Fetch from NewsAPI
    const response = await fetch(endpoint);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("NewsAPI error:", response.status, errorText);
      throw new Error(`NewsAPI returned status ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "error") {
      console.error("NewsAPI returned error:", data);
      throw new Error(data.message || "Unknown NewsAPI error");
    }

    console.log(
      `✅ Successfully fetched ${data.articles?.length || 0} articles for "${category}"`
    );

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("❌ Error in fetch-news function:", error);

    return new Response(
      JSON.stringify({
        status: "error",
        message:
          error instanceof Error ? error.message : "Failed to fetch news",
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
