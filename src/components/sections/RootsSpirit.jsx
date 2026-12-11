import PairedButton from '../ui/PairedButton'
import { dualMarquee, contact } from '../../config/cafeConfig'

function MarqueeRow({ images, direction }) {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right'
  const doubled = [...images, ...images]
  return (
    <div className="marquee-row overflow-hidden">
      <div className={`flex gap-4 w-max ${trackClass}`}>
        {doubled.map((src, i) => (
          <div key={i} className="w-36 md:w-44 aspect-[3/4] rounded-xl overflow-hidden shrink-0">
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function RootsSpirit() {
  return (
    <section className="relative bg-[#2B1D14] py-20 overflow-hidden">
      <div className="mb-10">
        <MarqueeRow images={dualMarquee.topStrip} direction="left" />
      </div>

      <div className="text-center px-4 max-w-2xl mx-auto my-12">
        <h2 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-[#F4EFE6] leading-[0.92] mb-6">
          THE ROOTS RUHU
        </h2>
        <p className="text-sm md:text-base text-[#F4EFE6]/70 leading-relaxed font-editorial mb-8">
          Retro eşyalar, sararmış kitap rafları ve arkadaşlarla geçen kutu oyunu
          geceleri. Sınav haftası odaklanma seansları, ilk buluşmalar, uzun sohbetler —
          The Roots, Eskişehir'in gündelik hayatına sıcacık bir sığınak.
        </p>
        <PairedButton label="Instagram'da Keşfet" href={contact.instagramUrl} external variant="dark" />
      </div>

      <div>
        <MarqueeRow images={dualMarquee.bottomStrip} direction="right" />
      </div>
    </section>
  )
}
