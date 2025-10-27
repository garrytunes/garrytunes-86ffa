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

    console.log(`MP4 quality options requested for video: ${videoId}, title: ${title}`);

    // Return available quality options with estimated file sizes
    const qualityOptions = [
      {
        quality: '144p',
        resolution: '256x144',
        estimatedSize: '10-20 MB (3 min)',
        bitrate: '200-400 Kbps',
        value: '144'
      },
      {
        quality: '240p',
        resolution: '426x240',
        estimatedSize: '20-40 MB (3 min)',
        bitrate: '400-700 Kbps',
        value: '240'
      },
      {
        quality: '360p',
        resolution: '640x360',
        estimatedSize: '40-80 MB (3 min)',
        bitrate: '700-1000 Kbps',
        value: '360'
      },
      {
        quality: '480p',
        resolution: '854x480',
        estimatedSize: '80-150 MB (3 min)',
        bitrate: '1-1.5 Mbps',
        value: '480'
      },
      {
        quality: '720p HD',
        resolution: '1280x720',
        estimatedSize: '150-300 MB (3 min)',
        bitrate: '2-3 Mbps',
        value: '720'
      },
      {
        quality: '1080p Full HD',
        resolution: '1920x1080',
        estimatedSize: '300-600 MB (3 min)',
        bitrate: '4-6 Mbps',
        value: '1080'
      }
    ];

    return new Response(
      JSON.stringify({ 
        success: true,
        videoId,
        title,
        qualityOptions,
        downloadBaseUrl: `https://www.y2mate.com/youtube/${videoId}`,
        note: 'Select quality to proceed with download'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in youtube-download-mp4 function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
