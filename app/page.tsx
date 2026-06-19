export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
        padding: '80px 24px',
        textAlign: 'center',
        borderBottom: '1px solid #1e3a5f',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 4,
            marginBottom: 16,
          }}>
            LINKOO SYSTEM
          </div>

          <pre style={{
            fontFamily: 'monospace',
            fontSize: 'clamp(10px, 2vw, 16px)',
            color: '#00c6ff',
            lineHeight: 1.3,
            margin: '0 auto 32px',
            display: 'block',
            overflowX: 'auto',
          }}>{`██╗     ██╗███╗   ██╗██╗  ██╗ ██████╗  ██████╗
██║     ██║████╗  ██║██║ ██╔╝██╔═══██╗██╔═══██╗
██║     ██║██╔██╗ ██║█████╔╝ ██║   ██║██║  ███║
██║     ██║██║╚██╗██║██╔═██╗ ██║   ██║██║   ██║
███████╗██║██║ ╚████║██║  ██╗╚██████╔╝╚██████╔╝
╚══════╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝ ╚═════╝  ╚═════╝`}</pre>

          <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.2 }}>
            Atendimento Inteligente via{' '}
            <span style={{ color: '#25D366' }}>WhatsApp</span>
          </h1>
          <p style={{ fontSize: 18, color: '#a0aec0', marginBottom: 40, lineHeight: 1.7 }}>
            Instale o Linkoo na sua VPS em minutos com nosso auto-instalador.
            Backend Node.js + PostgreSQL + Redis + PM2 + SSL automático.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/medeiros-web/linkoo-install"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
                color: '#fff',
                padding: '14px 32px',
                borderRadius: 8,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              ⬇ Baixar Instalador
            </a>
            <a
              href="#como-instalar"
              style={{
                border: '1px solid #0072ff',
                color: '#00c6ff',
                padding: '14px 32px',
                borderRadius: 8,
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Ver Documentação
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '72px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 700, marginBottom: 48, color: '#fff' }}>
            Tudo que você precisa, pronto em minutos
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}>
            {[
              { icon: '⚡', title: 'Instalação Automatizada', desc: 'Um único script configura todo o ambiente: Node.js 20, PostgreSQL 17, Redis, PM2 e proxy reverso.' },
              { icon: '🔒', title: 'SSL Automático', desc: 'Certbot integrado para emissão de certificados Let\'s Encrypt via Nginx ou Traefik.' },
              { icon: '📱', title: 'WhatsApp Multi-dispositivo', desc: 'Conexão com múltiplos números via API oficial ou QR Code sem custo adicional.' },
              { icon: '🤖', title: 'Automação e Chatbots', desc: 'Crie fluxos de atendimento automático, filas, etiquetas e muito mais.' },
              { icon: '🔄', title: 'Atualização com 1 Comando', desc: 'Backup automático do banco + atualização de backend e frontend sem downtime.' },
              { icon: '📊', title: 'Painel Completo', desc: 'Dashboard com relatórios de atendimento, tempo de resposta e métricas em tempo real.' },
            ].map((f) => (
              <div key={f.title} style={{
                background: '#111827',
                border: '1px solid #1e3a5f',
                borderRadius: 12,
                padding: 28,
              }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#e2e8f0' }}>{f.title}</h3>
                <p style={{ color: '#718096', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section style={{ padding: '64px 24px', background: '#111827', borderTop: '1px solid #1e3a5f' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 40 }}>Stack Tecnológica</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            {['Node.js 20', 'TypeScript', 'React 18', 'PostgreSQL 17', 'Redis', 'PM2', 'Nginx', 'Traefik', 'Docker-ready', "Let's Encrypt", 'WhatsApp API', 'Sequelize'].map((t) => (
              <span key={t} style={{
                background: '#1a2744',
                border: '1px solid #2d4a8a',
                borderRadius: 20,
                padding: '6px 16px',
                fontSize: 14,
                color: '#90cdf4',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Como Instalar */}
      <section id="como-instalar" style={{ padding: '72px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>
            Como Instalar
          </h2>
          <p style={{ color: '#718096', textAlign: 'center', marginBottom: 48 }}>
            Compatível com Ubuntu 20.04 e 22.04 LTS (x86_64 e ARM64)
          </p>

          {[
            {
              step: '01',
              title: 'Clone o instalador na sua VPS',
              code: `sudo apt install -y git && \\
git clone https://github.com/medeiros-web/linkoo-install.git && \\
sudo chmod -R 777 linkoo-install && \\
cd linkoo-install`,
            },
            {
              step: '02',
              title: 'Execute o instalador como root',
              code: `sudo ./instalador_single.sh`,
            },
            {
              step: '03',
              title: 'Para atualizar depois',
              code: `cd /root/linkoo-install && git pull && sudo ./atualizador_remoto.sh`,
            },
          ].map((item) => (
            <div key={item.step} style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span style={{
                  background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
                  borderRadius: '50%',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 14,
                  flexShrink: 0,
                }}>{item.step}</span>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{item.title}</h3>
              </div>
              <pre style={{
                background: '#0f172a',
                border: '1px solid #1e3a5f',
                borderRadius: 8,
                padding: '16px 20px',
                overflowX: 'auto',
                fontSize: 14,
                color: '#7dd3fc',
                margin: 0,
                lineHeight: 1.6,
              }}>{item.code}</pre>
            </div>
          ))}
        </div>
      </section>

      {/* Requisitos */}
      <section style={{ padding: '64px 24px', background: '#111827', borderTop: '1px solid #1e3a5f' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>Requisitos Mínimos</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
          }}>
            {[
              { label: 'Sistema', value: 'Ubuntu 20.04+' },
              { label: 'CPU', value: '2 vCPUs' },
              { label: 'RAM', value: '4 GB' },
              { label: 'Disco', value: '40 GB SSD' },
              { label: 'Acesso', value: 'Root' },
              { label: 'DNS', value: 'Apontado para VPS' },
            ].map((r) => (
              <div key={r.label} style={{
                background: '#0d0d0d',
                border: '1px solid #1e3a5f',
                borderRadius: 8,
                padding: 20,
              }}>
                <div style={{ color: '#718096', fontSize: 13, marginBottom: 4 }}>{r.label}</div>
                <div style={{ fontWeight: 700, fontSize: 16, color: '#e2e8f0' }}>{r.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 24px',
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
        textAlign: 'center',
        borderTop: '1px solid #1e3a5f',
      }}>
        <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
          Pronto para instalar o Linkoo?
        </h2>
        <p style={{ color: '#a0aec0', fontSize: 18, marginBottom: 40 }}>
          Acesse o repositório, clone e execute. É só isso.
        </p>
        <a
          href="https://github.com/medeiros-web/linkoo-install"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: 'linear-gradient(90deg, #00c6ff, #0072ff)',
            color: '#fff',
            padding: '16px 40px',
            borderRadius: 8,
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          Acessar Repositório no GitHub →
        </a>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '24px',
        textAlign: 'center',
        borderTop: '1px solid #1e3a5f',
        color: '#4a5568',
        fontSize: 14,
      }}>
        © {new Date().getFullYear()} Linkoo System — Todos os direitos reservados.
      </footer>
    </main>
  )
}
