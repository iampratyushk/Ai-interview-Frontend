import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SILENCE_CONFIG } from '../App';
import { 
  Mic, MicOff, Video, VideoOff, Settings, LayoutDashboard, 
  Send, Activity, Info, Clock, Zap, User, ChevronRight,
  Terminal, Monitor, Cpu
} from 'lucide-react';

interface InterviewScreenProps {
  state: 'idle' | 'listening' | 'processing' | 'speaking';
  currentQuestion: string;
  transcript: string;
  interimTranscript: string;
  isAiSpeaking: boolean;
  isSubmitting: boolean;
  silenceProgress: number;
  timer: string;
  onEnd: () => void;
  onSubmit: () => void;
  activeSpeech: { text: string; duration: number } | null;
  setTranscript: (text: string | ((prev: string) => string)) => void;
  questionDuration: string;
}

const WordTypewriter = ({ text, duration }: { text: string, duration: number }) => {
  const words = text.split(" ");
  const totalDuration = duration > 0 ? duration * 0.95 : 1;
  const wordDelay = totalDuration / Math.max(words.length, 1);

  return (
    <div className="text-center leading-[1.3] cp-font-headline max-w-4xl mx-auto">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block">
          <motion.span
            initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.6,
              delay: i * wordDelay,
              ease: [0.215, 0.61, 0.355, 1]
            }}
            className="inline-block text-4xl md:text-5xl font-medium tracking-tight"
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </div>
  );
};

