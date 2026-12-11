import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import PairedButton from '../ui/PairedButton'
import { quiz, contact } from '../../config/cafeConfig'

const GALLERY_LAYOUT = [
  // front — sharp, vivid (8)
  { style: { left: '2%', top: '6%' }, w: 130, front: true, duration: 5.2, delay: 0 },
  { style: { right: '3%', top: '4%' }, w: 150, front: true, duration: 6.1, delay: 0.6 },
  { style: { left: '12%', top: '62%' }, w: 110, front: true, duration: 4.6, delay: 1.1 },
  { style: { right: '10%', top: '58%' }, w: 140, front: true, duration: 5.8, delay: 0.3 },
  { style: { left: '24%', top: '82%' }, w: 100, front: true, duration: 6.6, delay: 1.6 },
  { style: { right: '22%', top: '80%' }, w: 115, front: true, duration: 4.9, delay: 0.9 },
  { style: { left: '4%', top: '38%' }, w: 95, front: true, duration: 5.4, delay: 1.9 },
  { style: { right: '4%', top: '34%' }, w: 105, front: true, duration: 6.3, delay: 0.2 },
  // back — softer, smaller (6)
  { style: { left: '19%', top: '18%' }, w: 80, front: false, duration: 7.0, delay: 1.3 },
  { style: { right: '18%', top: '20%' }, w: 76, front: false, duration: 5.6, delay: 0.5 },
  { style: { left: '34%', top: '6%' }, w: 70, front: false, duration: 6.4, delay: 1.8 },
  { style: { right: '34%', top: '8%' }, w: 72, front: false, duration: 4.8, delay: 1.0 },
  { style: { left: '8%', top: '86%' }, w: 68, front: false, duration: 6.9, delay: 0.7 },
  { style: { right: '7%', top: '88%' }, w: 74, front: false, duration: 5.1, delay: 1.4 },
]

function emptyScores() {
  return { calm: 0, social: 0, night: 0, purist: 0, indulgent: 0 }
}

function SensoryBar({ label, value, color, animate }) {
  const barRef = useRef(null)
  useEffect(() => {
    if (!animate) return
    gsap.fromTo(barRef.current, { width: '0%' }, { width: `${value}%`, duration: 1.1, ease: 'power2.out', delay: 0.15 })
  }, [animate, value])
  return (
    <div className="mb-3">
      <div className="flex justify-between text-[11px] font-editorial text-[#1E1611]/60 mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1E1611]/10 overflow-hidden">
        <div ref={barRef} className="h-full rounded-full" style={{ backgroundColor: color, width: 0 }} />
      </div>
    </div>
  )
}

