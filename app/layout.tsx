import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Azure AI Foundry Chat',
  description: 'Chat with Azure AI Foundry',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

