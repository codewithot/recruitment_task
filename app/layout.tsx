import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Expert Listing Dashboard',
  description: 'Real estate listing dashboard built with Next.js and TypeScript',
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
