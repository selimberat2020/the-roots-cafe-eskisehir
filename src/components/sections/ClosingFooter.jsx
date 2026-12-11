import PairedButton from '../ui/PairedButton'
import { brand, contact, footer } from '../../config/cafeConfig'

export default function ClosingFooter() {
  return (
    <section id="iletisim" className="relative">
      <div className="relative h-[70vh] md:h-[80vh]">
        <img src={footer.closingImage} alt="The Roots Cafe Eskişehir avlusu" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#140E0A] via-[#140E0A]/30 to-black/30" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-7xl text-white leading-[0.95] mb-8 tracking-[-0.02em]">
            {footer.closingTitleLine1}<br />{footer.closingTitleLine2}
          </h2>
          <PairedButton label="Google Haritalar'da Aç" href={contact.mapsDirectionsUrl} external variant="light" />
        </div>
      </div>

      <div className="relative -mt-40 md:-mt-48 z-10 bg-[#140E0A]/90 backdrop-blur-md pt-16 pb-8 px-4 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <img
              src="/images/roots-logo.jpeg"
              alt="The Roots Cafe"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#F4EFE6] shadow-lg"
            />
            <p className="text-sm text-[#F4EFE6]/70 font-editorial mt-4 mb-4 leading-relaxed">
              {brand.tagline}
            </p>
            <span className="inline-block text-[11px] uppercase tracking-wide text-[#F4EFE6]/80 border border-[#F4EFE6]/20 rounded-full px-3 py-1.5">
              {contact.hours}
            </span>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#F4EFE6]/50 font-editorial mb-4">
              MENÜ & KEŞFET
            </h4>
            <ul className="space-y-3">
              {footer.menuLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-[#F4EFE6]/80 hover:text-[#F4EFE6] font-editorial transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#F4EFE6]/50 font-editorial mb-4">
              İLETİŞİM
            </h4>
            <p className="text-sm text-[#F4EFE6]/80 font-editorial mb-1 leading-relaxed">
              {contact.addressFull}
            </p>
            <p className="text-xs text-[#F4EFE6]/45 font-editorial mb-3">
              {contact.locationHint}
            </p>
            <a href={`tel:${contact.phoneRaw}`} className="block text-sm text-[#F4EFE6]/80 hover:text-[#F4EFE6] font-editorial mb-2">
              {contact.phoneDisplay}
            </a>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-[#F4EFE6]/80 hover:text-[#F4EFE6] font-editorial mb-2">
              WhatsApp'tan Yaz
            </a>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-[#F4EFE6]/80 hover:text-[#F4EFE6] font-editorial">
              {contact.instagramHandle}
            </a>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest text-[#F4EFE6]/50 font-editorial mb-4">
              KONUM
            </h4>
            <div className="rounded-xl overflow-hidden border border-[#F4EFE6]/15 mb-3">
              <iframe
                src={contact.mapsEmbedUrl}
                title="The Roots Cafe Eskişehir Harita"
                width="100%"
                height="140"
                style={{ border: 0, filter: 'grayscale(75%) invert(92%) contrast(88%) hue-rotate(180deg)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={contact.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#F4EFE6] font-editorial hover:underline"
            >
              Yol Tarifi Al →
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 border-t border-[#F4EFE6]/10 pt-6 text-xs text-[#F4EFE6]/50 font-editorial">
          <span>{footer.copyright}</span>
          <span>{footer.agencySignature}</span>
        </div>
      </div>
    </section>
  )
}
