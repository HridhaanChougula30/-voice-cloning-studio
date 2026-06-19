import React, { useState, useRef, useEffect } from 'react';
import VoiceCapturePanel from './VoiceCapturePanel';
import MultilingualSynthesisPanel from './MultilingualSynthesisPanel';

interface AudioState {
  isRecording: boolean;
  audioUrl: string | null;
  waveformData: number[];
  duration: number;
}

interface SynthesisState {
  targetLanguage: string;
  inputText: string;
  isGenerating: boolean;
  generatedAudio: string | null;
}

export default function VoiceStudio() {
  const [audioState, setAudioState] = useState<AudioState>({
    isRecording: false,
    audioUrl: null,
    waveformData: [],
    duration: 0,
  });

  const [synthesisState, setSynthesisState] = useState<SynthesisState>({
    targetLanguage: 'en',
    inputText: '',
    isGenerating: false,
    generatedAudio: null,
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Initialize Web Audio API
  useEffect(() => {
    const initializeAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaStreamSource(stream);
        source.connect(analyser);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;

        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          recordedChunksRef.current.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: 'audio/wav' });
          const audioUrl = URL.createObjectURL(blob);
          setAudioState((prev) => ({ ...prev, audioUrl, isRecording: false }));
          recordedChunksRef.current = [];
        };
      } catch (error) {
        console.error('Failed to initialize audio:', error);
      }
    };

    initializeAudio();
  }, []);

  // Visualize waveform during recording
  useEffect(() => {
    if (!audioState.isRecording || !analyserRef.current) return;

    const analyser = analyserRef.current;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      analyser.getByteFrequencyData(dataArray);
      setAudioState((prev) => ({
        ...prev,
        waveformData: Array.from(dataArray).slice(0, 64),
      }));
      requestAnimationFrame(draw);
    };

    draw();
  }, [audioState.isRecording]);

  const handleStartRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.start();
      setAudioState((prev) => ({ ...prev, isRecording: true }));
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };

  const handleSynthesize = async () => {
    if (!synthesisState.inputText || !audioState.audioUrl) {
      alert('Please record audio and enter text first');
      return;
    }

    setSynthesisState((prev) => ({ ...prev, isGenerating: true }));

    try {
      // Simulate API call with 200ms latency target
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Mock generated audio - replace with actual API call
      const mockAudioUrl = audioState.audioUrl;
      setSynthesisState((prev) => ({
        ...prev,
        generatedAudio: mockAudioUrl,
        isGenerating: false,
      }));
    } catch (error) {
      console.error('Synthesis failed:', error);
      setSynthesisState((prev) => ({ ...prev, isGenerating: false }));
    }
  };

  const handleClearRecording = () => {
    setAudioState({
      isRecording: false,
      audioUrl: null,
      waveformData: [],
      duration: 0,
    });
    recordedChunksRef.current = [];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0B0F] via-[#1a1a2e] to-[#0B0B0F] p-4 md:p-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-purple-600 bg-clip-text text-transparent mb-2">
          Voice Clone Studio
        </h1>
        <p className="text-gray-400 text-lg">Capture your voice, speak any language</p>
      </div>

      {/* Main Container - Two Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
        {/* Phase 1: Voice Capture Panel */}
        <VoiceCapturePanel
          isRecording={audioState.isRecording}
          audioUrl={audioState.audioUrl}
          waveformData={audioState.waveformData}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
          onClear={handleClearRecording}
        />

        {/* Phase 2: Multilingual Synthesis Panel */}
        <MultilingualSynthesisPanel
          targetLanguage={synthesisState.targetLanguage}
          inputText={synthesisState.inputText}
          isGenerating={synthesisState.isGenerating}
          generatedAudio={synthesisState.generatedAudio}
          onLanguageChange={(lang) =>
            setSynthesisState((prev) => ({ ...prev, targetLanguage: lang }))
          }
          onTextChange={(text) =>
            setSynthesisState((prev) => ({ ...prev, inputText: text }))
          }
          onSynthesize={handleSynthesize}
        />
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>
          Record in your native language • Synthesize in any language • Download instantly
        </p>
      </div>
    </div>
  );
}