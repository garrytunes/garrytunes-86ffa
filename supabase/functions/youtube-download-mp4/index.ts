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
    const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');
    
    if (!rapidApiKey) {
      throw new Error('RAPIDAPI_KEY not configured');
    }
    
    try {
      // Use YT Video & Audio Downloader API
      const apiUrl = 'https://yt-video-audio-downloader-api.p.rapidapi.com/v1/download';
      
      console.log('Requesting MP4 download for:', youtubeUrl, 'quality:', quality);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': rapidApiKey,
          'X-RapidAPI-Host': 'yt-video-audio-downloader-api.p.rapidapi.com'
        },
        body: JSON.stringify({
          url: youtubeUrl,
          format: 'mp4',
          quality: parseInt(quality)
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('RapidAPI response:', data);

        // The API might return different response structures
        const downloadUrl = data.downloadUrl || data.url || data.link || data.download_url;
        
        if (downloadUrl) {
          return new Response(
            JSON.stringify({ 
              success: true,
              videoId,
              title,
              downloadUrl,
              format: 'mp4',
              quality: quality === '1080' ? '1080p' : quality === '720' ? '720p' : quality === '480' ? '480p' : quality
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        
        // Log full response if download URL not found
        console.error('Download URL not found in response:', JSON.stringify(data));
      } else {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        throw new Error(`API returned status ${response.status}: ${errorText}`);
      }

      throw new Error('Could not get download link from API');
      
    } catch (error) {
      console.error('RapidAPI error:', error);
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
