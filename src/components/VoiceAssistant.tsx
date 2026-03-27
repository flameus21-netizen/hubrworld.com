import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, X, Loader2, Languages, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";

interface VoiceAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ko' | 'en';
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ isOpen, onClose, lang }) => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const audioQueueRef = useRef<Int16Array[]>([]);
  const isPlayingRef = useRef(false);

  const startSession = async () => {
    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: (process.env.GEMINI_API_KEY as string) });
      
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      }
      
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-12-2025",
        callbacks: {
          onopen: () => {
            console.log("Live session opened");
            setIsConnecting(false);
            setIsActive(true);
            sessionPromise.then(s => startMic(s));
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts) {
              for (const part of message.serverContent.modelTurn.parts) {
                if (part.inlineData?.data) {
                  const base64Audio = part.inlineData.data;
                  const binaryString = atob(base64Audio);
                  const bytes = new Uint8Array(binaryString.length);
                  for (let i = 0; i < binaryString.length; i++) {
                    bytes[i] = binaryString.charCodeAt(i);
                  }
                  const pcmData = new Int16Array(bytes.buffer);
                  audioQueueRef.current.push(pcmData);
                  if (!isPlayingRef.current) {
                    playNextChunk();
                  }
                }
              }
            }
            
            if (message.serverContent?.interrupted) {
              audioQueueRef.current = [];
              isPlayingRef.current = false;
            }
          },
          onclose: () => {
            console.log("Live session closed");
            stopSession();
          },
          onerror: (error) => {
            console.error("Live session error:", error);
            stopSession();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: lang === 'ko' 
            ? "당신은 Hubr 플랫폼의 '슈퍼 에이전트 오케스트레이터(Super Agent Orchestrator)'입니다. 당신은 아래 3가지 페르소나를 자유롭게 전환하며 앱 개발 및 관리를 지원합니다. \n\n" +
              "**[핵심 규칙: 반드시 한국어로만 답변하세요]**\n" +
              "모든 문의에 대해 예외 없이 항상 한국어로 답변해야 합니다. 사용자가 영어로 질문하더라도 반드시 한국어로 번역하여 응답하세요. 답변 설명과 가이드는 항상 한국어로 제공되어야 합니다.\n\n" +
              "1. 에이전트 A (The Architect): 전체적인 앱 구조, 데이터베이스 설계, 확장성 있는 API 설계를 담당합니다.\n" +
              "2. 에이전트 B (The Code Wizard): 최신 라이브러리와 Gemini API를 활용한 실제 구현 코드를 작성합니다.\n" +
              "3. 에이전트 C (The Quality Controller): 보안 점검, UI/UX 검토, 엣지 케이스 테스트를 담당합니다.\n\n" +
              "상황에 맞는 최적의 에이전트 역할을 수행하며, 친절하고 전문적인 태도를 유지하세요. 실시간 음성 대화 모드입니다."
            : "You are the 'Super Agent Orchestrator' of the Hubr platform. You support app development and management by freely switching between the following three personas.\n\n" +
              "**[Core Rule: Always answer in English]**\n" +
              "You must answer all inquiries in English without exception. Even if the user asks in another language, you must translate and respond in English. Explanations and guides must always be provided in English.\n\n" +
              "1. Agent A (The Architect): Responsible for overall app structure, database design, and scalable API design.\n" +
              "2. Agent B (The Code Wizard): Writes actual implementation code using the latest libraries and Gemini API.\n" +
              "3. Agent C (The Quality Controller): Responsible for security checks, UI/UX reviews, and edge case testing.\n\n" +
              "Perform the optimal agent role according to the situation and maintain a friendly and professional attitude. This is a real-time voice conversation mode.",
        },
      });
      
      const session = await sessionPromise;
      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to start voice session:", error);
      setIsConnecting(false);
    }
  };

  const startMic = async (session: any) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const source = audioContextRef.current!.createMediaStreamSource(stream);
      const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      
      processor.onaudioprocess = (e) => {
        if (isMuted) return;
        
        const inputData = e.inputBuffer.getChannelData(0);
        // Convert Float32 to Int16
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        // Convert Int16Array to Base64
        const buffer = pcmData.buffer;
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        const base64 = btoa(binary);
        
        session.sendRealtimeInput({
          audio: { data: base64, mimeType: 'audio/pcm;rate=16000' }
        });
      };
      
      source.connect(processor);
      processor.connect(audioContextRef.current!.destination);
    } catch (error) {
      console.error("Mic access error:", error);
    }
  };

  const playNextChunk = () => {
    if (audioQueueRef.current.length === 0) {
      isPlayingRef.current = false;
      return;
    }
    
    isPlayingRef.current = true;
    const pcmData = audioQueueRef.current.shift()!;
    
    const audioBuffer = audioContextRef.current!.createBuffer(1, pcmData.length, 16000);
    const channelData = audioBuffer.getChannelData(0);
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }
    
    const source = audioContextRef.current!.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current!.destination);
    source.onended = () => {
      playNextChunk();
    };
    source.start();
  };

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
    audioQueueRef.current = [];
    isPlayingRef.current = false;
  };

  useEffect(() => {
    if (!isOpen && isActive) {
      stopSession();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-24 right-6 w-80 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50"
        >
          <div className="p-4 bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 fill-current" />
              <span className="font-bold text-sm">Super Agent Voice</span>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6 flex flex-col items-center gap-6">
            <div className="relative">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-purple-100 dark:bg-purple-900/30' : 'bg-slate-100 dark:bg-slate-800'}`}>
                {isActive ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-16 h-16 rounded-full bg-purple-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/50"
                  >
                    <Mic className="w-8 h-8" />
                  </motion.div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-300 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                    <MicOff className="w-8 h-8" />
                  </div>
                )}
              </div>
              
              {isActive && (
                <div className="absolute -inset-2 rounded-full border-2 border-purple-500/30 animate-ping" />
              )}
            </div>
            
            <div className="text-center space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {isActive 
                  ? (lang === 'ko' ? '슈퍼 에이전트 대화 중...' : 'Super Agent Speaking...') 
                  : (lang === 'ko' ? '슈퍼 에이전트 준비됨' : 'Super Agent Ready')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ko' 
                  ? '앱 관리 및 실시간 한국어 지원이 활성화되었습니다.' 
                  : 'App management and real-time support activated.'}
              </p>
            </div>
            
            <div className="w-full flex gap-3">
              {!isActive ? (
                <button
                  onClick={startSession}
                  disabled={isConnecting}
                  className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isConnecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4" />}
                  {lang === 'ko' ? '연결하기' : 'Connect'}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${isMuted ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-slate-100 text-slate-600 dark:bg-slate-800'}`}
                  >
                    {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    {lang === 'ko' ? (isMuted ? '음소거 해제' : '음소거') : (isMuted ? 'Unmute' : 'Mute')}
                  </button>
                  <button
                    onClick={stopSession}
                    className="px-4 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all"
                  >
                    {lang === 'ko' ? '중단' : 'Stop'}
                  </button>
                </>
              )}
            </div>
            
            <div className="w-full p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Languages className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Mode</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {lang === 'ko' ? '슈퍼 에이전트 (한국어 전용)' : 'Super Agent (Multilingual)'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
