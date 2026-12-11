import PairedButton from '../ui/PairedButton'
import { cultureSpaces, contact } from '../../config/cafeConfig'

export default function CultureSplit() {
  return (
    <section id="gizli-bahce" className="paper-noise relative bg-[#F4ECE1] text-[#1E1611]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[320px_1px_1fr] gap-x-10 px-4 md:px-10 py-24">
        <div className="md:sticky md:top-28 md:self-start mb-12 md:mb-0">
          <span className="font-display font-bold text-3xl md:text-4xl block leading-tight">
            The Roots
          </span>
          <span className="font-display font-bold text-3xl md:text-4xl block leading-tight mb-6">
            Kültürü
          </span>
          <p className="text-sm leading-relaxed text-[#1E1611]/70 font-editorial max-w-xs">
            Eskişehir'de sıradan bir zincir kafe değiliz. Vintage eşyalarımız,
            ferah avlumuz ve gece yarısına kadar süren sohbet kültürümüzle,
            şehrin hızından bir adım uzakta duruyoruz.
          </p>
        </div>

        <div className="hidden md:block bg-[#1E1611]/10" />

        <div className="divide-y divide-[#1E1611]/10">
          {cultureSpaces.map((space, i) => (
            <div key={space.id} className={`grid md:grid-cols-2 gap-6 items-center ${i === 0 ? 'pb-10' : 'py-10'}`}>
              <div className="order-2 md:order-1">
                <h3 className="font-display font-extrabold uppercase text-2xl md:text-3xl mb-4 leading-tight">
                  {space.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#1E1611]/70 font-editorial mb-6">
                  {space.text}
                </p>
                <PairedButton
                  label={space.buttonLabel}
                  href={space.buttonHref || contact.whatsappUrl}
                  external={!space.buttonHref}
                  variant="light"
                />
              </div>
              <div className="order-1 md:order-2 aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden">
                <img src={space.image} alt={space.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
