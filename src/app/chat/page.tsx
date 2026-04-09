'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Brain, Send, Shield, Zap, RefreshCw, BarChart3,
    MessageSquare, UserCircle, Settings, ChevronRight,
    Sparkles, AlertCircle, Binary, Users, Cpu, FileText, Lock, LogOut,
    Menu, X
} from 'lucide-react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { BrainCore } from '@/lib/brain/BrainCore';
import { calculateCompatibility, simulateInteraction } from '@/lib/brain/EliteFeatures';
import { useAuth } from '@/lib/auth/AuthContext';
import { useRouter } from 'next/navigation';
import { CognitiveProfile } from '@/lib/brain/BrainCore';

interface Message {
    role: 'user' | 'twin';
    content: string;
    genericContent?: string;
    reflectionScore?: number;
    isRagActive?: boolean;
    retrievedContext?: string;
    revealed?: boolean;
}

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function ChatPage() {
    const { user, isAuthenticated, signOut, isLoading } = useAuth();
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [activeTab, setActiveTab] = useState<'chat' | 'viz' | 'sim' | 'compatibility' | 'vault'>('chat');
    const [comparisonMode, setComparisonMode] = useState(false);
    const [syncStatus, setSyncStatus] = useState(0);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) router.push('/');
    }, [isAuthenticated, isLoading, router]);

    const [profile, setProfile] = useState<CognitiveProfile | null>(null);

    useEffect(() => {
        const loadProfile = async () => {
            const saved = await BrainCore.loadFromStorage(user?.id || 'guest');
            if (saved) {
                setProfile(saved);
            } else {
                setProfile({
                    layers: {
                        identity: { name: user?.username || "Guest", role: "Elite Architect" },
                        cognitiveStyle: "Analytical-Reflective",
                        communicationVoice: "Strategic-Direct",
                        mentalModels: ["First Principles", "Risk Asymmetry"],
                        decisionPatterns: ["Long-term Bias"],
                        knowledgeDomain: "AI Systems"
                    },
                    confidenceScore: 0.98
                });
            }
        };
        if (isAuthenticated) loadProfile();
    }, [isAuthenticated, user]);

    const brain = useMemo(() => {
        if (!profile) return null;
        return new BrainCore(profile);
    }, [profile]);

    const saveProfile = async () => {
        if (brain) {
            const success = await brain.saveToStorage(user?.id || 'guest');
            if (success) alert("Neural Profile Synced to Local Storage.");
        }
    };

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages, isTyping]);

    useEffect(() => {
        const interval = setInterval(() => setSyncStatus(s => (s < 100 ? s + 1 : 100)), 50);
        return () => clearInterval(interval);
    }, []);

    const handleSend = async () => {
        if (!input.trim() || !brain) return;
        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);
        try {
            const result = await brain.generateResponse(input);
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    role: 'twin', content: result.content,
                    genericContent: "As an AI, I suggest analyzing the situation from multiple angles.",
                    reflectionScore: result.reflectionScore,
                    isRagActive: result.isRagActive,
                    retrievedContext: result.retrievedContext
                }]);
                setIsTyping(false);
            }, 1200);
        } catch (error) {
            console.error("Inference Error:", error);
            setIsTyping(false);
        }
    };

    const radarData = brain ? brain.getRadarData() : { labels: [], datasets: [] };
    const compat = calculateCompatibility(profile || {}, profile || {});

    if (isLoading || !brain) return (
        <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center flex-col gap-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin" />
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 animate-pulse">
                {isLoading ? 'Initializing Neural Channel...' : 'Calibrating Twin Profile...'}
            </span>
        </div>
    );

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-800 overflow-hidden font-inter relative">
            <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-rose-200/20 blur-[120px] rounded-full pointer-events-none" />

            {/* Mobile Toggle */}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden fixed top-6 left-6 z-50 p-3 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200">
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* SIDEBAR */}
            <motion.aside
                initial={{ x: -320 }}
                animate={{ x: sidebarOpen ? 0 : -320 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed lg:relative w-80 border-r border-slate-200 bg-white/70 backdrop-blur-2xl flex flex-col p-8 z-40 shadow-xl h-full"
            >
                <div className="flex items-center gap-4 mb-12">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-lg">
                        <Brain className="text-white" size={28} />
                    </div>
                    <div>
                        <h2 className="font-black text-[10px] tracking-[0.3em] text-indigo-600 uppercase">Core Ver. 2.5</h2>
                        <p className="text-2xl font-black tracking-tighter uppercase">Twin<span className="text-slate-400">ID</span></p>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem icon={<MessageSquare size={20} />} label="Intelligence" active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} />
                    <SidebarItem icon={<BarChart3 size={20} />} label="Cognitive Map" active={activeTab === 'viz'} onClick={() => setActiveTab('viz')} />
                    <SidebarItem icon={<Cpu size={20} />} label="Simulation" active={activeTab === 'sim'} onClick={() => setActiveTab('sim')} />
                    <SidebarItem icon={<Users size={20} />} label="Team Sync" active={activeTab === 'compatibility'} onClick={() => setActiveTab('compatibility')} />
                    <SidebarItem icon={<FileText size={20} />} label="Legacy Will" active={activeTab === 'vault'} onClick={() => setActiveTab('vault')} />
                </nav>

                <div className="mt-auto space-y-6">
                    <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-rose-50 p-6 border border-slate-200">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest mb-3">
                            <span className="text-indigo-600">Neural Sync</span>
                            <span className="text-slate-600">{syncStatus}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                            <motion.div animate={{ width: `${syncStatus}%` }} className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full" />
                        </div>
                    </div>
                    <button onClick={signOut} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all group">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center overflow-hidden">
                            {user?.avatar_url ? (
                                <img src={user.avatar_url} alt="Profile" className="w-full h-full object-cover rounded-full" />
                            ) : (
                                <UserCircle size={24} className="text-rose-500" />
                            )}
                        </div>
                        <div className="text-left flex-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Active Node</p>
                            <p className="text-sm font-bold truncate max-w-[120px]">{user?.username || 'Authorized'}</p>
                        </div>
                        <LogOut size={18} className="text-slate-400 group-hover:text-rose-500 transition-colors" />
                    </button>
                </div>
            </motion.aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
                <AnimatePresence mode="wait">
                    {activeTab === 'chat' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col h-full">
                            <header className="h-20 border-b border-slate-200 flex items-center justify-between px-8 bg-white/50 backdrop-blur-2xl">
                                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                                    <div className="flex items-center gap-2 text-emerald-600">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                        <span>Secure Neural Channel</span>
                                    </div>
                                    <div className="hidden md:flex items-center gap-2">
                                        <Lock size={14} /><span>AES-256</span>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <button onClick={() => setComparisonMode(!comparisonMode)}
                                        className={`px-4 py-2 rounded-full border text-[10px] font-black tracking-widest uppercase transition-all ${comparisonMode ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600'}`}>
                                        {comparisonMode ? 'Single View' : 'Compare'}
                                    </button>
                                    <button onClick={saveProfile} title="Save Profile">
                                        <Settings size={20} className="text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors" />
                                    </button>
                                </div>
                            </header>

                            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-10">
                                {messages.length === 0 && (
                                    <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-8 pt-20">
                                        <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-indigo-100 to-rose-100 flex items-center justify-center border border-slate-200 shadow-xl relative">
                                            <div className="absolute inset-0 bg-indigo-200/30 blur-2xl rounded-full" />
                                            <Sparkles size={48} className="text-indigo-600 relative z-10" />
                                        </div>
                                        <div className="space-y-4">
                                            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase text-gradient">Neural Mirror Active.</h2>
                                            <p className="text-slate-500 text-lg leading-relaxed font-medium">Calibrated to <b className="text-indigo-600">@{user?.username || 'Neural-X'}</b>. Ready to simulate your cognitive patterns.</p>
                                        </div>
                                    </div>
                                )}
                                {messages.map((msg: Message, i: number) => (
                                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        {msg.role === 'user' ? (
                                            <div className="max-w-2xl p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600 to-indigo-700 text-white font-bold shadow-xl rounded-tr-none text-lg">
                                                {msg.content}
                                            </div>
                                        ) : (
                                            <div className={`grid gap-8 w-full ${comparisonMode ? 'grid-cols-1 lg:grid-cols-2' : 'max-w-4xl'}`}>
                                                {/* TWIN OUTPUT (The Clone) */}
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-1.5 rounded-lg bg-indigo-100 border border-indigo-200">
                                                                <Brain size={14} className="text-indigo-600" />
                                                            </div>
                                                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Neural Output (The Clone)</span>
                                                        </div>
                                                        {comparisonMode && !msg.revealed && (
                                                            <button 
                                                                onClick={() => {
                                                                    const newMessages = [...messages];
                                                                    newMessages[i].revealed = true;
                                                                    setMessages(newMessages);
                                                                }}
                                                                className="px-3 py-1.5 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-tighter rounded-lg shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2"
                                                            >
                                                                <Zap size={10} /> Reveal Neural Reasoning
                                                            </button>
                                                        )}
                                                    </div>
                                                    <div className={`relative rounded-2xl bg-white p-8 text-lg leading-relaxed text-slate-700 border-l-4 border-l-indigo-500 shadow-lg transition-all duration-700 ${comparisonMode && !msg.revealed ? 'blur-xl select-none grayscale' : ''}`}>
                                                        {msg.content}
                                                        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
                                                            <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                                                                <Shield size={12} /> Fidelity {Math.round(msg.reflectionScore * 100)}%
                                                            </div>
                                                            {msg.isRagActive && (
                                                                <div className="flex items-center gap-2 text-[10px] font-black text-rose-600 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200">
                                                                    <Binary size={12} /> Memory Injection Active
                                                                </div>
                                                            )}
                                                        </div>
                                                        {msg.isRagActive && (
                                                            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-100 text-[10px] text-slate-400 space-y-1">
                                                                <div className="font-black text-rose-400 uppercase tracking-widest">Injected Context (Walnut Tree etc):</div>
                                                                <p className="italic">{msg.retrievedContext}</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* BASELINE OUTPUT (Generic AI) */}
                                                {comparisonMode && (
                                                    <div className="space-y-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-1.5 rounded-lg bg-slate-100 border border-slate-200">
                                                                <Cpu size={14} className="text-slate-400" />
                                                            </div>
                                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[.3em]">Baseline (Generic GPT/LLM)</span>
                                                        </div>
                                                        <div className="rounded-2xl bg-slate-50 p-8 text-lg leading-relaxed text-slate-500 italic border-l-4 border-l-slate-300">
                                                            {msg.genericContent || "Generic AI would focus on high-level patterns without your specific mental models or grandfather's wisdom."}
                                                            <div className="mt-8 pt-6 border-t border-slate-200">
                                                                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Reasoning Gap: Significant</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-white px-6 py-4 rounded-2xl flex gap-2 border border-indigo-200 shadow-md">
                                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-6 lg:p-10 border-t border-slate-200 bg-white/30">
                                <div className="max-w-4xl mx-auto bg-white rounded-2xl p-2 flex items-center gap-2 border border-slate-200 focus-within:border-indigo-400 transition-all shadow-lg">
                                    <div className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors">
                                        <Sparkles size={22} />
                                    </div>
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                        placeholder="Communicate with your digital shadow..."
                                        className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-slate-700 text-lg placeholder:text-slate-400 font-medium"
                                    />
                                    <button onClick={handleSend} className="h-12 w-12 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white flex items-center justify-center hover:shadow-lg transition-all group">
                                        <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'viz' && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 p-8 lg:p-16 overflow-y-auto">
                            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="rounded-3xl bg-white p-8 lg:p-12 border border-slate-200 shadow-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-8 opacity-5">
                                            <Brain size={180} className="text-indigo-600" />
                                        </div>
                                        <h3 className="text-xl font-black uppercase tracking-[0.3em] mb-8 text-slate-800">Neural Fingerprint</h3>
                                        <div className="aspect-square max-w-md mx-auto">
                                            <Radar data={radarData} options={{
                                                scales: { r: { angleLines: { color: 'rgba(0,0,0,0.05)' }, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { display: false }, pointLabels: { color: '#64748b', font: { size: 12, weight: 'bold', family: 'Inter' } } } },
                                                plugins: { legend: { display: false } }
                                            }} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <VizTile icon={<RefreshCw size={28} />} title="Synchronicity" value="98.2%" sub="Phase-Locked" color="text-indigo-600" />
                                        <VizTile icon={<Zap size={28} />} title="Variance" value="0.04" sub="Near Identical" color="text-emerald-600" />
                                    </div>
                                </div>
                                <div className="rounded-3xl bg-white p-8 border border-slate-200 shadow-xl space-y-6">
                                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600 flex items-center gap-2">
                                        <Shield size={16} /> Neural Layer Analysis
                                    </h3>
                                    <div className="space-y-4">
                                        <PatternItem label="Layer 1: Identity Base" value="98%" />
                                        <PatternItem label="Layer 2: Cognitive Style" value="94%" />
                                        <PatternItem label="Layer 3: Communication Voice" value="89%" />
                                        <PatternItem label="Layer 4: Mental Models" value="92%" />
                                        <PatternItem label="Layer 5: Decision Patterns" value="85%" />
                                        <PatternItem label="Layer 6: Knowledge Domain" value="96%" />
                                        <PatternItem label="Layer 7: Emotional Patterns" value="82%" />
                                    </div>
                                    <div className="pt-4 border-t border-slate-100">
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                                            <span>Overall Confidence</span>
                                            <span className="text-emerald-500">OPTIMIZED</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full w-[94%] bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'sim' && <SimulationTab brain={brain} />}

                    {activeTab === 'compatibility' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 p-8 lg:p-16 overflow-y-auto">
                            <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 lg:p-16 space-y-12 shadow-2xl border border-slate-200 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-rose-500 to-indigo-500" />
                                <div className="text-center space-y-3">
                                    <h2 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-none">Synergy <span className="text-gradient">Report</span></h2>
                                    <p className="text-slate-500 text-sm tracking-widest uppercase font-black">Profile Alignment Analytics</p>
                                </div>
                                <div className="flex justify-center py-8">
                                    <div className="relative w-64 h-64 group">
                                        <div className="absolute inset-0 bg-indigo-200/50 blur-3xl rounded-full animate-pulse" />
                                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                                            <circle cx="128" cy="128" r="110" stroke="currentColor" strokeWidth="14" fill="transparent" className="text-slate-100" />
                                            <motion.circle cx="128" cy="128" r="110" stroke="currentColor" strokeWidth="14" fill="transparent" strokeDasharray={2 * Math.PI * 110} initial={{ strokeDashoffset: 2 * Math.PI * 110 }} animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - compat.score / 100) }} transition={{ duration: 2, ease: "easeOut" }} className="text-indigo-600" />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <div className="text-7xl font-black tracking-tighter">{compat.score}%</div>
                                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Optimized Flow</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-center">
                                    <div className="px-8 py-3 rounded-2xl border border-emerald-200 text-emerald-600 text-sm font-black uppercase tracking-[0.3em] bg-emerald-50">
                                        {compat.verdict}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {compat.factors.map((f, idx) => (
                                        <div key={idx} className="rounded-2xl bg-slate-50 p-6 border border-slate-200 hover:border-indigo-200 group transition-all">
                                            <div className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest group-hover:text-indigo-600">{f.label}</div>
                                            <div className="text-3xl font-black mb-3 tracking-tighter">{f.alignment}%</div>
                                            <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}

function SidebarItem({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
    return (
        <button onClick={onClick} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 relative group ${active ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
            {active && <motion.div layoutId="activePill" className="absolute left-0 w-1 h-8 bg-indigo-600 rounded-r-full" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />}
            <div className="group-hover:scale-110 transition-transform">{icon}</div>
            <span className="font-black tracking-[0.1em] text-xs uppercase">{label}</span>
        </button>
    );
}

function VizTile({ icon, title, value, sub, color }: any) {
    return (
        <div className="rounded-2xl bg-white p-8 flex flex-col items-center gap-4 border border-slate-200 hover:border-indigo-200 transition-all shadow-md">
            <div className="text-slate-400">{icon}</div>
            <div className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">{title}</div>
            <div className={`text-5xl font-black tracking-tighter ${color}`}>{value}</div>
            <div className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-400">{sub}</div>
        </div>
    );
}

function PatternItem({ label, value }: any) {
    return (
        <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-0 group cursor-default">
            <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors uppercase tracking-widest">{label}</span>
            <span className="text-xs font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">{value}</span>
        </div>
    );
}

function SimulationTab({ brain }: { brain: BrainCore | null }) {
    const [profileA, setProfileA] = useState({ name: 'Alpha', style: 'Analytical', riskTolerance: 'Low', domain: 'Engineering' });
    const [profileB, setProfileB] = useState({ name: 'Beta', style: 'Creative', riskTolerance: 'High', domain: 'Design' });
    const [context, setContext] = useState('high-pressure product launch');
    const [result, setResult] = useState<any>(null);
    const [isRunning, setIsRunning] = useState(false);

    const runSimulation = async () => {
        setIsRunning(true); setResult(null);
        await new Promise(r => setTimeout(r, 1800));
        setResult(simulateInteraction(profileA, profileB, context));
        setIsRunning(false);
    };

    const STYLES = ['Analytical', 'Creative', 'Systematic', 'Intuitive', 'Strategic', 'Empathetic'];
    const RISKS = ['Very Low', 'Low', 'Moderate', 'High', 'Very High'];
    const CONTEXTS = ['high-pressure product launch', 'crisis management scenario', 'long-term strategic planning', 'creative brainstorming session', 'cross-functional team conflict', 'investor negotiation'];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 p-8 lg:p-12 overflow-y-auto">
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="text-center space-y-3">
                    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Neural Simulation Engine v2.0</div>
                    <h2 className="text-6xl font-black tracking-tighter">Twin <span className="text-gradient">Collision</span></h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">Model interaction dynamics between two cognitive profiles in a given scenario.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { profile: profileA, setProfile: setProfileA, label: 'Twin Alpha', borderColor: 'border-indigo-200', labelColor: 'text-indigo-600' },
                        { profile: profileB, setProfile: setProfileB, label: 'Twin Beta', borderColor: 'border-rose-200', labelColor: 'text-rose-500' }
                    ].map(({ profile, setProfile, label, borderColor, labelColor }) => (
                        <div key={label} className={`bg-white rounded-2xl p-8 border ${borderColor} shadow-lg space-y-5`}>
                            <div className={`text-[10px] font-black uppercase tracking-[0.4em] ${labelColor}`}>{label}</div>
                            <input value={profile.name} onChange={e => setProfile((p: any) => ({ ...p, name: e.target.value }))} placeholder="Profile name..." className="w-full border border-slate-200 rounded-xl px-4 py-3 text-lg font-black outline-none focus:border-indigo-400 transition-all" />
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Cognitive Style</label>
                                    <select value={profile.style} onChange={e => setProfile((p: any) => ({ ...p, style: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold outline-none">
                                        {STYLES.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Risk Tolerance</label>
                                    <select value={profile.riskTolerance} onChange={e => setProfile((p: any) => ({ ...p, riskTolerance: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold outline-none">
                                        {RISKS.map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </div>
                            </div>
                            <input value={profile.domain} onChange={e => setProfile((p: any) => ({ ...p, domain: e.target.value }))} placeholder="Primary domain..." className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-indigo-400 transition-all" />
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg space-y-5">
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Simulation Context</div>
                    <div className="flex flex-wrap gap-3">
                        {CONTEXTS.map(c => (
                            <button key={c} onClick={() => setContext(c)} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${context === c ? 'bg-indigo-600 text-white shadow-md' : 'border border-slate-200 text-slate-500 hover:border-indigo-300'}`}>{c}</button>
                        ))}
                    </div>
                    <input value={context} onChange={e => setContext(e.target.value)} placeholder="Or type a custom scenario..." className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-indigo-400 transition-all" />
                </div>

                <button onClick={runSimulation} disabled={isRunning} className="w-full py-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-black text-sm uppercase tracking-[0.4em] hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4">
                    {isRunning ? (<><div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" /><span>Simulating Neural Collision...</span></>) : (<><Cpu size={22} /> Run Simulation</>)}
                </button>

                <AnimatePresence>
                    {result && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                            <div className="bg-white rounded-2xl p-8 border-l-4 border-l-indigo-500 shadow-xl space-y-4">
                                <div className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Simulation Output</div>
                                <p className="text-lg text-slate-700 leading-relaxed font-medium">{result.prediction}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-red-50 rounded-2xl p-8 border border-red-200 space-y-4">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-red-500 flex items-center gap-2"><AlertCircle size={14} /> Friction Points</div>
                                    {result.frictionPoints.map((p: string, i: number) => (
                                        <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600"><div className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />{p}</div>
                                    ))}
                                </div>
                                <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-200 space-y-4">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-2"><Zap size={14} /> Synergy Points</div>
                                    {result.synergyPoints.map((p: string, i: number) => (
                                        <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600"><div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />{p}</div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
