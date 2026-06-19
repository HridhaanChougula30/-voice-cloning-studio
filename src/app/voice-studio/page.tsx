import VoiceStudio from '@/components/VoiceStudio';

export const metadata = {
  title: 'Voice Clone Studio - Multi-Language AI Voice Synthesis',
  description: 'Record your voice and synthesize it in 100+ languages with our premium AI voice cloning studio.',
};

export default function VoiceStudioPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0B0B0F] via-[#1a1a2e] to-[#0B0B0F]">
      <VoiceStudio />
    </main>
  );
}