import { useState } from 'react'
import PairedButton from '../ui/PairedButton'
import { journalCards } from '../../config/cafeConfig'

export default function Journal() {
  const [active, setActive] = useState(null)

  return (
    <section className="paper-noise relative bg-[#F4ECE1] text-[#1E1611] border-t border-[#1E1611]/10">
      <div className="max-w-6xl mx-auto px-4 md:px-10 py-24 grid md:grid-cols-[240px_1fr] gap-10">
        <div>
          <h2 className="font-display font-bold text-3xl leading-tight mb-4">
            The Roots<br />Günlüğü
          </h2>
          <p className="text-sm text-[#1E1611]/70 font-editorial mb-6">
            Mekanımızdan, lezzetlerimizden ve Eskişehir'deki hayatımızdan notlar.
          </p>
          <PairedButton label="Tüm Hikayeler" href="#" variant="light" onClick={(e) => e.preventDefault()} />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {journalCards.map((card, i) => (
            <button
              key={card.id}
              onClick={() => setActive(card)}
              className={`text-left group ${i === 1 ? 'md:mt-14' : ''}`}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-[11px] uppercase tracking-wide text-[#1E1611]/50 font-editorial block mb-2">
                {card.category}
              </span>
              <h3 className="font-editorial font-medium text-lg leading-snug">{card.title}</h3>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#1A110C]/70">
          <div className="relative w-full max-w-xl bg-[#F4ECE1] text-[#1E1611] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActive(null)}
              aria-label="Kapat"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1E1611]/10 flex items-center justify-center text-lg z-10"
            >
              ×
            </button>
            <div className="aspect-[16/9]">
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 md:p-8">
              <span className="text-[11px] uppercase tracking-wide text-[#1E1611]/50 font-editorial block mb-2">
                {active.category}
              </span>
              <h3 className="font-display font-extrabold uppercase text-2xl mb-4 leading-tight">{active.title}</h3>
              <p className="text-sm leading-relaxed text-[#1E1611]/80 font-editorial">{active.body}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
