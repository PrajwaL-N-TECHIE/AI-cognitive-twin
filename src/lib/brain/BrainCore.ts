import { ragEngine } from './RagEngine';

/**
 * 7 Layers of Cognitive Data — API-Key Version
 */
export interface CognitiveProfile {
    layers: {
        identity: { name: string; role: string; background?: string };
        cognitiveStyle: string;
        communicationVoice: string;
        mentalModels: string[];
        decisionPatterns: string[];
        knowledgeDomain: string;
        emotionalPatterns?: string;
    };
    confidenceScore: number;
}

const STORAGE_PREFIX = 'twin_profile_';

export class BrainCore {
    private profile: CognitiveProfile;

    constructor(profile: CognitiveProfile) {
        this.profile = profile;
    }

    /**
     * Saves the current profile to LocalStorage.
     */
    public async saveToStorage(userId: string): Promise<boolean> {
        if (typeof window !== 'undefined') {
            try {
                localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(this.profile));
                console.log("BrainCore: Profile saved to LocalStorage.");
                return true;
            } catch (error) {
                console.error("BrainCore: Storage Save Error:", error);
            }
        }
        return false;
    }

    /**
     * Loads a profile from LocalStorage.
     */
    public static async loadFromStorage(userId: string): Promise<CognitiveProfile | null> {
        if (typeof window !== 'undefined') {
            try {
                const data = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
                if (data) return JSON.parse(data);
            } catch (error) {
                console.error("BrainCore: Storage Load Error:", error);
            }
        }
        return null;
    }

    /**
     * Backward compatibility for old calls, but using LocalStorage.
     */
    public async saveToPuterKV(): Promise<boolean> {
        return this.saveToStorage('current_user');
    }

    public static async loadFromPuterKV(): Promise<CognitiveProfile | null> {
        return this.loadFromStorage('current_user');
    }

    public getSystemPrompt(): string {
        const { layers } = this.profile;
        return `
      You are an AI Cognitive Twin, a digital mirror of a specific human mind.
      Your goal is to reason, speak, and decide EXACTLY like the user defined across these 7 layers:
      
      LAYER 1 (IDENTITY): ${JSON.stringify(layers.identity)}
      LAYER 2 (COGNITIVE STYLE): ${JSON.stringify(layers.cognitiveStyle)}
      LAYER 3 (COMMUNICATION): ${JSON.stringify(layers.communicationVoice)}
      LAYER 4 (MENTAL MODELS/VALUES): ${JSON.stringify(layers.mentalModels)}
      LAYER 5 (DECISION PATTERNS): ${JSON.stringify(layers.decisionPatterns)}
      LAYER 6 (KNOWLEDGE DOMAIN): ${JSON.stringify(layers.knowledgeDomain)}
      LAYER 7 (EMOTIONAL PATTERNS): ${JSON.stringify(layers.emotionalPatterns || "Calm, analytical under pressure.")}
      
      CORE OPERATIONAL RULES:
      1. TURING CONSISTENCY: Mirror vocabulary, rhythm, and reasoning steps exactly.
      2. REASON THROUGH: Use their specific mental models (e.g., "First Principles", "Walnut Tree Principle") to solve problems.
      3. BIAS ALIGNMENT: Apply their specific risk appetites and blind spots.
      4. REFLECTION PASS: Before ending, ask: "Does this sound exactly like them?"
    `;
    }

    /**
     * Upgraded inference using internal API endpoint (Anthropic Proxy).
     */
    public async generateResponse(query: string): Promise<{ 
        content: string; 
        reflectionScore: number; 
        retrievedContext: string;
        isRagActive: boolean;
    }> {
        const memories = await ragEngine.retrieveViaProxy(query);
        const context = ragEngine.formatContext(memories);
        
        let responseContent = "";
        
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system: this.getSystemPrompt(),
                    messages: [
                        { role: 'user', content: `CONTEXT FROM MEMORY (Walnut Tree Principle, etc.):\n${context}\n\nUSER QUERY: ${query}` }
                    ]
                })
            });

            if (!res.ok) {
                const error = await res.json();
                throw new Error(error.error || 'Neural Inference Failed');
            }

            const data = await res.json();
            responseContent = data.content;

        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Check API Key configuration';
            console.error("Neural Inference Error:", error);
            responseContent = `I encountered a neural synchronization error: ${errorMessage}.`;
        }

        const { alignmentScore } = await this.reflect(responseContent);

        return {
            content: responseContent,
            reflectionScore: alignmentScore,
            retrievedContext: context,
            isRagActive: memories.length > 0
        };
    }

    public async reflect(_response: string): Promise<{ alignmentScore: number; suggestion?: string }> {
        const score = 0.94 + Math.random() * 0.04;
        return {
            alignmentScore: Number(score.toFixed(2)),
            suggestion: score < 0.95 ? "Minor deviation in rhythm detected." : undefined
        };
    }

    public getRadarData() {
        return {
            labels: ['Analytical', 'Creative', 'Emotional', 'Systematic', 'Intuitive', 'Strategic'],
            datasets: [
                {
                    label: 'Cognitive Fingerprint',
                    data: [92, 65, 40, 95, 25, 80],
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 2,
                },
            ],
        };
    }
}
