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

    console.log(`MP3 download requested for video: ${videoId}, title: ${title}`);

    // Use a reliable API service to get direct download link
    // Using a combination of services for better reliability
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    // Return download API endpoint that will be used by the frontend
    const downloadUrl = `https://api.cobalt.tools/api/json`;
    
    try {
      // Try to get download link from cobalt.tools API
      const response = await fetch(downloadUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: youtubeUrl,
          vCodec: 'h264',
          vQuality: 'max',
          aFormat: 'mp3',
          filenamePattern: 'basic',
          isAudioOnly: true
        })
      });

      const data = await response.json();
      console.log('Cobalt API response:', data);

      if (data.status === 'redirect' || data.status === 'stream') {
        return new Response(
          JSON.stringify({ 
            success: true,
            videoId,
            title,
            downloadUrl: data.url,
            format: 'mp3'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } catch (error) {
      console.error('Cobalt API error:', error);
    }

    // Fallback: return converter page URL
    return new Response(
      JSON.stringify({ 
        success: true,
        videoId,
        title,
        converterUrl: `https://ytmp3.nu/youtube-to-mp3/?url=${youtubeUrl}`,
        requiresManualDownload: true
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in youtube-download-mp3 function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ 
        error: errorMessage
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
