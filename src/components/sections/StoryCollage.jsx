import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PairedButton from '../ui/PairedButton'
import { heritageCollage, contact } from '../../config/cafeConfig'

gsap.registerPlugin(ScrollTrigger)

const LAYOUT = [
  { pos: 'left-[1%] top-[4%]', w: 'w-24 md:w-36', rotate: -6, z: 10 },
  { pos: 'left-[20%] top-[0%]', w: 'w-20 md:w-28', rotate: 4, z: 9 },
  { pos: 'right-[2%] top-[2%]', w: 'w-28 md:w-40', rotate: 5, z: 10 },
  { pos: 'left-1/2 -translate-x-1/2 top-[14%]', w: 'w-52 md:w-72', rotate: -2, z: 20, center: true },
  { pos: 'left-[4%] bottom-[18%]', w: 'w-24 md:w-36', rotate: 3, z: 9 },
  { pos: 'right-[18%] bottom-[22%]', w: 'w-20 md:w-28', rotate: -5, z: 9 },
  { pos: 'right-[1%] bottom-[2%]', w: 'w-28 md:w-40', rotate: 2, z: 10 },
  { pos: 'left-[26%] bottom-[0%]', w: 'w-24 md:w-32', rotate: -3, z: 9 },
  { pos: 'right-[36%] top-[30%]', w: 'w-20 md:w-28', rotate: 5, z: 8 },
]

export default function StoryCollage() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const photos = sectionRef.current.querySelectorAll('[data-parallax]')
      photos.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -36 : 36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      const line = sectionRef.current.querySelector('[data-branch]')
      if (line) {
        const len = line.getTotalLength()
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(line, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: true,
          },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="hikayemiz" ref={sectionRef} className="relative bg-[#2B1D14] py-24 md:py-32 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="storyGlow" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#D4882A" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#D4882A" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#D4882A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1200" height="800" fill="url(#storyGlow)" />
        {[100, 190, 280, 370, 460, 550].map((r) => (
          <circle key={r} cx="600" cy="400" r={r} fill="none" stroke="#F4EFE6" strokeOpacity="0.06" />
        ))}
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <line
            key={a}
            x1="600"
            y1="400"
            x2={600 + 560 * Math.cos((a * Math.PI) / 180)}
            y2={400 + 560 * Math.sin((a * Math.PI) / 180)}
            stroke="#F4EFE6"
            strokeOpacity="0.045"
          />
        ))}
        <path
          data-branch
          d="M40,760 C160,700 180,620 140,560 C100,500 180,460 220,500 M140,560 C180,540 200,490 180,450 M40,760 C160,700 180,620 140,560"
          fill="none"
          stroke="#8FAE7D"
          strokeWidth="2"
          strokeOpacity="0.4"
        />
        <path
          d="M1160,40 C1040,100 1020,180 1060,240 C1100,300 1020,340 980,300 M1060,240 C1020,260 1000,310 1020,350"
          fill="none"
          stroke="#8FAE7D"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
      </svg>

      <div className="relative z-10 text-center px-4 mb-16">
        <h2 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-[#F4EFE6] leading-[0.92] tracking-[-0.02em]">
          KÖKLERİNDEN BESLENEN<br /><span className="font-accent italic font-normal normal-case text-[#D4882A]">sıcak bir</span><br />KAHVE DURAĞI
        </h2>
        <div className="flex justify-center mt-8 mb-6">
          <PairedButton label="Mekanı Keşfet" href="#gizli-bahce" variant="dark" />
        </div>
        <p className="max-w-xl mx-auto text-sm md:text-base text-[#F4EFE6]/70 leading-relaxed font-editorial">
          Çekirdeğin doğallığı burada hiç gizlenmez: taze kavrum kokusu kapıdan içeri
          adım attığınız anda karşılar sizi. Retro dokunuşlar, eski bir radyo, ahşabın
          sıcaklığı — zaman burada biraz daha yavaş akar, sohbetler arkadaşlarla
          gece yarısına kadar sürer.
        </p>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto h-[460px] md:h-[560px] px-4">
        {heritageCollage.map((item, i) => {
          const layout = LAYOUT[i] ?? LAYOUT[LAYOUT.length - 1]
          return (
            <div
              key={item.id}
              data-parallax
              className={`absolute ${layout.pos} ${layout.w} bg-white p-2 pb-5 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,136,42,0.45)] cursor-default`}
              style={{ transform: `rotate(${layout.rotate}deg)`, zIndex: layout.z }}
            >
              <img
                src={item.image}
                alt={item.label}
                className={`w-full object-cover ${layout.center ? 'aspect-[4/5]' : 'aspect-square'}`}
              />
              <span className="block mt-2 text-center text-[10px] md:text-[11px] text-[#2B1D14]/70 font-editorial tracking-wide">
                {item.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="relative z-10 flex justify-center mt-10">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#F4EFE6]/50 font-editorial">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C83E2B]" />
          {contact.addressFull.split(',')[0]} · {contact.coordinates}
        </span>
      </div>
    </section>
  )
}
