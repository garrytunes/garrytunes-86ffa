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
    const { videoId, title, quality = '720' } = await req.json();
    
    if (!videoId) {
      return new Response(
        JSON.stringify({ error: 'Video ID is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`MP4 download requested for video: ${videoId}, quality: ${quality}, title: ${title}`);

    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    try {
      // Use loader.to API (video-download-api.com)
      const apiUrl = `https://video-download-api.com/api/stream?url=${encodeURIComponent(youtubeUrl)}&format=${quality}`;
      
      console.log('Requesting MP4 from loader.to API:', apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Loader.to API response:', data);

        if (data.url) {
          return new Response(
            JSON.stringify({ 
              success: true,
              videoId,
              title,
              downloadUrl: data.url,
              format: 'mp4',
              quality: quality === '1080' ? '1080p' : quality === '720' ? '720p' : quality === '480' ? '480p' : quality
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      }

      throw new Error('Could not get download link from loader.to');
      
    } catch (error) {
      console.error('Loader.to API error:', error);
      throw new Error('Download service failed');
    }

  } catch (error) {
    console.error('Error in youtube-download-mp4 function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
