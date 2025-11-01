import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const API_KEY = Deno.env.get('VIDEO_DOWNLOAD_API_KEY');
const API_BASE_URL = 'https://p.savenow.to';

async function pollProgress(jobId: string, maxAttempts = 60): Promise<string> {
  for (let i = 0; i < maxAttempts; i++) {
    const progressUrl = `${API_BASE_URL}/ajax/progress?id=${jobId}`;
    const response = await fetch(progressUrl);
    const data = await response.json();
    
    console.log(`Progress check ${i + 1}: ${data.progress}/1000 - ${data.text}`);
    
    // Check if download is complete
    if (data.progress === 1000 && data.download_url) {
      return data.download_url;
    }
    
    // Only throw error if there's an actual failure message (not just initializing)
    if (data.text && data.text.toLowerCase().includes('error') || data.text && data.text.toLowerCase().includes('failed')) {
      throw new Error(data.text || 'Download failed');
    }
    
    // Wait 3 seconds before next check
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
  
  throw new Error('Download timeout - please try again');
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const videoUrl = url.searchParams.get('url');
    const quality = url.searchParams.get('quality') || '1080';
    
    if (!videoUrl) {
      return new Response(
        JSON.stringify({ error: 'URL parameter is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!API_KEY) {
      return new Response(
        JSON.stringify({ error: 'API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Video download requested for: ${videoUrl} at ${quality}p quality`);

    // Initiate download with video-download-api.com
    const downloadUrl = `${API_BASE_URL}/ajax/download.php?${new URLSearchParams({
      format: quality,
      url: videoUrl,
      apikey: API_KEY,
      audio_quality: '128'
    })}`;

    console.log(`Initiating download with quality: ${quality}p...`);
    const response = await fetch(downloadUrl);
    const data = await response.json();

    if (!data.success || !data.id) {
      throw new Error('Failed to initiate download');
    }

    console.log(`Download initiated with ID: ${data.id}`);

    // Poll for download completion
    const finalDownloadUrl = await pollProgress(data.id);
    
    console.log('Download ready, redirecting...');
    
    // Redirect to the final download URL
    return Response.redirect(finalDownloadUrl, 302);

  } catch (error) {
    console.error('Error in download-video function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
