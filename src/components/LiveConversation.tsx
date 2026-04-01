import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, PhoneOff, Activity, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../lib/constants';
import { cn } from '../lib/utils';

export default function LiveConversation({ onBack }: { onBack: () => void }) {
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const nextAudioTimeRef = useRef<number>(0);

  useEffect(() => {
    startSession();
    return () => stopSession();
  }, []);

  const startSession = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        callbacks: {
          onopen: () => {
            setIsConnected(true);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              playAudio(base64Audio);
            }
            if (message.serverContent?.interrupted) {
              nextAudioTimeRef.current = audioContextRef.current?.currentTime || 0;
            }
            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              setTranscription(prev => prev + ' ' + message.serverContent?.modelTurn?.parts?.[0]?.text);
            }
          },
          onerror: (err) => {
            console.error('Live API Error:', err);
            setError('Connection error. Please try again.');
          },
          onclose: () => {
            setIsConnected(false);
            onBack();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const session = await sessionPromise;
      sessionRef.current = session;
      startStreaming();
    } catch (err) {
      console.error('Failed to start session:', err);
      setError('Failed to access microphone or connect to AI.');
    }
  };

  const startStreaming = () => {
    if (!streamRef.current || !audioContextRef.current) return;

    const source = audioContextRef.current.createMediaStreamSource(streamRef.current);
    const processor = audioContextRef.current.createScriptProcessor(4096, 1, 1);

    source.connect(processor);
    processor.connect(audioContextRef.current.destination);

    processor.onaudioprocess = (e) => {
      if (isMuted || !sessionRef.current) return;
      
      const inputData = e.inputBuffer.getChannelData(0);
      const pcmData = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
      }
      
      const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
      sessionRef.current.sendRealtimeInput({
        audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
      });
    };
  };

  const playAudio = async (base64Data: string) => {
    if (!audioContextRef.current) return;

    const binary = atob(base64Data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    
    const pcmData = new Int16Array(bytes.buffer);
    const float32Data = new Float32Array(pcmData.length);
    for (let i = 0; i < pcmData.length; i++) float32Data[i] = pcmData[i] / 0x7FFF;

    const buffer = audioContextRef.current.createBuffer(1, float32Data.length, 16000);
    buffer.getChannelData(0).set(float32Data);

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);

    const startTime = Math.max(audioContextRef.current.currentTime, nextAudioTimeRef.current);
    source.start(startTime);
    nextAudioTimeRef.current = startTime + buffer.duration;

    setIsSpeaking(true);
    source.onended = () => {
      if (audioContextRef.current && audioContextRef.current.currentTime >= nextAudioTimeRef.current - 0.1) {
        setIsSpeaking(false);
      }
    };
  };

  const stopSession = () => {
    sessionRef.current?.close();
    streamRef.current?.getTracks().forEach(track => track.stop());
    audioContextRef.current?.close();
  };

  return (
    <div className="flex flex-col h-full items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white p-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-1/4 -left-1/4 w-full h-full bg-indigo-500/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-pink-500/20 rounded-full blur-[120px]" 
        />
      </div>

      <div className="z-10 flex flex-col items-center gap-12 w-full max-w-md">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Live Conversation</h2>
          <p className="text-indigo-200/70 text-sm">Speak naturally with Elsa's assistant</p>
        </div>

        {/* Visualizer */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          <AnimatePresence>
            {isSpeaking && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.2 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute inset-0 bg-indigo-400 rounded-full blur-2xl"
              />
            )}
          </AnimatePresence>
          
          <div className={cn(
            "w-48 h-48 rounded-full border-2 border-white/20 flex items-center justify-center relative z-10 transition-all duration-500",
            isSpeaking ? "scale-110 border-indigo-400" : "scale-100"
          )}>
            <div className="flex items-end gap-1 h-12">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    height: isSpeaking ? [12, 48, 12] : [8, 12, 8]
                  }}
                  transition={{ 
                    duration: 0.5 + Math.random() * 0.5, 
                    repeat: Infinity,
                    delay: i * 0.1
                  }}
                  className="w-1.5 bg-white rounded-full"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Transcription Preview */}
        <div className="w-full h-24 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 overflow-hidden relative">
          <div className="absolute top-2 left-4 text-[10px] uppercase tracking-widest text-white/40 font-bold">Transcription</div>
          <p className="mt-4 text-sm text-white/80 line-clamp-3 italic text-center">
            {transcription || "Listening for your voice... ✨"}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              "p-4 rounded-full transition-all shadow-lg",
              isMuted ? "bg-red-500 text-white" : "bg-white/10 hover:bg-white/20 text-white"
            )}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          <button
            onClick={onBack}
            className="p-6 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all shadow-xl hover:scale-110 active:scale-95"
          >
            <PhoneOff className="w-8 h-8" />
          </button>

          <div className="p-4 rounded-full bg-white/10 text-white">
            {isSpeaking ? <Volume2 className="w-6 h-6 animate-pulse" /> : <VolumeX className="w-6 h-6 opacity-50" />}
          </div>
        </div>
      </div>

      {error && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-full text-sm font-medium backdrop-blur-md shadow-lg">
          {error}
        </div>
      )}
    </div>
  );
}
