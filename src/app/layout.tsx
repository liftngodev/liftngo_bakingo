import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bakingo Logistics — Quotation Tool',
  description: 'B2B logistics fare calculator and quotation generator for 3-Wheeler and 4-Wheeler vehicles',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
