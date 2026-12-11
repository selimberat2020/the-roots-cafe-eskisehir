# THE ROOTS CAFE — Eskişehir

Editorial & white-label cafe engine. Vite + React 19 + Tailwind CSS v4 + GSAP ScrollTrigger + Lenis smooth scroll. Every piece of content, color, and link on the site is driven by a single config file, so the whole template can be re-skinned for a different cafe without touching component code.

## Geliştirme

```
npm install
npm run dev
```

## Production build

```
npm run build
npm run preview
```

## Başka Bir Kafeye 5 Dakikada Uyarlama Rehberi

Her şey `src/config/cafeConfig.js` dosyasından geliyor. Bileşenlerin hiçbirinde hardcoded metin, renk, telefon veya görsel yolu yok — bu yüzden yeni bir kafe için sadece bu dosyayı ve `public/images` / `public/videos` klasörlerini değiştirmek yeterli.

1. **`brand`** — kafe adı, konum etiketi, badge'deki dairesel yazı metinleri.
2. **`theme`** — `--espresso-bg`, `--paper-cream`, `--forest-green`, `--accent-terracotta`, `--quiz-yellow` gibi CSS değişkenleri (`src/index.css` `:root` içinde). Marka renklerini burada değiştir, tüm site otomatik güncellenir.
3. **`contact`** — adres, telefon, WhatsApp linki, Instagram, Google Maps embed/yön linkleri, çalışma saatleri. Footer, navbar CTA'ları ve WhatsApp paylaşım linkleri hep buradan okur.
4. **`heroScenes`** (3 sahne) ve **`public/videos/hero-roots.mp4`** — hero video + 3 sahnelik başlık/görsel döngüsü. Videoyu değiştirirken 5MB altı, 1080p, sesi kapalı tutmaya dikkat et.
5. **`signatureColorCards`** (6 kart), **`coffeeJourneySteps`** (4 aşama), **`dualMarquee`**, **`cultureSpaces`** (3 blok), **`journalCards`** (3 yazı) — menü, hikaye ve kültür içerikleri. Her birinin `image` alanı `public/images/` altındaki bir dosyaya işaret eder; yeni kafe için aynı dosya adlarının üzerine kendi (500KB altı) fotoğraflarını koyman yeterli.
6. **`quiz`** — 3 soru + ağırlıklı skor matrisi (`results.garden / social / night`). Yeni bir kişilik profili eklemek için `questions[].options[].weight` ve `results` objesini güncelle.
7. **`footer`** ve **`navLinks`** — menü linkleri, kapanış görseli/başlığı, copyright ve ajans imzası.

Görselleri değiştirdikten sonra `npm run build` ile derleyip `npm run preview` ile kontrol et — hiçbir bileşen kodunu değiştirmene gerek kalmaz.

## Mimari notları

- **Lenis + GSAP ScrollTrigger**: `src/hooks/useSmoothScroll.js` ikisini senkronize eder (`gsap.ticker` üzerinden), unmount'ta temizlenir.
- **PairedButton**: imza buton bileşeni (`dark` / `light` / `quiz` varyantları), `src/components/ui/PairedButton.jsx`.
- **CircularBadge**: navbar'daki dairesel logo/arc-text rozeti, `src/components/ui/CircularBadge.jsx`.
- Her scroll-animasyonlu bölüm `gsap.context()` + `ctx.revert()` deseniyle temizlenir (memory leak yok).
