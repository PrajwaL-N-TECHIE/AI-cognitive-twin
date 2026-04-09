'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, UserCircle, MessageSquare, Zap, Shield, ArrowRight, CheckCircle2, Activity, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/AuthContext';

const steps = [
    { id: 1, title: "Neural Origin", type: "intro", desc: "Setting the foundation of your cognitive twin." },
    { id: 2, title: "Opinion Grid", type: "questions", desc: "Mapping your first principles and moral logic." },
    { id: 3, title: "Narrative Self", type: "essay", desc: "Building your internal biographical context." },
    { id: 4, title: "The Pulse", type: "samples", desc: "Analyzing your unique communication tempo." },
    { id: 5, title: "Synthesis", type: "loading", desc: "Generating your immutable digital mirror." }
];

export default function OnboardingPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    const nextStep = () => {
        // If user is not authenticated, redirect to landing page to sign in first
        if (!isAuthenticated && currentStep === 1) {
            router.push('/');
            return;
        }
        if (currentStep < steps.length) setCurrentStep(currentStep + 1);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-800 flex flex-col font-inter relative overflow-hidden">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/30 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-200/30 blur-[140px] rounded-full pointer-events-none" />

            {/* Navigation */}
            <nav className="p-8 border-b border-slate-200 flex justify-between items-center relative z-20 bg-white/70 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-lg">
                        <Brain className="text-white" size={22} />
                    </div>
                    <span className="text-lg font-black tracking-tighter">COGNITIVE<span className="text-gradient">TWIN</span></span>
                </div>
                <div className="flex gap-3">
                    {steps.map((s) => (
                        <div key={s.id} className={`h-1.5 w-10 rounded-full transition-all duration-500 ${s.id <= currentStep ? 'bg-indigo-600 shadow-sm' : 'bg-slate-200'}`} />
                    ))}
                </div>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.02, y: -20 }}
                        className="w-full max-w-3xl bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl p-8 lg:p-14 space-y-10 shadow-2xl"
                    >
                        <div className="space-y-3 text-center">
                            <div className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em]">Phase 0{currentStep} / 05</div>
                            <h1 className="text-5xl font-black tracking-tighter text-gradient">{steps[currentStep - 1].title}</h1>
                            <p className="text-slate-500 text-lg">{steps[currentStep - 1].desc}</p>
                        </div>

                        <div className="min-h-[300px] flex flex-col justify-center">
                            {currentStep === 1 && <IntroStep next={nextStep} />}
                            {currentStep === 2 && <QuestionStep next={nextStep} />}
                            {currentStep === 3 && <EssayStep next={nextStep} />}
                            {currentStep === 4 && <SampleStep next={nextStep} />}
                            {currentStep === 5 && <SynthesisStep />}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}

function IntroStep({ next }: { next: () => void }) {
    return (
        <div className="space-y-10 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { icon: Shield, color: 'text-emerald-500', bg: 'bg-emerald-50 border-emerald-200', title: 'Encrypted', desc: 'Your neural data is protected by AES-256 encryption.' },
                    { icon: Zap, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200', title: 'Real-time', desc: 'Asynchronous processing ensures your twin learns instantly.' },
                    { icon: Activity, color: 'text-rose-500', bg: 'bg-rose-50 border-rose-200', title: 'Self-Evolving', desc: 'Your twin adapts as your perspectives change over time.' },
                ].map(item => (
                    <div key={item.title} className={`p-7 rounded-2xl border ${item.bg} space-y-4 flex flex-col items-center`}>
                        <div className={`p-3 rounded-xl bg-white border border-slate-200 shadow-sm`}>
                            <item.icon className={item.color} size={28} />
                        </div>
                        <h4 className="font-black text-xs tracking-widest uppercase text-slate-700">{item.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
            <button onClick={next} className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-14 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:shadow-xl transition-all flex items-center gap-3 mx-auto">
                Initialize Protocol <ChevronRight size={16} />
            </button>
        </div>
    );
}

function QuestionStep({ next }: { next: () => void }) {
    const [selected, setSelected] = useState<number | null>(null);
    return (
        <div className="space-y-8">
            <div className="bg-slate-50 rounded-2xl p-10 border border-slate-200 space-y-8">
                <h3 className="text-2xl font-bold font-serif italic text-slate-800 leading-snug text-center">&quot;In the face of systemic paradox, do you favor radical innovation over historical preservation?&quot;</h3>
                <div className="grid grid-cols-5 gap-4">
                    {[1, 2, 3, 4, 5].map((val) => (
                        <button key={val} onClick={() => setSelected(val)}
                            className={`h-14 rounded-xl border text-sm font-black transition-all ${selected === val ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'border-slate-200 hover:border-indigo-300 text-slate-500'}`}>
                            {val}
                        </button>
                    ))}
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">
                    <span>Innovation</span><span>Preservation</span>
                </div>
            </div>
            <button onClick={next} disabled={selected === null} className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                Commit To Pattern
            </button>
        </div>
    );
}

function EssayStep({ next }: { next: () => void }) {
    const [text, setText] = useState('');
    return (
        <div className="space-y-6">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-8 outline-none text-lg text-slate-700 focus:border-indigo-400 transition-all resize-none leading-relaxed"
                placeholder="Describe the architecture of your internal world. Your history, your mission, and the fundamental beliefs that hold your worldview together." />
            <button onClick={next} disabled={text.trim().length < 20} className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-[0.3em] hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed">
                Analyze Narrative Nodes
            </button>
            {text.length > 0 && text.length < 20 && (
                <p className="text-center text-xs text-indigo-500 font-bold">Share a little more to continue...</p>
            )}
        </div>
    );
}

function SampleStep({ next }: { next: () => void }) {
    return (
        <div className="space-y-8 text-center">
            <div className="p-14 border-2 border-dashed border-slate-300 rounded-3xl group hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer">
                <MessageSquare size={56} className="mx-auto mb-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                <p className="text-xl font-black text-slate-700">Import Neural Pulses</p>
                <p className="text-sm text-slate-500 mt-3 max-w-xs mx-auto">Upload chat exports, emails, or personal logs to calibrate communication tempo.</p>
            </div>
            <button onClick={next} className="w-full py-5 rounded-2xl bg-slate-100 border border-slate-200 font-black text-[11px] uppercase tracking-[0.4em] text-slate-500 hover:text-slate-700 hover:bg-slate-200 transition-colors">
                Bypass Calibration (Manual Sync)
            </button>
        </div>
    );
}

function SynthesisStep() {
    const router = useRouter();
    return (
        <div className="space-y-10 text-center py-8">
            <div className="relative w-28 h-28 mx-auto">
                <div className="absolute inset-0 bg-indigo-300/40 blur-3xl rounded-full" />
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-indigo-400 rounded-full opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Brain className="text-indigo-600 animate-pulse" size={80} />
                </div>
            </div>
            <div className="space-y-4">
                <div className="text-4xl font-black text-slate-800 tracking-tighter">Synthesis Complete</div>
                <p className="text-slate-500 max-w-sm mx-auto text-lg leading-relaxed">Your digital mirror is assembled and calibrated. Welcome to your Intelligence Layer.</p>
            </div>
            <button onClick={() => router.push('/chat')} className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-14 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:shadow-xl transition-all">
                Engage Intelligence
            </button>
        </div>
    );
}
