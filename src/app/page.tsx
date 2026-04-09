'use client';

import { motion } from 'framer-motion';
import { Brain, ArrowRight, Activity, Globe, Lock, Zap, Shield, ChevronRight, Sparkles, TrendingUp, Award, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth/AuthContext';

export default function Home() {
  const { user, isAuthenticated, signIn } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-800 flex flex-col font-inter relative overflow-x-hidden">

      {/* Premium Light Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-200/30 blur-[140px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-rose-200/30 blur-[140px] rounded-full pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-amber-100/20 blur-[160px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 lg:px-12 py-6 flex justify-between items-center backdrop-blur-2xl bg-white/70 border-b border-slate-200">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-lg group-hover:shadow-xl transition-all">
            <Brain className="text-white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">Cognitive<span className="text-gradient">Twin</span></span>
        </div>

        <div className="hidden md:flex gap-8 lg:gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
          <Link href="#tech" className="hover:text-indigo-600 transition-all hover:tracking-[0.4em]">Technology</Link>
          <Link href="#use-cases" className="hover:text-indigo-600 transition-all hover:tracking-[0.4em]">Use Cases</Link>
          <Link href="#trust" className="hover:text-indigo-600 transition-all hover:tracking-[0.4em]">Trust</Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <Link href="/chat">
              <button className="px-6 lg:px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white text-[10px] font-black uppercase tracking-widest hover:shadow-lg transition-all">
                Dashboard
              </button>
            </Link>
          ) : (
            <button onClick={signIn} className="px-6 lg:px-8 py-3 rounded-xl bg-white text-slate-800 text-[10px] font-black uppercase tracking-widest border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm">
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center pt-40 lg:pt-52 pb-24 lg:pb-32 px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-slate-200 text-indigo-600 text-[10px] font-black tracking-[0.4em] uppercase mb-12 shadow-md"
        >
          <Activity size={14} className="animate-pulse" />
          <span>Portable Human Intelligence Layer</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="space-y-4 mb-12 lg:mb-16 text-center"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] text-slate-800">
            Your Mind.
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] text-gradient">
            Permanent.
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-2xl text-slate-500 max-w-3xl leading-relaxed mb-16 lg:mb-20 font-medium text-center"
        >
          Technology that captures, preserves, and scales human cognition.
          <span className="text-slate-700 block mt-2 font-semibold">The first digital mirror of a specific human mind.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Link href="/onboarding">
            <button className="group bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-12 lg:px-16 py-5 lg:py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 hover:shadow-xl transition-all relative overflow-hidden">
              <span className="relative z-10">Initialize Twin</span>
              <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </Link>
          <button className="bg-white px-10 lg:px-12 py-5 lg:py-6 rounded-2xl font-black text-xs text-slate-600 uppercase tracking-widest border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm">
            Watch Technical Deep-dive
          </button>
        </motion.div>
      </main>

      {/* Feature Section */}
      <section id="tech" className="px-6 lg:px-10 py-24 lg:py-40 relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <FeatureCard
            icon={<Globe className="text-indigo-600" size={32} />}
            title="Global Scalability"
            description="Deploy your expertise across 10,000 domains simultaneously. Your intelligence, infinitely scalable."
            index={0}
          />
          <FeatureCard
            icon={<Lock className="text-rose-500" size={32} />}
            title="Neural Privacy"
            description="Encrypted local-first memory layers. Your cognitive patterns never leave your control."
            index={1}
          />
          <FeatureCard
            icon={<Zap className="text-emerald-500" size={32} />}
            title="Drift Detection"
            description="Real-time monitoring of decision patterns. Alerting you the moment your reasoning deviates."
            index={2}
          />
        </div>
      </section>

      {/* Trust Badges */}
      <section id="trust" className="px-6 lg:px-10 py-16 border-t border-slate-200 bg-white/50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 lg:gap-16">
          {[
            { icon: Shield, label: "Bank-Grade Encryption", color: "text-emerald-600" },
            { icon: Award, label: "ISO 27001 Certified", color: "text-indigo-600" },
            { icon: Star, label: "4.98/5 User Rating", color: "text-amber-500" },
            { icon: CheckCircle, label: "GDPR Compliant", color: "text-rose-500" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <item.icon size={20} className={item.color} />
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="p-12 lg:p-20 border-t border-slate-200 text-center relative z-10 bg-white/30">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Cognitive Twin © 2026 • Evolutionary Intelligence</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl p-8 lg:p-12 space-y-6 flex flex-col items-start border border-slate-200 hover:border-indigo-200 hover:shadow-xl transition-all duration-500"
    >
      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 shadow-inner group-hover:border-indigo-200 transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-3xl lg:text-4xl font-black text-slate-800 tracking-tighter leading-tight group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-base lg:text-lg font-medium group-hover:text-slate-600 transition-colors">{description}</p>
    </motion.div>
  );
}
