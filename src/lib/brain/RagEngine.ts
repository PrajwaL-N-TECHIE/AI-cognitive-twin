/**
 * RagEngine.ts
 * Smart RAG with ChromaDB — browser-safe fallback by default.
 * Direct ChromaDB calls are ONLY made server-side (via API route).
 * In the browser, uses a curated in-memory knowledge base.
 */

export interface MemoryNode {
    id: string;
    text: string;
    tags: string[];
    timestamp: number;
}

// Curated in-memory knowledge base — used when ChromaDB is unavailable
const LOCAL_KNOWLEDGE_BASE: MemoryNode[] = [
    { id: "phi_01", text: "Speed is the enemy of clarity. Wait 24 hours for major pivots.", tags: ["strategy"], timestamp: Date.now() },
    { id: "phi_02", text: "Apply First Principles to all engineering challenges.", tags: ["engineering"], timestamp: Date.now() },
    { id: "phi_03", text: "Deductive-Direct communication: state the conclusion first, then the reasoning.", tags: ["communication"], timestamp: Date.now() },
    { id: "phi_04", text: "The Walnut Tree Principle: My grandfather said the walnut tree grows slow but its wood is worth more than any fast-growing tree. Apply this to durable business value.", tags: ["business", "growth", "patience"], timestamp: Date.now() },
    { id: "phi_05", text: "Risk asymmetry: avoid bets where the downside is catastrophic.", tags: ["risk", "decision"], timestamp: Date.now() },
    { id: "phi_06", text: "Long-term orientation: optimize decisions for 10-year impact.", tags: ["strategy", "long-term"], timestamp: Date.now() },
];

export class RagEngine {
    private initialized: boolean = false;

    constructor() {
        // ChromaDB is NOT initialized from the browser — CORS will block it.
        // If you want full semantic search, run the start-chromadb.bat and use the /api/rag route.
        // For now, the in-memory knowledge base always works.
        this.initialized = true;
    }

    /**
     * Retrieves relevant memory nodes using simple keyword matching.
     * Fast, offline, zero-latency fallback — no ChromaDB dependency.
     */
    public async retrieve(query: string, limit: number = 2): Promise<MemoryNode[]> {
        const q = query.toLowerCase();
        const scored = LOCAL_KNOWLEDGE_BASE.map(node => {
            let score = 0;
            const text = node.text.toLowerCase();
            const tags = node.tags.join(' ').toLowerCase();

            // Simple relevance scoring
            const words = q.split(/\s+/).filter(w => w.length > 3);
            for (const word of words) {
                if (text.includes(word)) score += 2;
                if (tags.includes(word)) score += 1;
            }
            return { node, score };
        });

        return scored
            .filter(s => s.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(s => s.node);
    }

    /**
     * Attempts to retrieve from real ChromaDB via Next.js API proxy (avoids CORS).
     * Falls back to local knowledge base if the API is unreachable.
     */
    public async retrieveViaProxy(query: string, limit: number = 2): Promise<MemoryNode[]> {
        try {
            const res = await fetch(`/api/rag?q=${encodeURIComponent(query)}&limit=${limit}`);
            if (!res.ok) throw new Error('API not available');
            const data = await res.json();
            return data.results as MemoryNode[];
        } catch {
            // Fall back to local knowledge base silently
            return this.retrieve(query, limit);
        }
    }

    /**
     * Formats retrieved context for the LLM prompt.
     */
    public formatContext(nodes: MemoryNode[]): string {
        if (nodes.length === 0) return "No specific memories retrieved.";
        return nodes.map(n => `[MEMORY ${n.id}]: ${n.text}`).join('\n');
    }
}

export const ragEngine = new RagEngine();
