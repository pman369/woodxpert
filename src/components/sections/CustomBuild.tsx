"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    Cpu,
    ShieldCheck,
    Zap,
    Layers,
    Box,
    Activity,
    Terminal as TerminalIcon,
    ChevronRight,
    RefreshCw,
    CheckCircle2
} from "lucide-react";
import { CustomBuildEngine, BuildLog, BuildMetrics, BuildStage, STAGE_CONFIG } from "@/lib/custom-build-engine";

export default function CustomBuild() {
    const [isBuilding, setIsBuilding] = useState(false);
    const [activeStage, setActiveStage] = useState<BuildStage>('IDLE');
    const [logs, setLogs] = useState<BuildLog[]>([]);
    const [metrics, setMetrics] = useState<BuildMetrics | null>(null);
    const [progress, setProgress] = useState(0);
    const terminalRef = useRef<HTMLDivElement>(null);

    const [mounted, setMounted] = useState(false);
    const [initialBuildId, setInitialBuildId] = useState("");

    useEffect(() => {
        setMounted(true);
        setInitialBuildId(Math.random().toString(36).substr(2, 6).toUpperCase());
    }, []);

    const runBuild = async () => {
        setIsBuilding(true);
        setLogs([]);
        setMetrics(null);
        setProgress(0);

        const engine = CustomBuildEngine.getInstance();
        const result = await engine.runBuild((log) => {
            setLogs(prev => [...prev, log]);
            setActiveStage(log.stage);
            setProgress(prev => prev + 20); // 5 stages = 100/5
        });

        setMetrics(result);
        setIsBuilding(false);
        setActiveStage('IDLE');
    };

    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [logs]);

    const stages: { type: BuildStage; icon: any; color: string }[] = [
        { type: 'PARSE', icon: Layers, color: 'text-blue-400' },
        { type: 'VALIDATE', icon: ShieldCheck, color: 'text-emerald-400' },
        { type: 'ASSEMBLE', icon: Cpu, color: 'text-purple-400' },
        { type: 'INTEGRATE', icon: Zap, color: 'text-amber-400' },
        { type: 'COMPILE', icon: Box, color: 'text-rose-400' },
    ];

    return (
        <section id="custom-build" className="py-32 bg-[#0A0A0A] text-white relative overflow-hidden border-y border-white/5">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Left: Content */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-cta/10 text-cta px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold border border-cta/20">
                                Precision Build Engine v2.0
                            </span>
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${isBuilding ? 'bg-emerald-500 animate-pulse' : 'bg-white/20'}`} />
                                <span className="text-[10px] text-white/40 uppercase tracking-widest">{isBuilding ? 'System Active' : 'System Ready'}</span>
                            </div>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-heading mb-8 leading-tight tracking-tight">
                            Autonomous <br />
                            <span className="text-cta">Build Architecture.</span>
                        </h2>

                        <p className="text-white/50 font-body mb-12 max-w-lg leading-relaxed text-lg">
                            We don't just build furniture; we compile environments. Our Custom Build Module
                            ensures deterministic results using an event-driven execution pipeline,
                            rigorous validation, and cognitive assembly patterns.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12">
                            <div>
                                <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2 font-heading">Avg. Latency</h4>
                                <p className="text-2xl font-heading text-white">242ms</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2 font-heading">Peak Throughput</h4>
                                <p className="text-2xl font-heading text-white">1.2k req/min</p>
                            </div>
                        </div>

                        <button
                            onClick={runBuild}
                            disabled={isBuilding}
                            className={`group relative flex items-center gap-3 bg-white text-black px-10 py-5 font-heading font-bold uppercase tracking-widest text-sm transition-all duration-500 hover:bg-cta hover:text-white disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden`}
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                {isBuilding ? 'Running Pipeline...' : 'Initiate Build Pipeline'}
                                {isBuilding ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                            </span>
                        </button>
                    </div>

                    {/* Right: Visualization */}
                    <div className="relative">
                        {/* Glow Effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cta/10 blur-[120px] rounded-full pointer-events-none" />

                        <div className="bg-[#111] rounded-xl border border-white/10 p-4 sm:p-8 relative z-10 shadow-2xl">
                            {/* Processor Stage Map */}
                            <div className="flex justify-between mb-12 relative overflow-x-auto sm:overflow-visible pb-4 sm:pb-0 px-2 sm:px-0">
                                {/* Connecting Line */}
                                <div className="absolute top-6 left-0 min-w-full sm:w-full h-px bg-white/10" />
                                <div
                                    className="absolute top-6 left-0 h-px bg-cta transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                />

                                {stages.map((s, i) => {
                                    const Icon = s.icon;
                                    const isActive = activeStage === s.type;
                                    const isCompleted = logs.some(l => l.stage === s.type);

                                    return (
                                        <div key={s.type} className="relative z-10 flex flex-col items-center min-w-[60px] sm:min-w-0">
                                            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-cta text-white scale-110 shadow-[0_0_20px_rgba(212,175,55,0.4)]' :
                                                isCompleted ? 'bg-cta/20 text-cta' : 'bg-white/5 text-white/20'
                                                }`}>
                                                <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                            </div>
                                            <span className={`text-[7px] sm:text-[8px] uppercase tracking-tighter mt-3 font-bold transition-colors ${isActive ? 'text-white' : 'text-white/20'
                                                }`}>
                                                {s.type}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Terminal Area */}
                            <div className="bg-black/40 rounded-lg p-6 font-mono text-[11px] h-64 overflow-hidden relative border border-white/5">
                                <div className="absolute top-4 left-6 flex gap-1.5 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                    <div className="w-2 h-2 rounded-full bg-white/10" />
                                </div>

                                <div
                                    ref={terminalRef}
                                    className="mt-6 h-full overflow-y-auto custom-scrollbar pr-4 pb-8 space-y-2"
                                >
                                    <p className="text-white/20"># Initializing Build Pipeline v2.0...</p>
                                    <p className="text-white/20"># System Architecture: Deterministic Build Engine</p>

                                    {logs.map((log) => (
                                        <div key={log.id} className="animate-in fade-in slide-in-from-left-2 duration-300">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-emerald-500">[OK]</span>
                                                <span className="text-white/60 truncate">{STAGE_CONFIG[log.stage as keyof typeof STAGE_CONFIG].title}</span>
                                                <span className="text-white/20 ml-auto">{log.latency}ms</span>
                                            </div>
                                            <p className="text-white/40 pl-8 leading-tight">{log.message}</p>
                                            {log.details && (
                                                <p className="text-cta/60 pl-8 italic mb-2 tracking-tight">{log.details}</p>
                                            )}
                                        </div>
                                    ))}

                                    {metrics && (
                                        <div className="pt-4 border-t border-white/5 animate-in fade-in duration-700">
                                            <div className="flex items-center gap-2 text-cta text-xs uppercase font-bold mb-3 tracking-widest">
                                                <CheckCircle2 className="w-4 h-4" />
                                                Pipeline Cycle Complete
                                            </div>
                                            <div className="grid grid-cols-2 gap-4 text-[10px]">
                                                <div className="text-white/40">Total Execution: <span className="text-white">{metrics.totalLatency}ms</span></div>
                                                <div className="text-white/40">Cache Status: <span className={metrics.cacheStatus === 'HIT' ? 'text-emerald-400' : 'text-rose-400'}>{metrics.cacheStatus}</span></div>
                                                <div className="text-white/40">Throughput: <span className="text-white">{metrics.throughput} ops/s</span></div>
                                                <div className="text-white/40">Validation: <span className="text-emerald-400 uppercase">{metrics.validationCount} Checks Passed</span></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Live Sensors */}
                            <div className="mt-8 flex justify-between px-2">
                                <div className="flex gap-6">
                                    <div className="flex items-center gap-2">
                                        <Activity className="w-3 h-3 text-emerald-400" />
                                        <span className="text-[10px] text-white/40 uppercase tracking-widest">CPU: 24.2%</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Box className="w-3 h-3 text-blue-400" />
                                        <span className="text-[10px] text-white/40 uppercase tracking-widest">MEM: 18.2MB</span>
                                    </div>
                                </div>
                                <span className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Build ID: {mounted ? initialBuildId : "LOADING..."}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
