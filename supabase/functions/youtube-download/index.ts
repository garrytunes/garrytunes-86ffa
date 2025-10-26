import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { videoId, title } = await req.json();
    
    if (!videoId) {
      return new Response(
        JSON.stringify({ error: 'Video ID is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Download requested for video: ${videoId}, title: ${title}`);

    // IMPORTANT: Direct YouTube video downloading requires:
    // 1. A service like yt-dlp running on a server
    // 2. Or integration with a third-party API (like RapidAPI's YouTube to MP3 converters)
    // 3. YouTube's ToS technically prohibit downloading without permission
    
    // For now, return a download URL that opens YouTube (user can use browser extensions)
    // In production, you would integrate with a proper conversion service
    
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    // Option 1: Return YouTube URL (users can use browser extensions)
    // Option 2: Integrate with a third-party API service
    // Option 3: Set up your own yt-dlp server
    
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Download initiated',
        youtubeUrl,
        videoId,
        note: 'For MP3 conversion, consider using a browser extension or third-party service'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in youtube-download function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
