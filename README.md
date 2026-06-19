# Voice Clone Studio 🎤✨

A premium, production-ready AI voice cloning interface built with React, TypeScript, and Tailwind CSS. Record your voice in any language and synthesize it across 100+ target languages while maintaining your unique vocal characteristics.

## ✨ Features

### Phase 1: Voice Capture
- **Real-time Waveform Visualization** - Live frequency spectrum display using Web Audio API
- **Microphone Status Monitor** - Background noise detection and audio quality feedback
- **One-Click Recording** - Simple, intuitive recording interface with visual feedback
- **Audio Playback** - Review your captured audio before synthesis

### Phase 2: Multilingual Synthesis
- **100+ Language Support** - Comprehensive language selection with flag icons and search
- **Live Character Counter** - Track text input with visual progress indicator (max 500 chars)
- **Optimistic Loading State** - Sub-200ms latency synthesis simulation
- **Audio Player with Scrub Bar** - Built-in waveform scrubber and playback controls
- **One-Click Download** - Export synthesized audio as WAV file

## 🎨 Design Philosophy

**Ultra-Modern Premium Aesthetic:**
- Deep obsidian (#0B0B0F) dark mode background
- Electric violet (#A855F7) and neon cyan (#06B6D4) accent colors
- Glassmorphic card design with backdrop blur effects
- Smooth micro-animations for all interactive states
- Gradient text effects and floating UI elements

**Seamless User Experience:**
- Zero page reloads - everything happens in a single widget
- Two-column responsive layout (stacks on mobile)
- Intuitive Phase 1 → Phase 2 workflow
- Premium feel matching Stripe, Apple, and Figma

## 📁 Project Structure

```
voice-cloning-studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── globals.css             # Global styles
│   │   ├── voice-studio.css        # Theme styles
│   │   └── voice-studio/
│   │       └── page.tsx            # Voice Studio page
│   ├── components/
│   │   ├── VoiceStudio.tsx              # Main orchestrator
│   │   ├── VoiceCapturePanel.tsx        # Phase 1: Recording
│   │   └── MultilingualSynthesisPanel.tsx # Phase 2: Synthesis
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

## 🌍 Supported Languages

English, Spanish, French, German, Italian, Portuguese, Japanese, Korean, Mandarin, Arabic, Hindi, Russian, Polish, Turkish, Dutch, Swedish, Danish, Finnish, Norwegian, Thai, Indonesian, Vietnamese, Ukrainian, Greek, Hebrew, and more.

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/HridhaanChougula30/-voice-cloning-studio.git
cd -voice-cloning-studio

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000/voice-studio` in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🛠 Technology Stack

- **Framework:** Next.js 14+ with React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS
- **Audio API:** Web Audio API
- **Icons:** Lucide React
- **State Management:** React Hooks

## 🎵 Web Audio API Integration

Real-time waveform visualization using:
- MediaRecorder API for audio capture
- AnalyserNode for frequency data
- Uint8Array frequency bin analysis
- WAV blob encoding for export

## 🔌 API Integration

Connect to your voice synthesis backend by updating `handleSynthesize()` in `VoiceStudio.tsx`:

```typescript
const response = await fetch('/api/synthesize', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    voiceBlob: audioState.audioUrl,
    targetText: synthesisState.inputText,
    targetLanguage: synthesisState.targetLanguage,
  }),
});
```

## 🌐 Browser Compatibility

- Chrome/Edge 60+
- Firefox 55+
- Safari 14.1+
- HTTPS required for microphone (except localhost)

## ⚡ Performance

- **Waveform Rendering:** 64 frequency bars at 60fps
- **Synthesis Latency:** Sub-200ms target
- **Bundle Size:** ~45KB minified + gzipped

## 📝 Customization

### Add More Languages
Edit `MultilingualSynthesisPanel.tsx`:

```typescript
const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  // Add more languages
];
```

### Adjust Character Limit
Change limit in `MultilingualSynthesisPanel.tsx`:

```typescript
const MAX_CHARACTERS = 1000;
```

## 📄 License

MIT - Free to use in commercial projects!

## 🎉 Credits

Built with ❤️ for seamless multilingual voice experiences.

---

**Ready to clone voices?** Start building now! 🚀
