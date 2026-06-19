'use client';

import React, { useMemo } from 'react';
import { Mic, Square, RotateCcw, Volume2 } from 'lucide-react';

interface VoiceCapturePanelProps {
  isRecording: boolean;
  audioUrl: string | null;
  waveformData: number[];
  onStartRecording: () => void;
  onStopRecording: () => void;
  onClear: () => void;
}

export default function VoiceCapturePanel({
  isRecording,
  audioUrl,
  waveformData,
  onStartRecording,
  onStopRecording,
  onClear,
}: VoiceCapturePanelProps) {
  const avgWaveform = useMemo(() => {
    if (waveformData.length === 0) return 0;
    return waveformData.reduce((a, b) => a + b, 0) / waveformData.length;
  }, [waveformData]);

  return (
    <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl border border-violet-500/20 p-8 hover:border-violet-500/40 transition-all duration-300 shadow-2xl">
      {/* Panel Title */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-violet-600 to-purple-600 rounded-lg">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Phase 1: Voice Capture</h2>
        </div>
        <p className="text-gray-400 text-sm ml-11">Read the script in your native language</p>
      </div>

      {/* Script Prompt Box */}
      <div className="mb-8 p-6 bg-slate-800/40 border border-cyan-500/20 rounded-xl">
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Script to Read
        </label>
        <p className="text-gray-200 leading-relaxed text-base">
          "Hello, this is my voice clone. I'm excited to help you communicate across any language while maintaining my unique vocal characteristics."
        </p>
      </div>

      {/* Waveform Visualizer */}
      {isRecording && (
        <div className="mb-8 p-6 bg-violet-900/20 border border-violet-500/30 rounded-xl">
          <label className="block text-sm font-semibold text-gray-300 mb-4">
            Live Waveform
          </label>
          <div className="flex items-end justify-center gap-1 h-24 bg-slate-900/50 rounded-lg p-4">
            {waveformData.length > 0 ? (
              waveformData.map((value, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-gradient-to-t from-cyan-500 to-violet-500 rounded-sm opacity-80"
                  style={{
                    height: `${(value / 255) * 100}%`,
                    minHeight: '4px',
                    transition: 'height 0.1s ease-out',
                  }}
                />
              ))
            ) : (
              <p className="text-gray-500 text-sm">Initializing...</p>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
            <span>Frequency Spectrum</span>
            <span className="text-cyan-400 font-semibold">
              {Math.round(avgWaveform)} dB
            </span>
          </div>
        </div>
      )}

      {/* Mic Check Status */}
      <div className="mb-8 p-4 bg-slate-800/40 border border-blue-500/20 rounded-xl flex items-start gap-3">
        <div className="p-2 bg-blue-900/40 rounded-lg mt-0.5">
          <Volume2 className="w-4 h-4 text-blue-400" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-300">Microphone Status</p>
          <p className="text-xs text-gray-400 mt-1">
            {isRecording
              ? '✓ Recording in progress - Background noise: Low'
              : audioUrl
              ? '✓ Audio captured - Ready to synthesize'
              : '✓ Microphone ready - Click Record to begin'}
          </p>
        </div>
      </div>

      {/* Recording Button */}
      <div className="mb-6">
        {!audioUrl ? (
          <button
            onClick={isRecording ? onStopRecording : onStartRecording}
            className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
              isRecording
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/50 animate-pulse'
                : 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-lg shadow-violet-500/50'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="w-5 h-5 fill-current" />
                Stop Recording
              </>
            ) : (
              <>
                <Mic className="w-5 h-5" />
                Start Recording
              </>
            )}
          </button>
        ) : (
          <div className="space-y-3">
            <div className="p-4 bg-cyan-900/20 border border-cyan-500/30 rounded-xl">
              <p className="text-sm text-cyan-400 font-semibold mb-2">✓ Recording Captured</p>
              <audio
                src={audioUrl}
                controls
                className="w-full h-8 rounded-lg"
              />
            </div>
            <button
              onClick={onClear}
              className="w-full py-3 px-6 rounded-xl font-semibold text-sm bg-slate-700 hover:bg-slate-600 text-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Record Again
            </button>
          </div>
        )}
      </div>

      {/* Info Footer */}
      <div className="text-xs text-gray-500 text-center">
        <p>Ensure clear audio with minimal background noise for best results</p>
      </div>
    </div>
  );
}