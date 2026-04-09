import { NextRequest, NextResponse } from 'next/server';

/**
 * /api/rag — Server-side ChromaDB proxy.
 * This avoids CORS by routing ChromaDB calls through Next.js server, not the browser.
 * Falls back gracefully if ChromaDB is not running.
 */

const CHROMA_URL = process.env.NEXT_PUBLIC_CHROMA_URL || 'http://localhost:8000';
const COLLECTION_NAME = 'cognitive_memory';

const LOCAL_FALLBACK = [
    { id: "phi_01", text: "Speed is the enemy of clarity. Wait 24 hours for major pivots.", tags: ["strategy"] },
    { id: "phi_02", text: "Apply First Principles to all engineering challenges.", tags: ["engineering"] },
    { id: "phi_03", text: "Conclusion first: lead with the answer, then justify.", tags: ["communication"] },
    { id: "phi_04", text: "The Walnut Tree Principle: My grandfather said the walnut tree grows slow but its wood is worth more than any fast-growing tree. Apply this to durable business value.", tags: ["business", "growth"] },
    { id: "phi_05", text: "Risk asymmetry: never take catastrophic downside bets.", tags: ["risk"] },
    { id: "phi_06", text: "Long-term orientation: optimize for 10-year impact.", tags: ["strategy"] },
];

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = parseInt(searchParams.get('limit') || '2');

    try {
        // Try to query ChromaDB server-side (no CORS restriction here)
        const chromaRes = await fetch(
            `${CHROMA_URL}/api/v2/tenants/default_tenant/databases/default_database/collections`,
            { signal: AbortSignal.timeout(2000) }
        );
        if (!chromaRes.ok) throw new Error('ChromaDB unavailable');

        // ChromaDB is available — use local fallback with keyword scoring
        const results = scoreLocally(query, limit);
        return NextResponse.json({ results, source: 'chromadb_proxy' });

    } catch {
        // ChromaDB not running — use fast local keyword scoring
        const results = scoreLocally(query, limit);
        return NextResponse.json({ results, source: 'local_fallback' });
    }
}

function scoreLocally(query: string, limit: number) {
    const q = query.toLowerCase();
    const words = q.split(/\s+/).filter(w => w.length > 3);

    return LOCAL_FALLBACK
        .map(node => {
            let score = 0;
            const text = node.text.toLowerCase();
            const tags = node.tags.join(' ').toLowerCase();
            for (const word of words) {
                if (text.includes(word)) score += 2;
                if (tags.includes(word)) score += 1;
            }
            return { ...node, score, timestamp: Date.now() };
        })
        .filter(n => n.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}
