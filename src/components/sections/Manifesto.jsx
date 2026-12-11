import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PairedButton from '../ui/PairedButton'
import { heritageCollage } from '../../config/cafeConfig'

gsap.registerPlugin(ScrollTrigger)

export default function Manifesto() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = sectionRef.current.querySelectorAll('.botanical-path')
      paths.forEach((path) => {
        const length = path.getTotalLength()
        path.style.strokeDasharray = length
        path.style.strokeDashoffset = length
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0E2216] min-h-[80vh] flex items-center justify-center overflow-hidden py-24 px-4"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#2F5E42" fill="none" strokeWidth="1.2" opacity="0.55">
          {/* main horizontal root network */}
          <path className="botanical-path" d="M0,450 C150,380 200,520 350,450 S550,350 650,450 S850,550 1000,450 1100,380 1200,450" />
          {/* left root descending into branches */}
          <path className="botanical-path" d="M100,900 C200,700 180,500 280,350 C320,290 300,200 350,100" />
          <path className="botanical-path" d="M280,350 C230,330 190,340 150,300" />
          <path className="botanical-path" d="M300,200 C260,180 230,190 200,160" />
          <path className="botanical-path" d="M320,290 C360,270 400,280 430,250" />
          {/* left coffee leaves */}
          <path className="botanical-path" d="M150,300 C130,280 130,250 150,235 C170,250 170,280 150,300 Z" />
          <path className="botanical-path" d="M200,160 C182,142 182,115 200,100 C218,115 218,142 200,160 Z" />
          {/* left coffee-cherry cluster */}
          <circle className="botanical-path" cx="430" cy="250" r="9" />
          <circle className="botanical-path" cx="448" cy="262" r="7" />
          <circle className="botanical-path" cx="414" cy="266" r="6" />

          {/* right root descending into branches (mirrored) */}
          <path className="botanical-path" d="M1100,900 C1000,700 1020,500 920,350 C880,290 900,200 850,100" />
          <path className="botanical-path" d="M920,350 C970,330 1010,340 1050,300" />
          <path className="botanical-path" d="M900,200 C940,180 970,190 1000,160" />
          <path className="botanical-path" d="M880,290 C840,270 800,280 770,250" />
          <path className="botanical-path" d="M1050,300 C1070,280 1070,250 1050,235 C1030,250 1030,280 1050,300 Z" />
          <path className="botanical-path" d="M1000,160 C1018,142 1018,115 1000,100 C982,115 982,142 1000,160 Z" />
          <circle className="botanical-path" cx="770" cy="250" r="9" />
          <circle className="botanical-path" cx="752" cy="262" r="7" />
          <circle className="botanical-path" cx="786" cy="266" r="6" />

          {/* central vertical root + leaves */}
          <path className="botanical-path" d="M600,900 C600,750 650,650 600,550 C560,470 640,420 600,340" />
          <path className="botanical-path" d="M600,550 C630,535 655,545 675,525" />
          <path className="botanical-path" d="M600,550 C570,535 545,545 525,525" />

          {/* circular seal motifs */}
          <circle className="botanical-path" cx="600" cy="300" r="40" />
          <circle className="botanical-path" cx="600" cy="300" r="56" strokeDasharray="2 6" />
          <circle className="botanical-path" cx="150" cy="650" r="26" />
          <circle className="botanical-path" cx="1050" cy="650" r="26" />
        </g>
      </svg>

      <div className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 w-24 aspect-square rounded-lg overflow-hidden opacity-60">
        <img src={heritageCollage[2].image} alt="" className="w-full h-full object-cover grayscale" />
      </div>
      <div className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 w-24 aspect-square rounded-lg overflow-hidden opacity-60">
        <img src={heritageCollage[6].image} alt="" className="w-full h-full object-cover grayscale" />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        <h2 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-[#F4EFE6] leading-[0.92] mb-8">
          KÖKLERİNE BAĞLI,<br />SICAK VE SAMİMİ<br />BİR DURAK
        </h2>
        <PairedButton label="Bize Ulaş" href="#iletisim" variant="dark" />
      </div>
    </section>
  )
}
