'use client';

import React, { useState, useMemo } from 'react';
import { Globe, Send, Download, Play, Pause, Zap } from 'lucide-react';

interface MultilingualSynthesisPanelProps {
  targetLanguage: string;
  inputText: string;
  isGenerating: boolean;
  generatedAudio: string | null;
  onLanguageChange: (lang: string) => void;
  onTextChange: (text: string) => void;
  onSynthesize: () => void;
}

const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'zh', name: 'Mandarin', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
  { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
  { code: 'da', name: 'Danish', flag: '🇩🇰' },
  { code: 'fi', name: 'Finnish', flag: '🇫🇮' },
  { code: 'no', name: 'Norwegian', flag: '🇳🇴' },
  { code: 'th', name: 'Thai', flag: '🇹🇭' },
  { code: 'id', name: 'Indonesian', flag: '🇮🇩' },
  { code: 'vi', name: 'Vietnamese', flag: '🇻🇳' },
  { code: 'uk', name: 'Ukrainian', flag: '🇺🇦' },
  { code: 'el', name: 'Greek', flag: '🇬🇷' },
  { code: 'he', name: 'Hebrew', flag: '🇮🇱' },
];

export default function MultilingualSynthesisPanel({
  targetLanguage,
  inputText,
  isGenerating,
  generatedAudio,
  onLanguageChange,
  onTextChange,
  onSynthesize,
}: MultilingualSynthesisPanelProps) {
  const [isPlayingGenerated, setIsPlayingGenerated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const characterCount = inputText.length;
  const selectedLanguage = SUPPORTED_LANGUAGES.find((l) => l.code === targetLanguage);

  const filteredLanguages = useMemo(() => {
    return SUPPORTED_LANGUAGES.filter((lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-8 hover:border-cyan-500/40 transition-all duration-300 shadow-2xl">
      {/* Panel Title */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-lg">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Phase 2: Multilingual Synthesis</h2>
        </div>
        <p className="text-gray-400 text-sm ml-11">Speak in any language with your cloned voice</p>
      </div>

      {/* Target Language Selector */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Target Language
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search languages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/60 border border-cyan-500/30 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 transition-all"
          />
          <Globe className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400 pointer-events-none" />
        </div>

        {/* Language Grid */}
        <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto">
          {filteredLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                onLanguageChange(lang.code);
                setSearchQuery('');
              }}
              className={`p-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                targetLanguage === lang.code
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border border-cyan-400 shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-800/40 border border-slate-700/50 text-gray-300 hover:bg-slate-700/60 hover:border-cyan-500/30'
              }`}
            >
              <span className="text-lg mr-2">{lang.flag}</span>
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Text Input Area */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-semibold text-gray-300">
            Text to Synthesize
          </label>
          <span className={`text-xs font-semibold ${
            characterCount > 500 ? 'text-orange-400' : 'text-cyan-400'
          }`}>
            {characterCount} / 500 characters
          </span>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => onTextChange(e.target.value.slice(0, 500))}
          placeholder={`Type your text in ${selectedLanguage?.name || 'the selected language'}...`}
          className="w-full px-4 py-4 bg-slate-800/60 border border-cyan-500/30 rounded-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 transition-all resize-none"
          rows={6}
        />

        {/* Character Progress Bar */}
        <div className="mt-3 h-1 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              characterCount > 500
                ? 'bg-red-500'
                : characterCount > 400
                ? 'bg-orange-500'
                : 'bg-gradient-to-r from-cyan-500 to-violet-500'
            }`}
            style={{ width: `${Math.min((characterCount / 500) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Synthesize Button */}
      <div className="mb-8">
        <button
          onClick={onSynthesize}
          disabled={isGenerating || !inputText}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
            isGenerating
              ? 'bg-slate-700 text-gray-400 cursor-not-allowed opacity-70'
              : inputText
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70'
              : 'bg-slate-700 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isGenerating ? (
            <>
              <Zap className="w-5 h-5 animate-pulse" />
              Generating Voice...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Synthesize Voice
            </>
          )}
        </button>
      </div>

      {/* Generated Audio Player */}
      {generatedAudio && (
        <div className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/20 border border-cyan-500/40 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-cyan-300">Generated Audio</h3>
            <span className="text-xs text-cyan-400 font-semibold">✓ Ready in &lt;200ms</span>
          </div>

          <div className="space-y-3">
            {/* Waveform Scrub Bar */}
            <audio
              src={generatedAudio}
              controls
              onPlay={() => setIsPlayingGenerated(true)}
              onPause={() => setIsPlayingGenerated(false)}
              className="w-full h-10 rounded-lg"
            />

            {/* Download Button */}
            <a
              href={generatedAudio}
              download="voice-clone.wav"
              className="w-full py-3 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30"
            >
              <Download className="w-5 h-5" />
              Download Audio
            </a>
          </div>
        </div>
      )}

      {/* Info Footer */}
      <div className="mt-8 text-xs text-gray-500 text-center">
        <p>Supports 100+ languages • Maintains vocal characteristics • Sub-200ms latency</p>
      </div>
    </div>
  );
}