const InterviewScreen: React.FC<InterviewScreenProps> = ({
  state,
  currentQuestion,
  transcript,
  interimTranscript,
  isAiSpeaking,
  isSubmitting,
  silenceProgress,
  timer,
  onEnd,
  onSubmit,
  activeSpeech,
  setTranscript,
  questionDuration,
}) => {
  return (
    <div className="bg-[#0c0e12] cp-font-body text-[#f6f6fc] min-h-screen flex flex-col overflow-hidden selection:bg-[#00fd87] selection:text-[#004621]">
      {/* Background Texture & Radiant Glows */}
      <div className="fixed inset-0 grid-pattern opacity-[0.05] pointer-events-none"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00fd87]/5 blur-[200px] rounded-full pointer-events-none"></div>
      
      {/* Simplified Header */}
      <header className="relative z-[100] flex justify-between items-center px-[80px] h-[100px]">
        <div className="flex items-center gap-[40px]">
          <div className="flex flex-col">
            <span className="text-[#aaabb0] cp-font-label text-[10px] font-extrabold uppercase tracking-[0.2em] mb-1">Session Type</span>
            <span className="text-[#00fd87] cp-font-headline font-bold text-sm">Behavioral Mock Interview</span>
          </div>
          
          <div className="flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-[#00fd87]/10 border border-[#00fd87]/20">
             <Clock size={16} className="text-[#00fd87]" />
             <span className="cp-font-headline font-bold text-lg tabular-nums tracking-wider text-[#f6f6fc]">{timer}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
           <div className="w-10 h-10 rounded-full bg-[#1d2025] border border-[#46484d]/30 flex items-center justify-center overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" 
                 alt="User" 
                 className="w-full h-full object-cover opacity-80"
               />
           </div>
           <button 
             onClick={onEnd}
             className="px-[32px] py-[14px] rounded-xl bg-[#ff716c]/10 border border-[#ff716c]/20 text-[#ff716c] cp-font-label font-black text-xs uppercase tracking-widest hover:bg-[#ff716c] hover:text-white transition-all duration-300"
           >
             End Simulation
           </button>
        </div>
      </header>

      <main className="flex-1 relative z-10 flex px-[80px] pb-[40px] gap-[80px]">
        {/* Left Content Area: AI Presence & Stream */}
        <div className="flex-1 flex flex-col items-center justify-center relative">
          
          {/* AI Presence Badge (Floating Above Orb) */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 flex flex-col items-center"
          >
            <div className="px-6 py-2 rounded-xl glass-panel border-[#00e3fd]/20 flex items-center gap-3 mb-4">
               <span className={`w-2 h-2 rounded-full animate-pulse transition-colors duration-500 ${
                 state === 'speaking' ? 'bg-[#00fd87]' : 
                 state === 'listening' ? 'bg-[#00e3fd]' : 'bg-[#ac89ff]'
               }`}></span>
               <span className="text-[#00e3fd] cp-font-label text-[11px] font-black uppercase tracking-[0.3em]">AI Presence</span>
            </div>
            <p className="text-[#aaabb0] text-xs cp-font-body font-medium max-w-[280px] text-center leading-relaxed">
              {state === 'speaking' ? 'Generating complex narrative structures and behavioral analysis...' : 
               state === 'listening' ? 'Analyzing sentiment, vocal cadence, and technical depth...' : 
               'Optimizing response weighting and evaluating candidate performance...'}
            </p>
          </motion.div>

          {/* Signature AI Pulse (Morphic Orb) */}
          <div className="relative group mb-16">
            <motion.div 
              animate={{ 
                scale: state === 'speaking' ? [1, 1.15, 1] : 1,
                opacity: state === 'speaking' ? 0.3 : 0.1
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -inset-32 bg-[#00e3fd]/20 blur-[150px] rounded-full pointer-events-none"
            />
            
            <div className={`relative w-[380px] h-[380px] rounded-full flex items-center justify-center transition-all duration-1000 ${
              state === 'speaking' ? 'shadow-[0_0_120px_rgba(0,253,135,0.1)]' :
              state === 'listening' ? 'shadow-[0_0_120px_rgba(0,227,253,0.1)]' : 'shadow-none'
            }`}>
              {/* Spinning Rings */}
              <div className="absolute inset-0 rounded-full border border-[#46484d]/10 opacity-20 animate-spin-slow"></div>
              <div className="absolute inset-[30px] rounded-full border-t border-[#00fd87]/20 opacity-30 animate-spin-slow" style={{ animationDuration: '8s' }}></div>
              <div className="absolute inset-[60px] rounded-full border-b border-[#00e3fd]/20 opacity-30 animate-reverse-spin" style={{ animationDuration: '10s' }}></div>
              
              {/* Central Core */}
              <div className="w-[280px] h-[280px] rounded-full bg-[#111318]/60 backdrop-blur-3xl border border-white/5 flex items-center justify-center overflow-hidden relative">
                {/* Internal Pulsing Bars (The Signal Core) */}
                <div className="flex items-center gap-2.5 h-20 relative z-20">
                  {[1,2,3,4,5,6,7].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ 
                        height: state === 'speaking' ? [20, 60, 30, 80] : [20, 10, 20] 
                      }}
                      transition={{ 
                        duration: 0.8, 
                        repeat: Infinity, 
                        delay: i * 0.12,
                        ease: "easeInOut"
                      }}
                      className={`w-2.5 rounded-full ${
                        state === 'speaking' ? 'bg-[#00fd87]' : 
                        state === 'listening' ? 'bg-[#00e3fd]' : 'bg-[#46484d]'
                      }`}
                    ></motion.div>
                  ))}
                </div>
                
                {/* Atmospheric Core Gradient */}
                <motion.div 
                   animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                   transition={{ duration: 5, repeat: Infinity }}
                   className={`absolute inset-0 transition-colors duration-1000 ${
                    state === 'speaking' ? 'bg-[#00fd87]' : 
                    state === 'listening' ? 'bg-[#00e3fd]' : 'bg-[#ac89ff]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Neural Interaction Stream */}
          <div className="w-full max-w-4xl space-y-12 relative z-20">
             
             {/* 1. Inquiry Layer (Permanent) */}
             <AnimatePresence>
               {!activeSpeech && currentQuestion && (
                 <motion.div
                   initial={{ opacity: 0, scale: 0.98 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="p-10 rounded-[32px] bg-[#111318]/50 border border-white/[0.03] backdrop-blur-xl text-center relative"
                 >
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 bg-[#0c0e12] border border-[#00fd87]/30 rounded-full px-5 py-1.5 shadow-[0_0_20px_rgba(0,253,135,0.1)]">
                      <span className="text-[#00fd87] cp-font-label text-[10px] font-black uppercase tracking-[0.4em]">Oracle Probe</span>
                      <div className="w-px h-3 bg-white/10"></div>
                      <div className="flex items-center gap-2">
                         <Clock size={11} className="text-[#aaabb0]" />
                         <span className="text-[#f6f6fc] cp-font-headline text-[11px] font-bold tabular-nums">{questionDuration}</span>
                      </div>
                   </div>
                   <p className="text-2xl md:text-3xl font-medium tracking-tight text-[#f6f6fc]/90 cp-font-headline leading-tight italic">
                     "{currentQuestion}"
                   </p>
                 </motion.div>
               )}
             </AnimatePresence>

             {/* 2. Response Layer (Dynamic Voice Stream) */}
             <div className="flex flex-col items-center gap-10">
                <AnimatePresence mode="popLayout">
                  {activeSpeech ? (
                    <div key="ai-speech" className="min-h-[140px] flex items-center justify-center">
                       <WordTypewriter text={activeSpeech.text} duration={activeSpeech.duration} />
                    </div>
                  ) : (
                    <motion.div 
                      key="candidate-response"
                      initial={{ opacity: 0, scale: 0.98 }} 
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full flex flex-col items-center gap-12"
                    >
                       {/* Connection Status Badge */}
                       <div className="flex items-center gap-3 px-5 py-2 rounded-full bg-white/[0.03] border border-white/[0.05]">
                          <div className={`w-2 h-2 rounded-full ${transcript || interimTranscript ? 'bg-[#00fd87] animate-pulse' : 'bg-[#46484d]'}`}></div>
                          <span className={`${transcript || interimTranscript ? 'text-[#00fd87]' : 'text-[#46484d]'} cp-font-label text-[10px] font-black uppercase tracking-[0.3em]`}>
                             {transcript || interimTranscript ? 'Neural Stream Verified' : 'Waiting for Vocal Signal'}
                          </span>
                       </div>

                       {/* The Main Transcript Display (Stylized as Question) */}
                       <div className="w-full text-center min-h-[120px] flex flex-col items-center justify-center px-12">
                          {transcript || interimTranscript ? (
                             <div className="space-y-8 flex flex-col items-center">
                                <p className="text-3xl md:text-4xl font-medium tracking-tight text-[#f6f6fc] cp-font-headline leading-tight italic">
                                   "{transcript}
                                   <span className="text-[#00e3fd] opacity-60"> {interimTranscript}</span>"
                                </p>
                                
                                {/* High-Visibility Selection & Auto-Submit UI */}
                                <div className="flex flex-col items-center gap-10">
                                   {/* Digital Countdown Timer */}
                                   <div className="flex flex-col items-center gap-2">
                                      <div className="flex items-center gap-3">
                                         <span className="text-[10px] cp-font-label font-black text-[#46484d] uppercase tracking-[0.4em]">Auto-Transmission in</span>
                                         <span className="text-[#00fd87] cp-font-headline text-lg font-bold tabular-nums">
                                            {(Math.max((SILENCE_CONFIG.THRESHOLD - (silenceProgress * SILENCE_CONFIG.THRESHOLD / 100)) / 1000, 0)).toFixed(1)}s
                                         </span>
                                      </div>
                                      <div className="w-64 h-1.5 bg-[#1d2025] rounded-full overflow-hidden p-[2px] border border-white/[0.03]">
                                         <motion.div 
                                           className="h-full bg-gradient-to-r from-[#00fd87] to-[#00e3fd] rounded-full"
                                           initial={{ width: 0 }}
                                           animate={{ width: `${silenceProgress}%` }}
                                           transition={{ type: "spring", bounce: 0, duration: 0.1 }}
                                         />
                                      </div>
                                   </div>

                                   {/* Manual Transmit Override */}
                                   <button 
                                     onClick={onSubmit}
                                     className="px-12 py-4 rounded-2xl bg-[#00fd87] text-[#004621] cp-font-label font-black text-xs uppercase tracking-widest shadow-[0_20px_50px_rgba(0,253,135,0.2)] hover:scale-[1.05] active:scale-95 transition-all flex items-center gap-3 group"
                                   >
                                     <Zap size={16} className="fill-current" />
                                     Neural Transmit
                                     <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                   </button>
                                </div>
                             </div>
                          ) : (
                             <div className="flex flex-col items-center gap-4 opacity-20">
                                <p className="text-3xl cp-font-headline font-medium text-[#46484d] italic">
                                   Awaiting vocal connection...
                                </p>
                             </div>
                          )}
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
          </div>
        </div>

        {/* Right Sidebar: Subject Intelligence */}
        <aside className="w-[380px] pt-[40px] flex flex-col gap-8">
           {/* Section 1: Live Feed */}
           <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                 <span className="text-[#aaabb0] cp-font-label text-[10px] font-black uppercase tracking-[0.2em]">Subject Telemetry</span>
                 <Activity size={14} className="text-[#ff716c]" />
              </div>
              
              <div className="relative aspect-video rounded-3xl bg-[#111318] border border-[#46484d]/30 overflow-hidden shadow-2xl">
                 <div className="absolute top-4 left-4 z-20 flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-[#ff716c] animate-pulse"></span>
                    <span className="text-[10px] cp-font-label font-bold text-white uppercase tracking-wider">Live Feed</span>
                 </div>
                 
                 {/* Internal Video Mock */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                       src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=300&fit=crop" 
                       alt="Candidate" 
                       className="w-full h-full object-cover opacity-60 filter grayscale-[0.3]"
                    />
                 </div>
                 
                 <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00fd87]/30">
                    <motion.div 
                       animate={{ x: ['-100%', '100%'] }}
                       transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                       className="h-full w-20 bg-[#00fd87] blur-[4px]"
                    />
                 </div>
              </div>
           </div>

           {/* Section 2: Performance Vitals */}
           <div className="p-8 rounded-[32px] bg-[#111318]/80 border border-[#46484d]/20 space-y-8 backdrop-blur-xl">
              <h3 className="text-[#f6f6fc] cp-font-headline font-bold text-sm tracking-tight flex items-center gap-3">
                 Performance Vitals <Activity size={16} className="text-[#00fd87]" />
              </h3>

              <div className="space-y-8">
                 {/* Meter 1: Speaking Pace */}
                 <div className="space-y-4">
                    <div className="flex justify-between items-end">
                       <span className="text-[#aaabb0] cp-font-label text-[11px] font-bold uppercase tracking-widest">Speaking Pace</span>
                       <span className="text-[#00fd87] cp-font-headline font-bold text-sm">Optimal</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1d2025] rounded-full overflow-hidden relative">
                       <motion.div 
                          animate={{ width: '75%' }}
                          className="h-full bg-[#00fd87] absolute left-0 top-0 shadow-[0_0_15px_rgba(0,253,135,0.4)]"
                       />
                    </div>
                 </div>

                 {/* Meter 2: Keyword Density */}
                 <div className="space-y-4">
                    <div className="flex justify-between items-end">
                       <span className="text-[#aaabb0] cp-font-label text-[11px] font-bold uppercase tracking-widest">Keyword Density</span>
                       <span className="text-[#00e3fd] cp-font-headline font-bold text-sm">High</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1d2025] rounded-full overflow-hidden relative">
                       <motion.div 
                          animate={{ width: '92%' }}
                          className="h-full bg-[#00e3fd] absolute left-0 top-0 shadow-[0_0_15px_rgba(0,227,253,0.4)]"
                       />
                    </div>
                 </div>
              </div>
           </div>

           {/* System Information */}
           <div className="mt-auto p-6 rounded-2xl bg-[#00e3fd]/5 border border-[#00e3fd]/10 flex gap-4">
              <Info size={18} className="text-[#00e3fd] shrink-0" />
              <p className="text-[11px] text-[#aaabb0] leading-relaxed cp-font-body font-medium">
                 The Synthetic Oracle is currently analyzing your technical decision patterns and leadership markers. Maintain clear articulation.
              </p>
           </div>
        </aside>
      </main>

      {/* Floating Control Dock */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100]">
         <div className="px-10 py-5 rounded-[28px] bg-[#111318]/90 backdrop-blur-2xl border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex items-center gap-4">
            <button className="w-[60px] h-[60px] rounded-2xl glass-panel flex items-center justify-center hover:bg-white/5 transition-all text-[#aaabb0] hover:text-[#f6f6fc]">
               <Mic size={24} />
            </button>
            <button className="w-[60px] h-[60px] rounded-2xl glass-panel flex items-center justify-center hover:bg-white/5 transition-all text-[#aaabb0] hover:text-[#f6f6fc]">
               <Video size={24} />
            </button>
            
            <div className="w-px h-10 bg-white/5 mx-2"></div>
            
            <button className="px-8 py-3 rounded-2xl bg-[#00e3fd]/10 border border-[#00e3fd]/30 text-[#00e3fd] flex items-center gap-3 cp-font-label font-black text-xs uppercase tracking-widest group overflow-hidden relative">
               <div className="absolute inset-0 bg-[#00e3fd]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
               <Terminal size={18} className="relative z-10" />
               <span className="relative z-10">IDE Mode</span>
            </button>
            
            <button className="w-[60px] h-[60px] rounded-2xl glass-panel flex items-center justify-center hover:bg-white/5 transition-all text-[#aaabb0] hover:text-[#f6f6fc]">
               <Settings size={24} />
            </button>
         </div>
      </div>

      {/* Secondary Background Layer for depth */}
      <div className="fixed bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black to-transparent opacity-60 pointer-events-none -z-10"></div>
    </div>
  );
};

export default InterviewScreen;
