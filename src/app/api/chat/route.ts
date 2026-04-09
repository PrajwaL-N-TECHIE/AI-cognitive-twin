import { NextRequest, NextResponse } from 'next/server';

/**
 * /api/chat — Server-side AI Proxy
 * Uses the Anthropic API Directly (Claude 3.5 Sonnet)
 * 
 * IMPORTANT: Requires ANTHROPIC_API_KEY in .env.local
 */

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

export async function POST(request: NextRequest) {
    try {
        const { messages, system, model = 'claude-3-5-sonnet-20240620' } = await request.json();
        const apiKey = process.env.ANTHROPIC_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Inference Error: Anthropic API Key not configured in .env.local' },
                { status: 500 }
            );
        }

        const response = await fetch(ANTHROPIC_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model,
                max_tokens: 2048,
                system,
                messages: messages.map((m: { role: string; content: string }) => ({
                    role: m.role === 'twin' ? 'assistant' : 'user',
                    content: m.content
                }))
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Anthropic API Error:', errorData);
            return NextResponse.json(
                { error: `Anthropic API error: ${errorData.error?.message || 'Unknown error'}` },
                { status: response.status }
            );
        }

        const data = await response.json();
        const content = data.content?.[0]?.text || 'No response generated.';

        return NextResponse.json({ content });

    } catch (error: unknown) {
        console.error('Server side Chat Error:', error);
        return NextResponse.json(
            { error: 'Internal server error during neural inference.' },
            { status: 500 }
        );
    }
}
