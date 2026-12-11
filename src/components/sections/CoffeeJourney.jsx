import { useState } from 'react'
import PairedButton from '../ui/PairedButton'
import { coffeeJourneySteps } from '../../config/cafeConfig'

const STEP_ICONS = {
  cekirdek: (
    <path d="M12 2c3 3 3 7 0 10s-3 7 0 10M12 2c-3 3-3 7 0 10s3 7 0 10" strokeLinecap="round" />
  ),
  kavrum: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M8 8c1 2 1 3 0 5M16 8c-1 2-1 3 0 5" strokeLinecap="round" />
    </>
  ),
  demleme: (
    <path d="M6 4h12l-2 14a2 2 0 01-2 2h-4a2 2 0 01-2-2L6 4z" strokeLinecap="round" strokeLinejoin="round" />
  ),
  tadim: (
    <>
      <path d="M4 9h13a3 3 0 010 6h-1" strokeLinecap="round" />
      <path d="M4 9v7a3 3 0 003 3h6a3 3 0 003-3V9" strokeLinecap="round" />
      <path d="M8 3c0 1-1 1-1 2M12 3c0 1-1 1-1 2" strokeLinecap="round" />
    </>
  ),
}

export default function CoffeeJourney() {
  const [active, setActive] = useState(coffeeJourneySteps[0].key)
  const step = coffeeJourneySteps.find((s) => s.key === active) || coffeeJourneySteps[0]

  return (
    <section
      id="kahve-yolculugu"
      className="relative min-h-[85vh] bg-[#1A110C] flex flex-col items-center justify-center overflow-hidden px-4 py-24"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/journey-kavrum.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src="/videos/journey-coffee.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[#1A110C]/68" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A110C] via-transparent to-[#1A110C]" />

      <div className="relative z-10 text-center mb-14 md:mb-20">
        <span className="font-display font-bold text-xl md:text-2xl text-[#F4EFE6]/70 block mb-1">
          KAHVENİN
        </span>
        <span className="font-display font-extrabold uppercase text-5xl md:text-7xl text-[#F4EFE6] leading-[0.92]">
          YOLCULUĞU
        </span>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        <svg viewBox="0 0 800 200" className="w-full hidden md:block" aria-hidden="true">
          <path
            d="M 60,140 Q 220,20 400,140 T 740,60"
            fill="none"
            stroke="#F4EFE6"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        </svg>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-0 -mt-4 md:-mt-32">
          {coffeeJourneySteps.map((s) => {
            const isActive = s.key === active
            const high = s.wavePos === 'high'
            return (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={`group flex flex-col items-center gap-3 ${high ? 'md:-translate-y-6' : 'md:translate-y-6'}`}
              >
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'border-[#D4882A] bg-[#D4882A]/15 shadow-[0_0_30px_rgba(212,136,42,0.35)]'
                      : 'border-[#F4EFE6]/25 bg-[#1A110C]/40'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="30"
                    height="30"
                    fill="none"
                    stroke={isActive ? '#D4882A' : '#F4EFE6'}
                    strokeWidth="1.3"
                    opacity={isActive ? 1 : 0.6}
                  >
                    {STEP_ICONS[s.key]}
                  </svg>
                </div>
                <span className={`text-xs font-display tracking-wide ${isActive ? 'text-[#D4882A]' : 'text-[#F4EFE6]/60'}`}>
                  {s.id}. {s.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative z-10 max-w-xl text-center mt-12 min-h-[72px]">
        <p key={step.key} className="text-sm md:text-base text-[#F4EFE6]/80 leading-relaxed font-editorial" style={{ animation: 'fade-up 0.5s ease-out' }}>
          {step.text}
        </p>
      </div>

      <div className="relative z-10 mt-10">
        <PairedButton label="Demleme Barını Gör" href="#gizli-bahce" variant="dark" />
      </div>

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
