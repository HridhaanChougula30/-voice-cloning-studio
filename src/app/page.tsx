import Link from 'next/link';
import { Mic, Cloud } from 'lucide-react';

export const metadata = {
  title: 'Voice Clone Studio & Weather Dashboard - Home',
  description: 'Choose between Voice Clone Studio or Weather Dashboard',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      {/* Navigation Header */}
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-blue-600 bg-clip-text text-transparent mb-4">
          Multi-Purpose Platform
        </h1>
        <p className="text-gray-400 text-lg">Choose your application</p>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Voice Clone Studio Card */}
        <Link href="/voice-studio">
          <div className="group cursor-pointer">
            <div className="bg-gradient-to-br from-violet-900/50 to-purple-900/30 backdrop-blur-xl rounded-3xl border border-violet-500/30 p-8 hover:border-violet-500/70 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/20 h-full">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <Mic className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Voice Clone Studio</h2>
                <p className="text-gray-300 mb-6">
                  Record your voice in any language and synthesize it across 100+ target languages while maintaining your unique vocal characteristics.
                </p>
                <div className="space-y-2 text-sm text-violet-200 mb-6">
                  <p>✓ Real-time waveform visualization</p>
                  <p>✓ 25+ supported languages</p>
                  <p>✓ Sub-200ms synthesis</p>
                  <p>✓ Download-ready audio</p>
                </div>
                <button className="px-6 py-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all">
                  Launch Studio →
                </button>
              </div>
            </div>
          </div>
        </Link>

        {/* Weather Dashboard Card */}
        <Link href="/weather">
          <div className="group cursor-pointer">
            <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/30 backdrop-blur-xl rounded-3xl border border-blue-500/30 p-8 hover:border-blue-500/70 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 h-full">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <Cloud className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Weather Dashboard</h2>
                <p className="text-gray-300 mb-6">
                  Get real-time weather information for any city worldwide with detailed forecasts and beautiful visualizations.
                </p>
                <div className="space-y-2 text-sm text-blue-200 mb-6">
                  <p>✓ Real-time weather data</p>
                  <p>✓ 5-day forecast</p>
                  <p>✓ 195+ countries supported</p>
                  <p>✓ No API key required</p>
                </div>
                <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all">
                  Check Weather →
                </button>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Footer Info */}
      <div className="mt-16 text-center text-gray-500 text-sm">
        <p>Built with Next.js, React, TypeScript, and Tailwind CSS</p>
        <p className="mt-2">🎤 Voice Clone Studio • 🌤️ Weather Dashboard</p>
      </div>
    </main>
  );
}
