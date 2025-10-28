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

    console.log(`MP4 download requested for video: ${videoId}, title: ${title}`);

    // Use cobalt.tools API to get direct download link
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    try {
      const cobaltResponse = await fetch('https://api.cobalt.tools/api/json', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: youtubeUrl,
          vCodec: 'h264',
          vQuality: '1080',
          aFormat: 'mp3',
          isAudioOnly: false
        })
      });

      const cobaltData = await cobaltResponse.json();
      console.log('Cobalt API response:', cobaltData);

      if (cobaltData.status === 'redirect' || cobaltData.status === 'stream') {
        const downloadUrl = cobaltData.url;
        
        return new Response(
          JSON.stringify({ 
            success: true,
            videoId,
            title,
            downloadUrl,
            format: 'mp4',
            quality: '1080p'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      throw new Error('Could not get download link from cobalt');
      
    } catch (cobaltError) {
      console.error('Cobalt API error:', cobaltError);
      
      // Try alternative API
      try {
        const altResponse = await fetch(`https://api.vevioz.com/api/button/videos/${videoId}`);
        const altData = await altResponse.json();
        
        if (altData.video && altData.video.length > 0) {
          const videoUrl = altData.video[0].url;
          const quality = altData.video[0].quality || '720p';
          
          return new Response(
            JSON.stringify({ 
              success: true,
              videoId,
              title,
              downloadUrl: videoUrl,
              format: 'mp4',
              quality
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      } catch (altError) {
        console.error('Alternative API error:', altError);
      }
      
      throw new Error('All download services failed');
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
