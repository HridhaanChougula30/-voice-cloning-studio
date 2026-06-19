import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './voice-studio.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Voice Clone Studio',
  description: 'Premium AI voice cloning with multi-language synthesis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}