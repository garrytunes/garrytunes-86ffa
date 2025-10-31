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
        console.log('RapidAPI full response:', JSON.stringify(data, null, 2));

        // Try multiple possible response structures
        let downloadUrl = null;
        
        // Check various possible response formats
        if (data.downloadUrl) {
          downloadUrl = data.downloadUrl;
        } else if (data.url) {
          downloadUrl = data.url;
        } else if (data.link) {
          downloadUrl = data.link;
        } else if (data.download_url) {
          downloadUrl = data.download_url;
        } else if (data.data?.downloadUrl) {
          downloadUrl = data.data.downloadUrl;
        } else if (data.data?.url) {
          downloadUrl = data.data.url;
        } else if (data.result?.downloadUrl) {
          downloadUrl = data.result.downloadUrl;
        } else if (data.result?.url) {
          downloadUrl = data.result.url;
        }
        
        if (downloadUrl) {
          console.log('Successfully extracted download URL:', downloadUrl);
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
        console.error('Download URL not found in response. Full response:', JSON.stringify(data, null, 2));
        throw new Error('Download URL not found in API response. Response structure: ' + JSON.stringify(Object.keys(data)));
      } else {
        const errorText = await response.text();
        console.error('API error response (status ' + response.status + '):', errorText);
        throw new Error(`API request failed with status ${response.status}. Details: ${errorText}`);
      }
      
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
