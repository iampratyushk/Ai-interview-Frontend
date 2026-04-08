import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Award, History, ArrowRight, 
  CheckCircle2, AlertCircle, TrendingUp, Target, 
  Cpu, Zap, ChevronRight
} from 'lucide-react';

interface SummaryScreenProps {
  history: any[];
  userData: { name: string; role: string; level: string };
  onRestart: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ history, userData, onRestart }) => {
  const averageScore = history.length > 0 
    ? (history.reduce((acc, item) => acc + (item.score || 0), 0) / history.length).toFixed(1)
    : "N/A";

  return (
    <div className="bg-[#0c0e12] cp-font-body text-[#f6f6fc] min-h-screen py-24 px-[80px] relative flex flex-col items-center overflow-x-hidden selection:bg-[#00fd87] selection:text-[#004621]">
      {/* Background Layering */}
      <div className="fixed inset-0 grid-pattern opacity-[0.05] pointer-events-none"></div>
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#00e3fd]/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#00fd87]/5 blur-[150px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-5xl"
      >
        {/* Editorial Header Section */}
        <header className="mb-24 flex flex-col items-center text-center">
          <div className="px-6 py-2 rounded-xl bg-[#ff716c]/10 border border-[#ff716c]/20 mb-8">
             <span className="cp-font-label text-[10px] font-black tracking-[0.4em] text-[#ff716c] uppercase">Protocol: Terminated</span>
          </div>
          
          <h1 className="cp-font-headline text-[4.5rem] md:text-[5.5rem] font-bold tracking-tighter text-[#f6f6fc] leading-[0.9] mb-12 max-w-3xl">
             Neural Link <span className="text-[#aaabb0]">Summary</span>
          </h1>

          {/* Core Metrics Grid */}
          <div className="flex flex-wrap justify-center gap-8 w-full">
            <div className="flex-1 min-w-[280px] p-8 rounded-[32px] bg-[#111318] border border-white/5 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00fd87]/40 to-transparent"></div>
               <span className="text-[#aaabb0] cp-font-label text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Aptitude Score</span>
               <div className="flex items-end gap-2">
                 <span className="text-6xl cp-font-headline font-bold text-[#00fd87] leading-none">{averageScore}</span>
                 <span className="text-lg text-[#aaabb0] font-medium mb-1">/ 10</span>
               </div>
               <TrendingUp size={24} className="absolute bottom-8 right-8 text-[#00fd87]/20 group-hover:text-[#00fd87]/40 transition-colors" />
            </div>

            <div className="flex-1 min-w-[280px] p-8 rounded-[32px] bg-[#111318] border border-white/5 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00e3fd]/40 to-transparent"></div>
               <span className="text-[#aaabb0] cp-font-label text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Neural Path</span>
               <div className="flex flex-col">
                 <span className="text-3xl cp-font-headline font-bold text-[#f6f6fc] leading-tight">{userData.role || "System Architect"}</span>
                 <span className="text-[#00e3fd] text-xs font-bold uppercase tracking-widest mt-1">Specialized Analysis</span>
               </div>
               <Target size={24} className="absolute bottom-8 right-8 text-[#00e3fd]/20 group-hover:text-[#00e3fd]/40 transition-colors" />
            </div>

            <div className="flex-1 min-w-[280px] p-8 rounded-[32px] bg-[#111318] border border-white/5 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ac89ff]/40 to-transparent"></div>
               <span className="text-[#aaabb0] cp-font-label text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Neural Intensity</span>
               <span className="text-4xl cp-font-headline font-bold text-[#ac89ff] truncate max-w-full block">{userData.level.toUpperCase()}</span>
               <Cpu size={24} className="absolute bottom-8 right-8 text-[#ac89ff]/20 group-hover:text-[#ac89ff]/40 transition-colors" />
            </div>
          </div>
        </header>

        {/* Detailed Assessment Nodes */}
        <div className="space-y-12 mb-24">
          <div className="flex items-center gap-4 px-2 mb-8">
             <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#46484d]"></div>
             <span className="text-[#aaabb0] cp-font-label text-[11px] font-black uppercase tracking-[0.4em]">Protocol Node Logs</span>
             <div className="flex-1 h-px bg-gradient-to-r from-[#46484d] to-transparent"></div>
          </div>

          {history.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-[#171a1f]/40 backdrop-blur-3xl rounded-[40px] border border-white/5 relative group transition-all duration-500 hover:bg-[#171a1f]/60"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-8 h-8 rounded-lg bg-[#23262c] flex items-center justify-center text-[11px] font-black text-[#00e3fd]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#aaabb0] cp-font-label text-[10px] font-bold uppercase tracking-[0.3em]">Query Sequence</span>
                  </div>
                  <h3 className="text-3xl cp-font-headline font-bold text-[#f6f6fc] leading-tight tracking-tight mb-8">
                    {item.question}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-[#0c0e12]/60 border border-white/5">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle2 size={16} className="text-[#00fd87]" />
                        <span className="text-[10px] cp-font-label font-bold text-[#aaabb0] uppercase tracking-widest">Oracle Feedback</span>
                      </div>
                      <p className="text-sm text-[#f6f6fc]/80 italic leading-relaxed">
                        "{item.feedback}"
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#0c0e12]/60 border border-white/5">
                      <div className="flex items-center gap-2 mb-4">
                        <Zap size={16} className="text-[#00e3fd]" />
                        <span className="text-[10px] cp-font-label font-bold text-[#aaabb0] uppercase tracking-widest">Technical Precision</span>
                      </div>
                      <p className="text-sm text-[#f6f6fc]/80 leading-relaxed">
                        {item.technicalDetails || "Analysis indicates high-fidelity response pattern with optimal keyword density."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:w-32 flex flex-col items-center">
                   <div className="w-24 h-24 rounded-full bg-[#111318] border-2 border-[#00fd87]/20 flex items-center justify-center shadow-[0_0_40px_rgba(0,253,135,0.1)] relative">
                      <div className="flex flex-col items-center">
                         <span className="text-3xl cp-font-headline font-bold text-[#00fd87]">{item.score}</span>
                         <span className="text-[9px] text-[#aaabb0] font-black uppercase">Ref-Rating</span>
                      </div>
                      {/* Radial Progress Mock */}
                      <svg className="absolute inset-[-4px] w-[104px] h-[104px] -rotate-90">
                         <circle 
                            cx="52" cy="52" r="48" 
                            fill="transparent" 
                            stroke="currentColor" 
                            strokeWidth="4"
                            strokeDasharray={`${(item.score / 10) * 301.59} 301.59`}
                            className="text-[#00fd87] opacity-40"
                         />
                      </svg>
                   </div>
                </div>
              </div>

              {/* Target Response Fragment */}
              <div className="mt-10 pt-8 border-t border-white/5">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] cp-font-label font-bold text-[#ac89ff] uppercase tracking-widest">Gold-Standard Benchmark</span>
                    <ChevronRight size={14} className="text-[#ac89ff]" />
                 </div>
                 <div className="p-5 rounded-2xl bg-[#0c0e12]/80 border border-[#ac89ff]/10 text-xs text-[#aaabb0] leading-relaxed cp-font-body">
                    {item.idealAnswer}
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Action Footer */}
        <div className="flex flex-col items-center gap-8 py-12">
          <div className="text-center space-y-2">
             <p className="text-[#aaabb0] text-sm font-medium">Ready for another simulation cycle?</p>
             <p className="text-[#46484d] text-[11px] uppercase tracking-widest">All telemetry data will be cached for historical comparison.</p>
          </div>
          
          <button 
            onClick={onRestart}
            className="group relative px-16 py-6 rounded-2xl bg-[#00fd87] text-[#004621] cp-font-headline font-black text-xl tracking-tight transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] shadow-[0_20px_50px_rgba(0,253,135,0.3)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20"></div>
            <span className="relative z-10 flex items-center gap-4">
               Re-Initialize Link <ArrowRight className="group-hover:translate-x-2 transition-transform duration-500" />
            </span>
          </button>
        </div>

        <footer className="mt-32 pt-12 border-t border-white/5 flex justify-between items-center opacity-40 grayscale">
          <div className="flex items-center gap-6">
             <span className="text-[10px] cp-font-label font-bold uppercase tracking-[0.2em] text-[#aaabb0]">Neural Ver: 8.4.1-PRIME</span>
             <div className="w-1.5 h-1.5 rounded-full bg-[#00fd87]"></div>
             <span className="text-[10px] cp-font-label font-bold uppercase tracking-[0.2em] text-[#aaabb0]">Server Status: Nominal</span>
          </div>
          <span className="text-[10px] cp-font-headline font-bold text-[#f6f6fc]">CyberPulse AI System © 2026</span>
        </footer>
      </motion.div>
    </div>
  );
};

export default SummaryScreen;
