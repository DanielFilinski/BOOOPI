import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Инвалид и среда | Брестское областное общественное объединение',
  description: 'БОООПИ "Инвалид и среда" - общественное объединение помощи инвалидам. Программы реабилитации, Инклюзивный центр, проекты ЗОЖ.',
  keywords: ['инвалиды', 'реабилитация', 'Брест', 'ЗОЖ', 'инклюзивный центр'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

