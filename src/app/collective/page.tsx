'use client';

import { motion } from 'framer-motion';
import { Users, Brain, Zap, Shield, ArrowRight, Share2, Network, TrendingUp, Activity, Crown, Sparkles } from 'lucide-react';

export default function CollectivePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-800 p-6 lg:p-12 font-inter relative overflow-hidden flex flex-col items-center">

            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-200/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-amber-100/20 blur-[140px] rounded-full pointer-events-none" />

            <div className="max-w-7xl w-full space-y-16 lg:space-y-24 relative z-10 pt-16 lg:pt-20">
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-b border-slate-200 pb-12 lg:pb-16 gap-8">
                    <div className="space-y-4 lg:space-y-6">
                        <div className="flex items-center gap-3 text-indigo-600 font-black uppercase tracking-[0.5em] text-[10px]">
                            <div className="p-1.5 rounded-lg bg-indigo-100 border border-indigo-200">
                                <Network size={16} />
                            </div>
                            <span>Enterprise Neural Layer</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-none">Collective <span className="text-gradient">Mind</span></h1>
                        <p className="text-lg lg:text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">Synthesis of organizational intelligence. Predicting group-think patterns and optimizing collaborative velocity through neural mapping.</p>
                    </div>
                    <button className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-8 lg:px-12 py-4 lg:py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-xl transition-all">
                        Initiate Global Synthesis
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
                    <div className="lg:col-span-2 bg-white rounded-3xl p-8 lg:p-12 space-y-8 relative overflow-hidden group shadow-xl border border-slate-200">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Network size={200} />
                        </div>
                        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 relative z-10">Active Intelligence Grid</h3>
                        <div className="h-[400px] lg:h-[500px] w-full flex items-center justify-center border border-dashed border-slate-300 rounded-3xl relative overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50/30">
                            <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1], rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="w-[400px] lg:w-[600px] h-[400px] lg:h-[600px] rounded-full border border-indigo-300 p-16 lg:p-20"
                                >
                                    <div className="w-full h-full rounded-full border border-rose-300" />
                                </motion.div>
                            </div>
                            <div className="relative z-10 text-center space-y-4 lg:space-y-6">
                                <div className="p-6 lg:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl inline-block mb-4">
                                    <Users size={72} className="text-indigo-600" />
                                </div>
                                <div className="space-y-2">
                                    <div className="text-4xl lg:text-5xl font-black tracking-tighter">12 Twins Connected</div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-600 bg-emerald-50 px-5 py-2 rounded-full border border-emerald-200 mx-auto inline-block">Optimal Synergy Detected</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8 lg:space-y-10">
                        <div className="bg-white rounded-3xl p-6 lg:p-8 border border-rose-200 relative overflow-hidden shadow-lg">
                            <div className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-rose-200/30 blur-[80px] rounded-full" />
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500 mb-6">Core Group Metrics</h3>
                            <div className="space-y-4 lg:space-y-5">
                                <MetricItem label="Innovation Bias" value="Highly Creative" />
                                <MetricItem label="Risk Appetite" value="Low-Moderate" />
                                <MetricItem label="Decisional Speed" value="Fast (3.8h)" />
                                <MetricItem label="Cognitive Variance" value="4.2%" />
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 lg:p-8 relative overflow-hidden group shadow-lg border border-slate-200">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-6">Strategic Hotspots</h3>
                            <div className="space-y-4 lg:space-y-5">
                                <div className="p-4 lg:p-5 rounded-2xl bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-l-red-500">
                                    <div className="text-xs font-black text-slate-700 mb-2 uppercase tracking-widest">Execution Friction</div>
                                    <p className="text-sm text-slate-500 leading-relaxed">82% clash probability between Profile A and Profile D on implementation speed.</p>
                                </div>
                                <div className="p-4 lg:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-l-emerald-500">
                                    <div className="text-xs font-black text-slate-700 mb-2 uppercase tracking-widest">Synergy Peak</div>
                                    <p className="text-sm text-slate-500 leading-relaxed">Profile B + F show 98.4% reasoning alignment on fiscal projections.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 lg:pt-12 border-t border-slate-200">
                    {[
                        { icon: TrendingUp, label: "Collective IQ", value: "+47%", color: "text-indigo-600" },
                        { icon: Activity, label: "Sync Rate", value: "98.2%", color: "text-emerald-600" },
                        { icon: Crown, label: "Top Performer", value: "Alpha-7", color: "text-amber-600" },
                        { icon: Sparkles, label: "Innovation Score", value: "9.4/10", color: "text-rose-600" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl p-6 text-center border border-slate-200 shadow-md">
                            <stat.icon size={28} className={`${stat.color} mx-auto mb-3`} />
                            <div className="text-2xl font-black text-slate-800">{stat.value}</div>
                            <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function MetricItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 group cursor-default">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-700 transition-colors">{label}</span>
            <span className="text-sm font-black text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl">{value}</span>
        </div>
    );
}
