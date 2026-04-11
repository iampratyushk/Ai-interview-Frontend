import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SILENCE_CONFIG } from '../App';
import {
  Mic, MicOff, Video, VideoOff, Settings, LayoutDashboard,
  Send, Activity, Info, Clock, Zap, User, ChevronRight,
  Terminal, Monitor, Cpu, Volume2, Loader2, Sparkles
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
    <div className="typewriter-wrapper cp-font-headline">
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
            className="typewriter-word inline-block"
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
  const themes = {
    speaking: {
      color: "#00fd87",
      label: "AI Output Active",
      desc: "Synthetic Oracle is delivering high-fidelity feedback and technical prompts...",
      glout: "rgba(0, 253, 135, 0.2)",
      icon: <Cpu size={48} />
    },
    listening: {
      color: "#00e3fd",
      label: "User Input Streaming",
      desc: "Analyzing real-time vocal cadence, technical depth, and sentiment...",
      glout: "rgba(0, 227, 253, 0.2)",
      icon: <User size={48} />
    },
    processing: {
      color: "#ffb800",
      label: "Neural Processing",
      desc: "Optimizing response weighting and evaluating candidate performance profile...",
      glout: "rgba(255, 184, 0, 0.2)",
      icon: <Sparkles size={48} />
    },
    idle: {
      color: "#ac89ff",
      label: "System Standby",
      desc: "System ready. Awaiting session initialization or input signal...",
      glout: "rgba(172, 137, 255, 0.1)",
      icon: <Activity size={48} />
    }
  };

  const currentTheme = themes[state] || themes.idle;

  return (
    <div className="interview-wrapper cp-font-body">
      {/* Background Texture & Radiant Glows */}
      <div className="interview-bg-decor grid-pattern"></div>

      {/* Main Dynamic Glow */}
      <motion.div
        animate={{
          backgroundColor: currentTheme.glout,
          scale: state === 'processing' ? [1, 1.1, 1] : 1
        }}
        transition={{ duration: 1 }}
        className="interview-main-glow"
      ></motion.div>

      {/* Header */}
      <header className="interview-header">
        <div className="interview-header-left">
          <div className="interview-session-col">
            <span className="interview-session-label cp-font-label">Session Type</span>
            <span className="interview-session-val cp-font-headline">Interview</span>
          </div>

          <div className="interview-timer-badge">
            <Clock size={16} className="text-[#00fd87]" />
            <span className="interview-timer-val cp-font-headline">{timer}</span>
          </div>
        </div>

        <button onClick={onEnd} className="btn-end-sim cp-font-label">
          End Simulation
        </button>
      </header>

      {/* Main Focused Content */}
      <main className="interview-main">

        {/* Top Status Plate */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 10 }}
          className="interview-status-plate"
        >
          <div className="interview-status-badge"
            style={{ borderColor: `${currentTheme.color}33`, backgroundColor: `${currentTheme.color}0D` }}>
            <span className="interview-status-dot" style={{ backgroundColor: currentTheme.color }}></span>
            <span className="interview-status-label cp-font-label" style={{ color: currentTheme.color }}>
              {currentTheme.label}
            </span>
          </div>
          <p className="interview-status-desc cp-font-body">
            {currentTheme.desc}
          </p>
        </motion.div>

        {/* Central Morphic Orb (Optimized Size) */}
        <div className="interview-orb-container group">
          {/* External Ambient Halo */}
          <motion.div
            animate={{
              scale: state === 'speaking' ? [1, 1.25, 1] : state === 'listening' ? [1, 1.15, 1] : [1, 1, 1],
              opacity: state === 'processing' ? [0.2, 0.4, 0.2] : 0.1
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="interview-orb-halo"
            style={{ backgroundColor: `${currentTheme.color}33` }}
          />

          <div className="interview-orb-wrapper"
            style={{
              backgroundColor: `${currentTheme.color}0D`,
              boxShadow: state !== 'idle' ? `0 8px 32px ${currentTheme.color}1A` : 'none'
            }}>

            {/* Rotating Rings */}
            <div className="interview-orb-ring-static animate-spin-slow"></div>

            {/* Progress/State Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: state === 'processing' ? 2 : 10, repeat: Infinity, ease: "linear" }}
              className="interview-orb-ring-fw"
              style={{ borderColor: currentTheme.color }}
            ></motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: state === 'processing' ? 3 : 15, repeat: Infinity, ease: "linear" }}
              className="interview-orb-ring-bw"
              style={{ borderColor: currentTheme.color }}
            ></motion.div>

            {/* Central Core */}
            <div className="interview-orb-core">
              {/* Dynamic Icon */}
              <div className="interview-orb-icon-wrapper">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={state}
                    initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
                    style={{ color: currentTheme.color }}
                  >
                    {currentTheme.icon}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Neural Visualizer (Frequency Bars) */}
              <div className="interview-neural-vis">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
                  <motion.div
                    key={i}
                    animate={{
                      height: state === 'speaking' ? [15, 60, 30, 70] :
                        state === 'listening' ? [15, 45, 20, 50] :
                          state === 'processing' ? [20, 25, 20] : [5, 5, 5]
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.05,
                      ease: "easeInOut"
                    }}
                    className="interview-neural-bar"
                    style={{ backgroundColor: currentTheme.color }}
                  ></motion.div>
                ))}
              </div>

              {/* Internal Glow Pulse */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="interview-orb-core-pulse"
                style={{ backgroundColor: currentTheme.color }}
              />
            </div>
          </div>
        </div>

        {/* Interaction Content Area */}
        <div className="interview-content-area">

          {/* AI Question Plate */}
          <AnimatePresence mode="wait">
            {state !== 'speaking' && currentQuestion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="interview-question-plate"
              >
                <div className="interview-question-badge">
                  <div className="interview-question-badge-inner">
                    <Cpu size={14} className="text-[#00fd87]" />
                    <span className="interview-question-badge-label cp-font-label">Oracle Inquiry</span>
                  </div>
                  <div className="interview-question-badge-divider"></div>
                  <div className="interview-question-badge-time">
                    <Clock size={11} className="text-[#aaabb0]" />
                    <span className="interview-question-badge-timer cp-font-headline">{questionDuration}</span>
                  </div>
                </div>
                <p className="interview-question-text cp-font-headline">
                  "{currentQuestion}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Transcript / Output Area */}
          <div className="interview-io-area">
            <AnimatePresence mode="wait">
              {state === 'speaking' ? (
                <motion.div
                  key="ai-speaking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="interview-ai-speaker"
                >
                  <div className="interview-ai-speaker-badge">
                    <Volume2 size={16} className="text-[#00fd87] animate-bounce" />
                    <span className="interview-ai-speaker-label cp-font-label">
                      Transmitting Signal
                    </span>
                  </div>
                  <WordTypewriter text={activeSpeech?.text || ""} duration={activeSpeech?.duration || 0} />
                </motion.div>
              ) : (
                <motion.div
                  key="user-interaction"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="interview-user-interaction"
                >
                  {/* Status Banner */}
                  <div className="interview-user-status-banner">
                    {state === 'processing' ? (
                      <div className="interview-user-status-inner">
                        <Loader2 size={16} className="text-[#ffb800] animate-spin" />
                        <span className="interview-ai-speaker-label cp-font-label" style={{ color: '#ffb800' }}>
                          Neural Convergence in Progress
                        </span>
                      </div>
                    ) : (transcript || interimTranscript) ? (
                      <div className="interview-user-status-inner">
                        <Mic size={16} className="text-[#00e3fd] animate-pulse" />
                        <span className="interview-ai-speaker-label cp-font-label" style={{ color: '#00e3fd' }}>
                          Subject Signal: Active
                        </span>
                      </div>
                    ) : (
                      <div className="interview-user-status-inner">
                        <Activity size={14} className="text-[#ac89ff] animate-pulse" />
                        <span className="interview-ai-speaker-label cp-font-label" style={{ color: '#ac89ff' }}>
                          Awaiting User Response
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Transcript Display */}
                  <div className="interview-transcript-display">
                    {(transcript || interimTranscript) ? (
                      <div className="interview-transcript-active">
                        <p className="interview-transcript-text cp-font-headline">
                          "{transcript}
                          <span className="interview-transcript-interim"> {interimTranscript}</span>"
                        </p>

                        {/* Submission Control Block */}
                        <div className="interview-submit-block">
                          {/* Silence Timer */}
                          <div className="interview-submit-timer-col">
                            <div className="interview-submit-timer-header">
                              <span className="interview-submit-timer-label cp-font-label">Transmission window</span>
                              <span className="interview-submit-timer-val cp-font-headline">
                                {(Math.max((SILENCE_CONFIG.THRESHOLD - (silenceProgress * SILENCE_CONFIG.THRESHOLD / 100)) / 1000, 0)).toFixed(1)}s
                              </span>
                            </div>
                            <div className="interview-submit-timer-bar-bg">
                              <motion.div
                                className="interview-submit-timer-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${silenceProgress}%` }}
                                transition={{ type: "spring", bounce: 0, duration: 0.1 }}
                              />
                            </div>
                          </div>

                          <div className="interview-submit-divider"></div>

                          {/* Submit Button */}
                          <button
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            className={`tn-neural-transmit cp-font-label ${isSubmitting ? 'is-submitting' : 'is-ready'}`}
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 size={20} className="animate-spin" />
                                Transmitting...
                              </>
                            ) : (
                              <>
                                <Zap size={20} className="fill-current" />
                                Neural Transmit
                                <ChevronRight size={20} className="chevron" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="interview-empty-state">
                        <div className="interview-submit-visualizer">
                          {[1, 2, 3, 4, 5, 6].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [12, 40, 12] }}
                              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
                              style={{ width: '6px', borderRadius: '9999px', opacity: 0.3, backgroundColor: currentTheme.color }}
                            />
                          ))}
                        </div>
                        <p 
                          className="interview-await-text cp-font-headline"
                          style={{ color: currentTheme.color }}
                        >
                          {state === 'processing' 
                            ? 'Evaluating Vector...' 
                            : state === 'idle' 
                              ? 'Awaiting Initialization...' 
                              : 'Listening for Signal...'}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

    </div>
  );
};

export default InterviewScreen;
