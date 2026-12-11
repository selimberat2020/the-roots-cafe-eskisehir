import { Fragment, useEffect, useRef, useState } from 'react'
import { navLinks, contact } from '../../config/cafeConfig'

function RootsLogo({ className = '' }) {
  return (
    <img
      src="/images/roots-logo.jpeg"
      alt="The Roots Cafe"
      className={`rounded-full object-cover border-2 border-[#F4EFE6] shadow-lg ${className}`}
    />
  )
}

function AmbientToggle() {
  const [on, setOn] = useState(false)
  const ctxRef = useRef(null)
  const nodesRef = useRef(null)

  useEffect(() => {
    return () => {
      nodesRef.current?.stop?.()
      ctxRef.current?.close?.()
    }
  }, [])

  function toggle() {
    if (!on) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()
      const bufferSize = 2 * ctx.sampleRate
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const output = noiseBuffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) output[i] = (Math.random() * 2 - 1) * 0.5

      const noise = ctx.createBufferSource()
      noise.buffer = noiseBuffer
      noise.loop = true

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 500

      const gain = ctx.createGain()
      gain.gain.value = 0.05

      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      noise.start()

      ctxRef.current = ctx
      nodesRef.current = { stop: () => noise.stop() }
      setOn(true)
    } else {
      nodesRef.current?.stop?.()
      ctxRef.current?.close?.()
      ctxRef.current = null
      nodesRef.current = null
      setOn(false)
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label="Kafe atmosfer sesini aç/kapat"
      className="relative w-8 h-8 flex items-center justify-center rounded-full border border-[#F4EFE6]/25 text-[#F4EFE6] hover:border-[#F4EFE6]/60 transition-colors"
    >
      <div className="flex items-end gap-[2px] h-3.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-[2px] bg-[#F4EFE6] rounded-full"
            style={{
              height: on ? undefined : '4px',
              animation: on ? `sound-bar 0.8s ease-in-out ${i * 0.15}s infinite alternate` : 'none',
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes sound-bar {
          from { height: 3px; }
          to { height: 14px; }
        }
      `}</style>
    </button>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Fragment>
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-[#1A110C]/80 backdrop-blur-md border-b border-[#F4EFE6]/10">
      <div className="relative max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
        <div className="hidden md:flex items-center gap-6">
          <AmbientToggle />
          {navLinks.left.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-wider text-[#F4EFE6]/85 hover:text-[#F4EFE6] transition-colors font-editorial"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="md:hidden flex items-center gap-3">
          <AmbientToggle />
        </div>

        <a
          href="#hero"
          className="absolute left-1/2 top-3 -translate-x-1/2 drop-shadow-lg"
          aria-label="Başa dön"
        >
          <RootsLogo className="w-16 h-16 md:w-20 md:h-20" />
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.right.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold tracking-wider text-[#F4EFE6]/85 hover:text-[#F4EFE6] transition-colors font-editorial"
            >
              {link.label}
            </a>
          ))}
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#F4EFE6] hover:bg-white font-bold text-xs tracking-wider px-4 py-2 transition"
            style={{ color: '#1A110C' }}
          >
            WHATSAPP
          </a>
        </div>

        <button
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMenuOpen(true)}
          aria-label="Menüyü aç"
        >
          <span className="w-6 h-[1.5px] bg-[#F4EFE6]" />
          <span className="w-6 h-[1.5px] bg-[#F4EFE6]" />
        </button>
      </div>
    </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#1A110C] flex flex-col">
          <div className="flex justify-between items-center h-16 px-4 border-b border-[#F4EFE6]/10">
            <RootsLogo className="w-12 h-12" />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Menüyü kapat"
              className="w-9 h-9 flex items-center justify-center text-[#F4EFE6] text-2xl"
            >
              ×
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {[...navLinks.left, ...navLinks.right].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-display uppercase tracking-wide text-[#F4EFE6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 rounded-full bg-[#C83E2B] text-[#F4EFE6] text-sm font-semibold tracking-wider px-6 py-3"
            >
              WHATSAPP'TAN YAZ
            </a>
          </nav>
        </div>
      )}
    </Fragment>
  )
}
