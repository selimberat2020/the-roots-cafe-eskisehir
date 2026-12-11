import { useState } from 'react'
import { signatureColorCards, contact } from '../../config/cafeConfig'

export default function SignatureFlavors() {
  const [active, setActive] = useState(null)

  return (
    <section id="imza-menu" className="relative bg-[#2B1D14] pt-20 pb-24">
      <div className="px-4 md:px-10 mb-10">
        <span className="text-xs font-semibold tracking-widest text-[#F4EFE6]/60 font-editorial">İMZA MENÜ</span>
        <h2 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-[#F4EFE6] leading-[0.92] mt-2">
          Butik Lezzet<br />Vitrinimiz
        </h2>
      </div>

      <div className="flex gap-4 md:gap-6 overflow-x-auto px-4 md:px-10 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:h-1.5">
        {signatureColorCards.map((card) => (
          <button
            key={card.id}
            onClick={() => setActive(card)}
            className="group relative shrink-0 w-[240px] md:w-[280px] aspect-[3/4] rounded-2xl overflow-hidden snap-start text-left transition-transform duration-300 hover:-translate-y-2 ring-2 ring-offset-0"
            style={{ backgroundColor: card.color, boxShadow: `0 0 0 2px ${card.color}` }}
          >
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
            <div
              className="absolute bottom-0 left-0 right-0 h-2 group-hover:h-3 transition-all duration-300"
              style={{ backgroundColor: card.color }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 pb-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-[13px] font-bold uppercase tracking-wide text-white leading-tight flex items-center gap-2 drop-shadow">
                {card.title} <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <button
            className="absolute inset-0 bg-black/60"
            aria-label="Kapat"
            onClick={() => setActive(null)}
          />
          <div className="relative w-full max-w-md h-full bg-[#F4ECE1] text-[#1E1611] overflow-y-auto">
            <button
              onClick={() => setActive(null)}
              aria-label="Kapat"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#1E1611]/10 flex items-center justify-center text-lg"
            >
              ×
            </button>
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <span
                className="inline-block w-10 h-1.5 rounded-full mb-4"
                style={{ backgroundColor: active.color }}
              />
              <h3 className="font-display font-extrabold uppercase text-2xl leading-tight mb-4">{active.title}</h3>
              <p className="text-sm leading-relaxed mb-2 font-editorial">{active.note}</p>
              <p className="text-xs text-[#1E1611]/60 mb-6">{active.serve}</p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2B1D14] text-[#F4EFE6] text-sm font-medium px-6 py-3"
              >
                WhatsApp'tan Bilgi Al / Masa Ayırt
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
