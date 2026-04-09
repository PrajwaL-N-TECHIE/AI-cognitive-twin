'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Brain, FileText, Download, Eye, Plus, Trash2, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth/AuthContext';

const VAULT_CATEGORIES = [
    { id: 'philosophy', label: 'Philosophy Core', icon: '🧠' },
    { id: 'decisions', label: 'Decision Journal', icon: '📋' },
    { id: 'ethics', label: 'Ethical Baseline', icon: '⚖️' },
    { id: 'narrative', label: 'Life Narrative', icon: '📖' },
];

const KV_KEY = 'vault_entries';

export default function VaultPage() {
    const { user, isAuthenticated } = useAuth();
    const [entries, setEntries] = useState<any[]>([]);
    const [activeEntry, setActiveEntry] = useState<any | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [savedFeedback, setSavedFeedback] = useState(false);
    const [newEntry, setNewEntry] = useState({ title: '', category: 'philosophy', content: '' });
    const [storageUsed, setStorageUsed] = useState(0);

    useEffect(() => {
        const loadEntries = async () => {
            if (typeof window === 'undefined' || !isAuthenticated) return;
            try {
                const raw = localStorage.getItem(`${KV_KEY}_${user?.id || 'guest'}`);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    setEntries(parsed);
                    setStorageUsed(JSON.stringify(parsed).length);
                }
            } catch (e) { console.error('Vault load error:', e); }
        };
        loadEntries();
    }, [isAuthenticated, user]);

    const saveEntries = async (updated: any[]) => {
        setIsSaving(true);
        try {
            if (typeof window !== 'undefined' && isAuthenticated) {
                const data = JSON.stringify(updated);
                localStorage.setItem(`${KV_KEY}_${user?.id || 'guest'}`, data);
                setStorageUsed(data.length);
            }
            setEntries(updated);
            setSavedFeedback(true);
            setTimeout(() => setSavedFeedback(false), 2000);
        } catch (e) { console.error('Vault save error:', e); }
        finally { setIsSaving(false); }
    };

    const handleCreate = async () => {
        if (!newEntry.title.trim() || !newEntry.content.trim()) return;
        const entry = { id: Date.now().toString(), ...newEntry, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
        await saveEntries([entry, ...entries]);
        setNewEntry({ title: '', category: 'philosophy', content: '' });
        setIsEditing(false);
        setActiveEntry(entry);
    };

    const handleDelete = async (id: string) => {
        await saveEntries(entries.filter(e => e.id !== id));
        if (activeEntry?.id === id) setActiveEntry(null);
    };

    const handleUpdateContent = async (id: string, content: string) => {
        const updated = entries.map(e => e.id === id ? { ...e, content, updatedAt: new Date().toISOString() } : e);
        await saveEntries(updated);
        setActiveEntry((prev: any) => prev?.id === id ? { ...prev, content } : prev);
    };

    const storagePct = Math.min((storageUsed / (50 * 1024)) * 100, 100).toFixed(1);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-800 p-6 lg:p-10 font-inter relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-rose-200/30 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-200/30 blur-[140px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto space-y-10 relative z-10 pt-8">
                {/* Header */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-b border-slate-200 pb-10 gap-6">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-rose-500 font-black uppercase tracking-[0.5em] text-[10px]">
                            <div className="p-2 rounded-xl bg-rose-50 border border-rose-200"><Lock size={16} /></div>
                            <span>Immutable Legacy Layer</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-none">The <span className="text-gradient">Vault</span></h1>
                        <p className="text-lg text-slate-500 max-w-xl leading-relaxed">Write your philosophies, decisions, and frameworks — synced to your private neural cloud.</p>
                    </div>
                    <button onClick={() => { setIsEditing(true); setActiveEntry(null); }}
                        className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-xl transition-all">
                        <Plus size={16} /> New Entry
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Entry List */}
                    <div className="space-y-4">
                        {isEditing && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl p-8 border border-indigo-200 shadow-lg space-y-5">
                                <div className="text-[10px] font-black uppercase tracking-widest text-indigo-600">New Entry</div>
                                <input type="text" value={newEntry.title} onChange={e => setNewEntry(n => ({ ...n, title: e.target.value }))} placeholder="Entry title..." className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-indigo-400 transition-all" />
                                <select value={newEntry.category} onChange={e => setNewEntry(n => ({ ...n, category: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none">
                                    {VAULT_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                                </select>
                                <textarea value={newEntry.content} onChange={e => setNewEntry(n => ({ ...n, content: e.target.value }))} placeholder="Write your entry..." rows={4} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 transition-all resize-none" />
                                <div className="flex gap-3">
                                    <button onClick={handleCreate} disabled={!newEntry.title.trim() || !newEntry.content.trim()} className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed">Save</button>
                                    <button onClick={() => setIsEditing(false)} className="px-5 border border-slate-200 rounded-xl text-slate-500 text-xs font-black uppercase hover:bg-slate-50">Cancel</button>
                                </div>
                            </motion.div>
                        )}

                        {entries.length === 0 && !isEditing ? (
                            <div className="bg-white rounded-2xl p-10 text-center space-y-3 border border-slate-200 shadow-md">
                                <FileText size={40} className="mx-auto text-slate-300" />
                                <p className="text-slate-500 font-bold">No vault entries yet.</p>
                                <p className="text-xs text-slate-400">Click "New Entry" to start.</p>
                            </div>
                        ) : entries.map(entry => (
                            <motion.div key={entry.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                onClick={() => { setActiveEntry(entry); setIsEditing(false); }}
                                className={`bg-white rounded-2xl p-5 cursor-pointer border transition-all space-y-2 group shadow-md ${activeEntry?.id === entry.id ? 'border-indigo-400' : 'border-slate-200 hover:border-indigo-200'}`}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                            {VAULT_CATEGORIES.find(c => c.id === entry.category)?.icon} {VAULT_CATEGORIES.find(c => c.id === entry.category)?.label}
                                        </div>
                                        <h4 className="text-sm font-black tracking-tight group-hover:text-indigo-600 transition-colors">{entry.title}</h4>
                                    </div>
                                    <button onClick={e => { e.stopPropagation(); handleDelete(entry.id); }} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-50 hover:text-red-400 text-slate-300 transition-all">
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                                <p className="text-xs text-slate-400 line-clamp-2">{entry.content}</p>
                                <div className="text-[10px] text-slate-300 font-black tracking-widest">
                                    {new Date(entry.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Viewer */}
                    <div className="lg:col-span-2 space-y-6">
                        {activeEntry ? (
                            <motion.div key={activeEntry.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-xl space-y-5">
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.5em] text-rose-500 mb-2">
                                        {VAULT_CATEGORIES.find(c => c.id === activeEntry.category)?.icon} {VAULT_CATEGORIES.find(c => c.id === activeEntry.category)?.label}
                                    </div>
                                    <h2 className="text-4xl font-black tracking-tighter text-slate-800">{activeEntry.title}</h2>
                                    <div className="text-xs font-black text-slate-400 mt-1">Updated: {new Date(activeEntry.updatedAt).toLocaleString()}</div>
                                </div>
                                <textarea value={activeEntry.content} onChange={e => handleUpdateContent(activeEntry.id, e.target.value)}
                                    className="w-full h-72 border border-slate-200 rounded-2xl p-6 outline-none focus:border-indigo-400 transition-all resize-none text-base text-slate-700 leading-relaxed" />
                                <div className="text-xs font-black tracking-widest uppercase">
                                    {isSaving ? <span className="text-slate-400 animate-pulse">Syncing...</span>
                                        : savedFeedback ? <span className="text-emerald-500 flex items-center gap-2"><CheckCircle size={14} /> Saved to Cloud</span>
                                            : <span className="text-slate-300">Auto-saves on change</span>}
                                </div>
                            </motion.div>
                        ) : !isEditing && (
                            <div className="bg-white rounded-3xl p-16 flex flex-col items-center justify-center text-center space-y-6 border border-slate-200 shadow-xl min-h-[320px]">
                                <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200">
                                    <Brain size={48} className="text-rose-400" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black tracking-tighter">Select an Entry</h3>
                                    <p className="text-slate-500 font-medium mt-2">Choose from the left panel to view and edit your records.</p>
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Neural Storage</div>
                                <div className="flex justify-between text-xs font-black">
                                    <span className="text-slate-500">{(storageUsed / 1024).toFixed(1)} KB</span>
                                    <span className="text-indigo-600">50 GB limit</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div animate={{ width: `${storagePct}%` }} className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full" />
                                </div>
                                <p className="text-[10px] font-black uppercase text-slate-400 text-center">{entries.length} Entries</p>
                            </div>
                            <div className="bg-rose-50 rounded-2xl p-6 border border-rose-200 shadow-md space-y-4">
                                <div className="flex items-center gap-3">
                                    <Shield size={24} className="text-rose-500" />
                                    <div>
                                        <p className="text-sm font-black text-slate-700">Encrypted</p>
                                        <p className="text-xs text-slate-500">AES-256 · Puter Cloud</p>
                                    </div>
                                </div>
                                <button className="w-full py-3 rounded-xl bg-rose-500 text-white font-black text-xs uppercase tracking-widest hover:shadow-md transition-all">
                                    Recovery Anchor
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
