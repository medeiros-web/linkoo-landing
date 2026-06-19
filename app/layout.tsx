import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Linkoo - Sistema de Atendimento Inteligente',
  description: 'Instale o Linkoo na sua VPS em minutos. Sistema completo de atendimento via WhatsApp com backend Node.js, PostgreSQL e painel web.',
  openGraph: {
    title: 'Linkoo - Sistema de Atendimento Inteligente',
    description: 'Instale o Linkoo na sua VPS em minutos.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: "'Segoe UI', sans-serif", background: '#0d0d0d', color: '#fff' }}>
        {children}
      </body>
    </html>
  )
}
