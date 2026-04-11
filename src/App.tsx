import { useState, useRef, useEffect } from 'react'
import { io, Socket } from 'socket.io-client'
import { AnimatePresence } from 'framer-motion'
import SetupScreen from './components/SetupScreen'
import InterviewScreen from './components/InterviewScreen'
import SummaryScreen from './components/SummaryScreen'

// @ts-ignore
const SOCKET_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export const SILENCE_CONFIG = {
  THRESHOLD: 2000,   // ms of silence before auto-submit
  SENSITIVITY: 8     // volume floor (0-100)
};

function App() {
  const [step, setStep] = useState<'welcome' | 'interview' | 'summary'>('welcome');
  const [userData, setUserData] = useState({ name: '', role: '', level: 'Medium' });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [silenceProgress, setSilenceProgress] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
  const [timer, setTimer] = useState("00:00");
  const [startTime, setStartTime] = useState<number | null>(null);

  const socketRef = useRef<Socket | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastSpeechTimestamp = useRef<number>(Date.now());
  const isSilentRef = useRef<boolean>(true);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const isAiSpeakingRef = useRef<boolean>(false);
  const isInitialSequenceRef = useRef(true);
  const [activeSpeechInfo, setActiveSpeechInfo] = useState<{ text: string, duration: number } | null>(null);
  const [currentQuestionStartTime, setCurrentQuestionStartTime] = useState<number | null>(null);
  const [questionDuration, setQuestionDuration] = useState("00:00");
  const audioQueueRef = useRef<{ audio: ArrayBuffer, text: string, isQuestion: boolean }[]>([]);
  const isPlayingRef = useRef<boolean>(false);

  // Timer Effect
  useEffect(() => {
    if (step !== 'interview' || !startTime) return;
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
      const secs = (elapsed % 60).toString().padStart(2, '0');
      setTimer(`${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, startTime]);

  // Question Duration Effect
  useEffect(() => {
    if (step !== 'interview' || !currentQuestionStartTime) {
      setQuestionDuration("00:00");
      return;
    }
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - currentQuestionStartTime) / 1000);
      const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
      const secs = (elapsed % 60).toString().padStart(2, '0');
      setQuestionDuration(`${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, currentQuestionStartTime]);

  // Auto-submit effect
  useEffect(() => {
    if (!isRecording) return;

    const checkSilence = () => {
      if (!analyserRef.current) return;

      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      const volume = dataArray.reduce((src, next) => src + next, 0) / dataArray.length;

      if (volume > SILENCE_CONFIG.SENSITIVITY && !isAiSpeakingRef.current) {
        lastSpeechTimestamp.current = Date.now();
        isSilentRef.current = false;
      }

      const silenceDuration = Date.now() - lastSpeechTimestamp.current;

      if (!isSilentRef.current && !isAiSpeakingRef.current) {
        const progress = Math.min((silenceDuration / SILENCE_CONFIG.THRESHOLD) * 100, 100);
        setSilenceProgress(progress);
      } else {
        setSilenceProgress(0);
      }

      if (!isSilentRef.current && silenceDuration > SILENCE_CONFIG.THRESHOLD) {
        setSilenceProgress(100);
        handleManualSubmit();
        return;
      }

      animationFrameRef.current = requestAnimationFrame(checkSilence);
    };

    animationFrameRef.current = requestAnimationFrame(checkSilence);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isRecording]);

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);

    const playNextAudio = async () => {
      if (audioQueueRef.current.length === 0 || isPlayingRef.current) return;

      const item = audioQueueRef.current.shift();
      if (!item) return;

      isPlayingRef.current = true;
      const blob = new Blob([item.audio], { type: "audio/mp3" });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);

      isAiSpeakingRef.current = true;
      setIsAiSpeaking(true);

      audio.onloadedmetadata = () => {
        setActiveSpeechInfo({ text: item.text, duration: audio.duration });
        if (item.isQuestion) {
          setCurrentQuestion(item.text);
          setCurrentQuestionStartTime(Date.now());
          setTranscript("");
          setInterimTranscript("");
          setIsSubmitting(false);
          isSilentRef.current = true;
        }
      };

      audio.onended = () => {
        isAiSpeakingRef.current = false;
        setIsAiSpeaking(false);
        setActiveSpeechInfo(null);
        isPlayingRef.current = false;
        URL.revokeObjectURL(url);

        if (isInitialSequenceRef.current && audioQueueRef.current.length === 0) {
          isInitialSequenceRef.current = false;
          startRecording();
        }
        playNextAudio();
      };

      try {
        await audio.play();
      } catch (err) {
        console.error("Audio playback failed:", err);
        isPlayingRef.current = false;
        isAiSpeakingRef.current = false;
        setIsAiSpeaking(false);
        playNextAudio();
      }
    };

    socketRef.current.on("ai-speak", (data: { audio: ArrayBuffer, text: string, isQuestion: boolean }) => {
      audioQueueRef.current.push(data);
      playNextAudio();
    });

    socketRef.current.on('transcript', (data: { text: string, isFinal: boolean }) => {
      if (isAiSpeakingRef.current) return;
      if (data.isFinal) {
        setTranscript(prev => prev + " " + data.text);
        setInterimTranscript("");
      } else {
        setInterimTranscript(data.text);
      }
      if (data.text.trim()) {
        lastSpeechTimestamp.current = Date.now();
        isSilentRef.current = false;
      }
    });

    socketRef.current.on('evaluation', (evalData: any) => {
      setHistory(prev => [...prev, evalData]);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const startInterview = async () => {
    if (!userData.name || !userData.role) return;

    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (ctx.state === 'suspended') await ctx.resume();
      audioContextRef.current = ctx;
    } catch (e) {
      console.warn("Could not warm up AudioContext:", e);
    }

    let resumeBuffer: ArrayBuffer | null = null;
    if (resumeFile) {
      try {
        resumeBuffer = await resumeFile.arrayBuffer();
      } catch (err) {
        console.error("Failed to read resume file:", err);
      }
    }

    setStep('interview');
    setStartTime(Date.now());
    isInitialSequenceRef.current = true;
    socketRef.current?.emit('start-interview', { ...userData, resume: resumeBuffer });
  };

  const startRecording = async () => {
    if (mediaRecorderRef.current) return;
    try {
      if (audioContextRef.current?.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      lastSpeechTimestamp.current = Date.now();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          socketRef.current?.emit('audio-chunk', e.data);
        }
      };

      mediaRecorder.start(250);
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const handleManualSubmit = () => {
    if (isSubmitting || (!transcript && !interimTranscript)) return;
    setIsSubmitting(true);
    socketRef.current?.emit('submit-answer', {
      question: currentQuestion,
      transcript: (transcript + " " + interimTranscript).trim()
    });
    setTranscript("");
    setInterimTranscript("");
    isSilentRef.current = true;
    lastSpeechTimestamp.current = Date.now();
  };

  const endInterview = () => {
    setStep('summary');
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(t => t.stop());
      mediaRecorderRef.current = null;
    }
    setIsRecording(false);
  };

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        {step === 'welcome' && (
          <SetupScreen
            key="setup"
            userData={userData}
            setUserData={setUserData}
            resumeFile={resumeFile}
            setResumeFile={setResumeFile}
            onStart={startInterview}
          />
        )}

        {step === 'interview' && (
          <InterviewScreen
            key="interview"
            state={isAiSpeaking ? 'speaking' : isSubmitting ? 'processing' : (isRecording && !isSilentRef.current) ? 'listening' : 'idle'}
            currentQuestion={currentQuestion}
            transcript={transcript}
            interimTranscript={interimTranscript}
            isAiSpeaking={isAiSpeaking}
            isSubmitting={isSubmitting}
            silenceProgress={silenceProgress}
            timer={timer}
            questionDuration={questionDuration}
            onEnd={endInterview}
            onSubmit={handleManualSubmit}
            activeSpeech={activeSpeechInfo}
            setTranscript={setTranscript}
          />
        )}

        {step === 'summary' && (
          <SummaryScreen
            key="summary"
            history={history}
            userData={userData}
            onRestart={() => window.location.reload()}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
