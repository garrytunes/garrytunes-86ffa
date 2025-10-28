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

    // Return conversion service URL
    // Multiple reliable converter options
    const converterOptions = [
      {
        name: 'Y2Meta',
        url: `https://y2meta.tube/en/youtube/${videoId}`,
        description: 'Select MP3 format and quality'
      },
      {
        name: 'YTMP3',
        url: `https://ytmp3.nu/youtube-to-mp3/?url=https://www.youtube.com/watch?v=${videoId}`,
        description: 'Direct MP3 conversion'
      }
    ];

    return new Response(
      JSON.stringify({ 
        success: true,
        videoId,
        title,
        converterOptions,
        recommendedConverter: converterOptions[0]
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
