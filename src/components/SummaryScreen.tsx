import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, CheckCircle2, Zap, Cpu, Target, 
  Activity, ShieldCheck, Download, BarChart3, Lock
} from 'lucide-react';

interface SummaryScreenProps {
  history: any[];
  userData: { name: string; role: string; level: string };
  onRestart: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ history, userData, onRestart }) => {
  const parseScore = (score: any) => {
    if (typeof score === 'number') return score;
    if (typeof score === 'string') {
      const match = score.match(/(\d+)/);
      return match ? parseInt(match[1]) : 0;
    }
    return 0;
  };

  const averageScore = history.length > 0 
    ? (history.reduce((acc, item) => acc + parseScore(item.score), 0) / history.length).toFixed(1)
    : "N/A";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  } as const;

  return (
    <div className="bg-[#08090a] cp-font-body text-[#f6f6fc] min-h-screen py-10 px-4 md:px-12 lg:px-32 flex flex-col items-center overflow-x-hidden relative selection:bg-primary-dim selection:text-on-primary-fixed">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 grid-pattern opacity-[0.03] pointer-events-none"></div>
      <div className="fixed top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10"></div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-6xl relative z-10 flex flex-col items-center"
      >
        {/* Header Unit */}
        <header className="w-full mb-16 flex flex-col items-center text-center">
           <motion.div variants={itemVariants} className="flex items-center gap-3 px-5 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-10">
              <ShieldCheck size={14} className="text-secondary" />
              <span className="cp-font-label text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Audit Protocol: Verified</span>
           </motion.div>
           
           <motion.h1 variants={itemVariants} className="cp-font-headline text-[3rem] md:text-[5rem] font-black tracking-tight leading-none mb-6">
              Neural <span className="text-primary">Performance Audit</span>
           </motion.h1>
           <motion.p variants={itemVariants} className="text-white/30 text-sm md:text-base max-w-2xl font-medium tracking-tight mb-16">
              Historical analysis of semantic depth, technical accuracy, and candidate logic clusters during the CyberPulse evaluation cycle.
           </motion.p>

           {/* Telemetry Nexus: Absolute Stability via Grid */}
           <motion.div variants={itemVariants} className="w-full p-2 rounded-[40px] bg-white/[0.03] border border-white/5 backdrop-blur-3xl shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: 'Role Context', value: userData.role || 'System Architect', color: 'text-secondary', icon: Target },
                { label: 'Aptitude Index', value: `${averageScore}/10`, color: 'text-primary', icon: BarChart3 },
                { label: 'Neural Depth', value: userData.level.toUpperCase(), color: 'text-tertiary', icon: Cpu }
              ].map((metric, i) => (
                <div key={i} className="bg-black/40 rounded-[34px] border border-white/5 p-8 flex flex-col items-start gap-4 transition-all hover:bg-white/[0.02] group overflow-hidden">
                   <div className="flex items-center gap-3">
                      <metric.icon size={16} className={`${metric.color} opacity-40 group-hover:opacity-100 transition-opacity`} />
                      <span className="text-white/30 cp-font-label text-[10px] font-black uppercase tracking-[0.3em]">{metric.label}</span>
                   </div>
                   <span className={`text-2xl md:text-3xl cp-font-headline font-black tracking-tight ${metric.color} truncate w-full text-left`}>
                      {metric.value}
                   </span>
                </div>
              ))}
           </motion.div>
        </header>

        {/* Audit Nodes Timeline */}
        <main className="w-full mb-32 space-y-12">
           <motion.div variants={itemVariants} className="flex items-center gap-8 px-4 mb-4">
              <span className="cp-font-label text-[10px] font-black uppercase tracking-[0.5em] text-white/20">Segmented Audit Logs</span>
              <div className="flex-1 h-px bg-white/5"></div>
           </motion.div>

           <div className="space-y-12">
              {history.map((item, i) => (
                <motion.div 
                   key={i}
                   variants={itemVariants}
                   className="w-full rounded-[48px] bg-white/[0.01] border border-white/5 p-1 flex flex-col relative group overflow-hidden"
                >
                   {/* Node Background Shimmer */}
                   <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10"></div>
                   
                   <div className="p-8 md:p-14 flex flex-col gap-12">
                      {/* Segment Header */}
                      <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                         <div className="flex-1 space-y-8">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 rounded-[18px] bg-white/5 border border-white/10 flex items-center justify-center cp-font-headline font-black text-secondary">
                                  {String(i + 1).padStart(2, '0')}
                               </div>
                               <div>
                                  <span className="text-white/20 cp-font-label text-[9px] font-bold uppercase tracking-[0.3em] block">Segment Identifier</span>
                                  <span className="text-white/60 text-[10px] font-black uppercase tracking-wider">Node: 0x{Math.random().toString(16).slice(2, 6).toUpperCase()}</span>
                               </div>
                            </div>
                            <h3 className="text-2xl md:text-4xl cp-font-headline font-bold text-white tracking-tight leading-tight max-w-4xl">
                               "{item.question}"
                            </h3>
                         </div>

                         {/* Score Badge */}
                         <div className="flex flex-col items-center gap-2 p-6 rounded-[32px] bg-white/5 border border-white/10 min-w-[120px]">
                            <span className="text-white/30 cp-font-label text-[9px] font-black uppercase tracking-widest">Efficiency</span>
                            <span className="text-4xl cp-font-headline font-black text-primary">{item.score}</span>
                            <div className="w-12 h-1 bg-primary/20 rounded-full overflow-hidden">
                               <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.score * 10}%` }} className="h-full bg-primary" />
                            </div>
                         </div>
                      </div>

                      {/* Analysis Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="p-8 rounded-[32px] bg-black/40 border border-white/5 space-y-4 group/box hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 text-primary">
                               <CheckCircle2 size={16} />
                               <span className="cp-font-label text-[10px] font-black uppercase tracking-[0.3em]">Oracle Evaluation</span>
                            </div>
                            <p className="text-base text-white/60 font-medium italic leading-relaxed">
                               "{item.feedback}"
                            </p>
                         </div>
                         <div className="p-8 rounded-[32px] bg-black/40 border border-white/5 space-y-4 group/box hover:border-secondary/20 transition-colors">
                            <div className="flex items-center gap-3 text-secondary">
                               <Zap size={16} />
                               <span className="cp-font-label text-[10px] font-black uppercase tracking-[0.3em]">Technical Details</span>
                            </div>
                            <p className="text-sm text-white/40 leading-relaxed font-medium">
                               {item.technicalDetails || "No further technical divergence detected. Response remains within expected accuracy thresholds."}
                            </p>
                         </div>
                      </div>

                      {/* Golden Answer Fragment */}
                      <div className="pt-8 border-t border-white/5 flex flex-col gap-6">
                         <div className="flex items-center gap-4">
                             <div className="w-px h-6 bg-tertiary"></div>
                             <span className="text-tertiary cp-font-label text-[10px] font-black uppercase tracking-[0.4em]">Synthetic Benchmark Response</span>
                         </div>
                         <div className="p-8 rounded-[32px] bg-tertiary/5 border border-tertiary/10 text-sm md:text-base text-white/40 leading-relaxed font-medium pb-10 relative overflow-hidden">
                            "{item.idealAnswer}"
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tertiary/20 to-transparent"></div>
                         </div>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </main>

        {/* Global Action Terminal */}
        <motion.div variants={itemVariants} className="w-full p-12 md:p-24 rounded-[80px] bg-white/[0.03] border border-white/5 backdrop-blur-3xl flex flex-col items-center justify-center gap-14 text-center relative overflow-hidden">
           <div className="absolute inset-0 grid-pattern opacity-[0.05] -z-10"></div>
           <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl cp-font-headline font-black text-white tracking-tight italic">Cycle Complete.</h2>
              <p className="text-white/40 text-sm md:text-base font-medium max-w-lg mx-auto">Neural indices have been archived. Ready to initiate the next simulation iteration.</p>
           </div>
           
           <div className="flex flex-col md:flex-row items-center gap-8 justify-center">
              <button 
                onClick={onRestart}
                className="px-12 py-5 rounded-3xl bg-primary text-on-primary-fixed cp-font-headline font-black text-xl tracking-tight shadow-[0_20px_60px_rgba(0,253,135,0.3)] hover:scale-[1.05] active:scale-95 transition-all flex items-center gap-4 group"
              >
                Re-Initialize Link <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="px-10 py-5 rounded-3xl bg-white/10 border border-white/10 text-white cp-font-label font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all flex items-center gap-3">
                <Download size={16} /> Export Dossier
              </button>
           </div>
        </motion.div>

        {/* Terminal Footer */}
        <footer className="w-full mt-32 pb-20 border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-10 opacity-30">
           <div className="flex flex-wrap justify-center gap-10">
              <div className="flex items-center gap-3">
                 <Lock size={12} className="text-primary" />
                 <span className="cp-font-label text-[10px] font-black uppercase tracking-widest">Protocol: Encrypted</span>
              </div>
              <div className="flex items-center gap-3">
                 <Activity size={12} className="text-secondary" />
                 <span className="cp-font-label text-[10px] font-black uppercase tracking-widest">Network: Nominal</span>
              </div>
           </div>
           <span className="cp-font-headline text-xs font-bold text-white/50 tracking-[0.2em] font-black mb-10 md:mb-0">
             © 2026 CYBERPULSE INTELLIGENCE SYSTEMS | [CORE_V2.9]
           </span>
        </footer>
      </motion.div>

      {/* Finishing Radiant Highlights (Atmospheric) */}
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[180px] rounded-full -z-20 pointer-events-none"></div>
    </div>
  );
};

export default SummaryScreen;
