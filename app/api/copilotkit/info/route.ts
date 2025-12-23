import type { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Return agent info response to satisfy CopilotKit runtime sync
    return new Response(JSON.stringify({
      agents: [
        {
          name: 'browser_assistant',
          description: 'A browser assistant that can analyze web pages and provide intelligent suggestions',
          default: true,
        },
      ],
      runtimeUrl: '/api/copilotkit',
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error handling GET request for /api/copilotkit/info:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}