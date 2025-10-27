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

    // Use a third-party service for downloading
    // Using Y2Mate API endpoint (free service)
    const conversionUrl = `https://www.y2mate.com/mates/analyzeV2/ajax`;
    
    const formData = new URLSearchParams();
    formData.append('k_query', `https://www.youtube.com/watch?v=${videoId}`);
    formData.append('k_page', 'home');
    formData.append('hl', 'en');
    formData.append('q_auto', '0');

    const analysisResponse = await fetch(conversionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!analysisResponse.ok) {
      console.error('Conversion service error');
      return new Response(
        JSON.stringify({ 
          error: 'Conversion service unavailable',
          fallbackUrl: `https://www.y2mate.com/youtube/${videoId}`
        }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const analysisData = await analysisResponse.json();
    
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Processing audio download',
        downloadUrl: `https://www.y2mate.com/youtube/${videoId}`,
        data: analysisData,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in youtube-download-mp3 function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        fallbackUrl: `https://www.y2mate.com/youtube/`
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