export default function RootsQuiz() {
  const sectionRef = useRef(null)
  const galleryRefs = useRef([])
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState(emptyScores())
  const [resultKey, setResultKey] = useState(null)
  const [hoverLabel, setHoverLabel] = useState(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const quickSetters = galleryRefs.current.map((ref) => {
      if (!ref) return null
      return { x: gsap.quickTo(ref, 'x', { duration: 0.7, ease: 'power3.out' }), y: gsap.quickTo(ref, 'y', { duration: 0.7, ease: 'power3.out' }) }
    })

    function onMove(e) {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      quickSetters.forEach((qs, i) => {
        if (!qs) return
        const depth = GALLERY_LAYOUT[i].front ? 14 : 7
        qs.x(nx * depth)
        qs.y(ny * depth)
      })
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  function startQuiz() {
    setStep(0)
    setScores(emptyScores())
    setResultKey(null)
    setOpen(true)
  }

  function answer(option) {
    const next = { ...scores }
    Object.entries(option.weight).forEach(([k, v]) => {
      next[k] = (next[k] || 0) + v
    })
    setScores(next)

    if (step + 1 < quiz.questions.length) {
      setStep(step + 1)
    } else {
      const mood = ['calm', 'social', 'night'].sort((a, b) => next[b] - next[a])[0]
      const variant = next.indulgent > next.purist ? 'indulgent' : 'purist'
      setResultKey(`${mood}-${variant}`)
    }
  }

  function retry() {
    setStep(0)
    setScores(emptyScores())
    setResultKey(null)
  }

  const result = resultKey ? quiz.results[resultKey] : null
  const question = quiz.questions[step]
  const progress = result ? 100 : Math.round(((step + (open ? 0.15 : 0)) / quiz.questions.length) * 100)

  return (
    <section
      id="roots-testi"
      ref={sectionRef}
      className="paper-noise relative min-h-[90vh] bg-[#F4ECE1] text-[#1E1611] overflow-hidden flex items-center justify-center py-24"
    >
      {quiz.floatingGallery.map((item, i) => {
        const layout = GALLERY_LAYOUT[i]
        if (!layout) return null
        return (
          <div
            key={i}
            ref={(el) => (galleryRefs.current[i] = el)}
            className="absolute hidden md:block cursor-pointer group/float"
            style={{ ...layout.style, width: layout.w, zIndex: layout.front ? 20 : 5 }}
            onMouseEnter={() => setHoverLabel(item.label)}
            onMouseLeave={() => setHoverLabel((l) => (l === item.label ? null : l))}
          >
            <div
              className={`relative aspect-[3/4] overflow-hidden shadow-lg transition-transform duration-300 group-hover/float:scale-110 group-hover/float:z-30 ${
                layout.front ? 'rounded-2xl shadow-xl' : 'rounded-xl opacity-85'
              }`}
              style={{
                animation: `float-bob ${layout.duration}s ease-in-out ${layout.delay}s infinite`,
                filter: layout.front ? 'none' : 'blur(1px)',
              }}
            >
              <img src={item.image} alt={item.label} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/0 group-hover/float:from-black/50 transition-colors" />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-editorial text-white opacity-0 group-hover/float:opacity-100 transition-opacity leading-tight">
                {item.label}
              </span>
            </div>
          </div>
        )
      })}

      <div className="relative z-10 text-center px-4 max-w-lg">
        <div className="flex justify-center mb-3">
          <svg width="44" height="44" viewBox="0 0 44 44" className="animate-spin-slow">
            <circle cx="22" cy="22" r="18" fill="none" stroke="#C83E2B" strokeWidth="2" strokeDasharray="28 14" />
            <circle cx="22" cy="22" r="18" fill="none" stroke="#F6C324" strokeWidth="2" strokeDasharray="16 56" strokeDashoffset="-28" />
            <circle cx="22" cy="22" r="18" fill="none" stroke="#2D8A3E" strokeWidth="2" strokeDasharray="10 70" strokeDashoffset="-56" />
            <g transform="translate(22,22)" stroke="#1E1611" strokeWidth="1.4" fill="none" strokeLinecap="round">
              <path d="M-5,-2h10l-1,7a2 2 0 01-2 2h-4a2 2 0 01-2-2z" />
              <path d="M5,0c2,0 3,1 3,3s-1,3-3,2" />
            </g>
          </svg>
        </div>
        <span className="text-xs font-semibold tracking-widest text-[#C83E2B] font-editorial">
          {quiz.eyebrow}
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight mt-3 mb-4">
          Senin kahve &amp; tatlı <span className="font-accent text-[1.1em]">profilin</span> hangisi?
        </h2>
        <p className="text-sm text-[#1E1611]/70 font-editorial mb-5">{quiz.subtitle}</p>
        <div className="flex justify-center gap-2 flex-wrap mb-8">
          {quiz.previewPills.map((pill) => (
            <span key={pill} className="text-[11px] font-editorial bg-[#1E1611]/5 border border-[#1E1611]/10 rounded-full px-3 py-1.5">
              {pill}
            </span>
          ))}
        </div>
        <div className="flex justify-center">
          <div className="relative inline-block">
            <span className="absolute inset-0 rounded-full animate-ping-slow bg-[#F6C324]/50 pointer-events-none" />
            <PairedButton label={quiz.startLabel} onClick={startQuiz} variant="quiz" />
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#1A110C]/70">
          <div className="relative w-full max-w-lg bg-[#F4ECE1] text-[#1E1611] rounded-2xl p-6 md:p-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpen(false)}
              aria-label="Testi kapat"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1E1611]/10 flex items-center justify-center text-lg"
            >
              ×
            </button>

            <div className="h-1 rounded-full bg-[#1E1611]/10 overflow-hidden mb-6">
              <div
                className="h-full rounded-full bg-[#C83E2B] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {!result && question && (
              <div key={step} style={{ animation: 'fade-up 0.4s ease-out' }}>
                <span className="text-xs font-semibold tracking-widest text-[#1E1611]/50 font-editorial">
                  {question.group?.toUpperCase()} · SORU {step + 1} / {quiz.questions.length}
                </span>
                <h3 className="font-display font-bold text-xl md:text-2xl mt-3 mb-6 leading-snug">
                  {question.text}
                </h3>
                <div className="flex flex-col gap-3">
                  {question.options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => answer(opt)}
                      className="text-left rounded-xl border border-[#1E1611]/15 px-5 py-4 text-sm font-editorial hover:border-[#C83E2B] hover:bg-[#C83E2B]/5 transition-colors"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {result && (
              <div style={{ animation: 'fade-up 0.4s ease-out' }}>
                <span className="text-xs font-semibold tracking-widest text-[#1E1611]/50 font-editorial">
                  SENİN PROFİLİN
                </span>
                <h3 className="font-display font-extrabold uppercase text-3xl mb-4">{result.profile}</h3>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div>
                    <div className="aspect-square rounded-xl overflow-hidden mb-1.5">
                      <img src={result.coffeeImage} alt={result.coffee} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[11px] font-editorial text-[#1E1611]/70">☕ {result.coffee}</span>
                  </div>
                  <div>
                    <div className="aspect-square rounded-xl overflow-hidden mb-1.5">
                      <img src={result.dessertImage} alt={result.dessert} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[11px] font-editorial text-[#1E1611]/70">🍰 {result.dessert}</span>
                  </div>
                </div>

                <div className="mb-5">
                  <SensoryBar label="Yoğunluk" value={result.sensory.intensity} color="#C83E2B" animate={!!result} />
                  <SensoryBar label="Tatlılık" value={result.sensory.sweetness} color="#D4882A" animate={!!result} />
                  <SensoryBar label="Ferahlık" value={result.sensory.freshness} color="#2D8A3E" animate={!!result} />
                </div>

                <p className="text-xs uppercase tracking-wide text-[#1E1611]/40 font-editorial mb-1">Barista Tavsiyesi</p>
                <p className="text-sm text-[#1E1611]/70 font-editorial mb-8">{result.note}</p>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={retry}
                    className="rounded-full border border-[#1E1611]/20 px-5 py-3 text-sm font-medium font-editorial hover:bg-[#1E1611]/5 transition-colors"
                  >
                    {quiz.retryLabel}
                  </button>
                  <a
                    href={`${contact.whatsappUrl}%20Roots%20Testi%20sonucum%3A%20${encodeURIComponent(result.profile)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#2B1D14] text-[#F4EFE6] px-5 py-3 text-sm font-medium font-editorial"
                  >
                    {quiz.shareLabel}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {hoverLabel && (
        <div className="hidden" aria-hidden="true">{hoverLabel}</div>
      )}

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float-bob {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(1.5deg); }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.6; }
          75%, 100% { transform: scale(1.7); opacity: 0; }
        }
        .animate-ping-slow { animation: ping-slow 2.2s cubic-bezier(0,0,0.2,1) infinite; }
      `}</style>
    </section>
  )
}
