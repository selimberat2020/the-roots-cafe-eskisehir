import { useEffect, useRef, useState } from 'react'
import PairedButton from '../ui/PairedButton'
import { heroScenes, heroWidget } from '../../config/cafeConfig'

const SCENE_DURATION = 7000

export default function Hero() {
  const [active, setActive] = useState(0)
  const [tick, setTick] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setActive((prev) => (prev + 1) % heroScenes.length)
      setTick((t) => t + 1)
    }, SCENE_DURATION)
    return () => clearTimeout(timerRef.current)
  }, [active])

  function selectScene(index) {
    setActive(index)
    setTick((t) => t + 1)
  }

  const scene = heroScenes[active]

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-[#1A110C]">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-coffee.mp4" type="video/mp4" />
      </video>

      {heroScenes.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: i === active && i !== 0 ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt={s.label}
            className="w-full h-full object-cover"
            style={{
              transform: i === active ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 7000ms linear',
            }}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1D14] via-[#1A110C]/45 to-[#1A110C]/60" />

      <div className="relative z-10 h-full min-h-screen flex flex-col justify-between px-4 md:px-10 pt-24 pb-6">
        <div className="flex-1 flex items-end">
          <div className="max-w-2xl pb-8">
            <h1
              key={scene.id + tick}
              className="font-display font-bold text-5xl md:text-7xl leading-[1.05] text-[#F4EFE6] mb-8"
              style={{ animation: 'fade-up 0.8s ease-out' }}
            >
              {scene.title}
              <br />
              <span className="font-accent text-[1.05em]">{scene.titleAccent}</span>
            </h1>
            <PairedButton label="Hikayemiz" href="#hikayemiz" variant="dark" />
          </div>
        </div>

        <div className="hidden lg:block absolute right-10 top-28 w-72">
          <div className="rounded-2xl overflow-hidden bg-[#1A110C]/70 border border-[#F4EFE6]/15 backdrop-blur-md">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#F4EFE6]/10">
              <span className="text-xs font-semibold tracking-wide text-[#F4EFE6] font-editorial">
                {heroWidget.signatureLabel}
              </span>
              <a href="#imza-menu" aria-label="İmza lezzetlere git" className="w-6 h-6 rounded-full border border-[#F4EFE6]/40 flex items-center justify-center text-[#F4EFE6] text-xs">
                →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-px bg-[#F4EFE6]/10">
              <div className="relative aspect-[3/4] bg-[#1A110C]">
                <img src={heroWidget.gardenCard.image} alt={heroWidget.gardenCard.title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute bottom-2 left-2 right-2 text-[11px] font-medium text-[#F4EFE6] leading-tight">
                  {heroWidget.gardenCard.title}
                </span>
              </div>
              <div className="relative aspect-[3/4] bg-[#F4ECE1]">
                <img src={heroWidget.dessertCard.image} alt={heroWidget.dessertCard.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                <span className="absolute bottom-2 left-2 right-2 text-[11px] font-medium text-[#F4EFE6] leading-tight">
                  {heroWidget.dessertCard.title}
                </span>
              </div>
            </div>
            <a
              href="#roots-testi"
              className="flex items-center gap-3 px-4 py-3 hover:bg-[#F4EFE6]/5 transition-colors"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" className="shrink-0 animate-spin-slow">
                <circle cx="16" cy="16" r="13" fill="none" stroke="#C83E2B" strokeWidth="2.5" strokeDasharray="20 10" />
                <circle cx="16" cy="16" r="13" fill="none" stroke="#F6C324" strokeWidth="2.5" strokeDasharray="12 40" strokeDashoffset="-20" />
                <circle cx="16" cy="16" r="13" fill="none" stroke="#2D8A3E" strokeWidth="2.5" strokeDasharray="8 60" strokeDashoffset="-40" />
              </svg>
              <span className="text-[11px] leading-tight text-[#F4EFE6]/90">
                {heroWidget.quizTeaser} <span className="text-[#F4EFE6]">→</span>
              </span>
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-8">
          <div className="grid grid-cols-3 max-w-xl gap-4 md:gap-6">
            {heroScenes.map((s, i) => (
              <button
                key={s.id}
                onClick={() => selectScene(i)}
                className="text-left group"
              >
                <div className="h-[2px] bg-[#F4EFE6]/20 mb-2 overflow-hidden rounded-full">
                  <div
                    key={i === active ? tick : `idle-${i}`}
                    className="h-full bg-[#F4EFE6] rounded-full"
                    style={{
                      width: i === active ? '100%' : i < active ? '100%' : '0%',
                      transition: i === active ? `width ${SCENE_DURATION}ms linear` : 'none',
                    }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-display ${i === active ? 'text-[#F4EFE6]' : 'text-[#F4EFE6]/40'}`}>
                    {s.id}
                  </span>
                  <span className={`text-xs font-editorial truncate ${i === active ? 'text-[#F4EFE6]' : 'text-[#F4EFE6]/40'}`}>
                    {s.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
      `}</style>
    </section>
  )
}
