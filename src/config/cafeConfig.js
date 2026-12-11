// =============================================================================
// cafeConfig.js — THE ROOTS CAFE ESKİŞEHİR
// Tek merkezi veri kaynağı. Başka bir butik kafeye uyarlamak için SADECE bu
// dosyadaki değerleri değiştirin — bileşenlerde hardcoded metin/renk yoktur.
// =============================================================================

export const brand = {
  name: 'THE ROOTS',
  subName: 'CAFE • ESKİŞEHİR',
  tagline: 'Köklerden fincana, gerçek kahve.',
  circularBadgeTopText: 'THE ROOTS CAFE',
  circularBadgeBottomText: 'ESKİŞEHİR',
  foundedNote: 'ESKİŞEHİR / TEPEBAŞI',
}

export const theme = {
  espressoBg: '#2B1D14',
  espressoDark: '#1A110C',
  paperCream: '#F4ECE1',
  forestGreen: '#0E2216',
  forestLineArt: '#2E543D',
  accentTerracotta: '#C83E2B',
  accentAmber: '#D4882A',
  quizYellow: '#F6C324',
  inkDark: '#1E1611',
  inkCream: '#F4EFE6',
}

export const contact = {
  addressFull: 'Eskibağlar Mah. Akmescit Sk. No:4 D:B, Tepebaşı / Eskişehir',
  locationHint: "Espark'a 2 dakika yürüme mesafesinde.",
  hours: 'Her gün 10:00 – 00:00',
  phoneDisplay: '+90 538 276 94 47',
  phoneRaw: '+905382769447',
  whatsappUrl: 'https://wa.me/905382769447?text=Merhaba%20The%20Roots%20Cafe%2C%20bilgi%20almak%20istiyorum.',
  instagramHandle: '@therootscafeeskisehir',
  instagramUrl: 'https://www.instagram.com/explore/tags/therootscafe/',
  mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Roots+Cafe+Eskibaglar+Akmescit+Sk+Eskisehir',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Eskibaglar%2C+Akmescit+Sk.+No%3A4%2C+Tepebasi%2C+Eskisehir&t=&z=16&ie=UTF8&iwloc=B&output=embed',
  coordinates: '39.7824° N, 30.5094° E',
  highlights: [
    'Doğal Kavrum & Taze Demleme',
    'Vintage & Retro Atmosfer',
    'Kutu Oyunları',
    'Ders & Çalışma Dostu',
    "Gece 00:00'a Kadar Açık",
    '3. Nesil Nitelikli Kahve',
  ],
}

export const heroScenes = [
  {
    id: '01',
    title: 'Doğasından fincana,',
    titleAccent: 'gerçek kahve.',
    label: 'Doğal Kavrum & Demleme',
    image: '/images/hero-scene-01.jpg',
  },
  {
    id: '02',
    title: 'Taze kavrum,',
    titleAccent: 'el yapımı tatlılar.',
    label: 'Tatlı Atölyesi & Bar',
    image: '/images/hero-scene-02.jpg',
  },
  {
    id: '03',
    title: 'Gece yarısına dek,',
    titleAccent: 'sıcak sohbetler.',
    label: 'Akşam Ritüeli',
    image: '/images/hero-scene-03.jpg',
  },
]

export const heroWidget = {
  signatureLabel: 'İmza Lezzetler',
  gardenCard: { title: 'Yeşil Avlu Köşesi', image: '/images/widget-garden.jpg' },
  dessertCard: { title: 'Tuzlu Karamelli San Sebastian', image: '/images/widget-cheesecake.jpg' },
  quizTeaser: 'Roots Testi: 30 saniyede sana en uygun kahve ve tatlıyı bul',
}

export const signatureColorCards = [
  {
    id: 'v60',
    color: '#1E5FA8',
    title: 'V60 & Chemex Nitelikli Demleme',
    image: '/images/menu-v60.jpg',
    note: 'Tek köken çekirdeklerle, elde demleme ustalığıyla hazırlanan berrak ve aromatik bir fincan.',
    serve: 'Demleme barımızda, gözünüzün önünde hazırlanır.',
  },
  {
    id: 'sansebastian-forest',
    color: '#9E1F42',
    title: 'Orman Meyveli San Sebastian',
    image: '/images/menu-sansebastian-forest.jpg',
    note: 'Akışkan kıvamlı klasik San Sebastian üzerine ev yapımı orman meyveli sos.',
    serve: 'Soğuk servis edilir, yanına filtre kahve önerilir.',
  },
  {
    id: 'coldbrew',
    color: '#2D8A3E',
    title: 'Tropikal & Bal-Espresso Cold Brew',
    image: '/images/menu-coldbrew.jpg',
    note: '18 saat soğuk demleme, bal ve espresso ile dengelenmiş serinletici bir yaz imzası.',
    serve: 'Buzlu, uzun bardakta servis edilir.',
  },
  {
    id: 'sansebastian-caramel',
    color: '#D96B1B',
    title: 'Tuzlu Karamelli San Sebastian',
    image: '/images/menu-sansebastian-caramel.jpg',
    note: "The Roots'un imzası: tuzlu karamel sosuyla akışkan kıvamlı cheesecake.",
    serve: 'Oda sıcaklığında, yanında espresso ile servis önerilir.',
  },
  {
    id: 'croissant',
    color: '#E8B014',
    title: 'Taze Artisan Kruvasan & Tatlılar',
    image: '/images/menu-croissant.jpg',
    note: 'Her sabah taze pişen, çıtır kat kat tereyağlı kruvasanlar ve günlük atölye tatlıları.',
    serve: 'Sabah 10:00’dan itibaren sıcak servis edilir.',
  },
  {
    id: 'flatwhite',
    color: '#7A462B',
    title: 'Özel Kavrum Espresso & Flat White',
    image: '/images/menu-flatwhite.jpg',
    note: 'Kendi kavrumumuz özel harman çekirdeklerle hazırlanan yoğun espresso bazlı klasikler.',
    serve: 'Sıcak servis, latte art ile sunulur.',
  },
]

export const heritageCollage = [
  { id: 1, image: '/images/heritage-01.jpg', rotate: -4, size: 'sm', label: 'Eskibağlar — Akmescit Sk. No:4' },
  { id: 2, image: '/images/heritage-02.jpg', rotate: 3, size: 'md', label: 'Yeşil Avlu' },
  { id: 3, image: '/images/heritage-03.jpg', rotate: -2, size: 'sm', label: 'Demleme Barı' },
  { id: 4, image: '/images/heritage-04.jpg', rotate: 2, size: 'md', label: 'Vintage Köşe' },
  { id: 5, image: '/images/coffee-beans-burlap-02.jpg', rotate: -5, size: 'sm', label: 'Doğal Çekirdek' },
  { id: 6, image: '/images/brew-roasting-closeup.jpg', rotate: 4, size: 'sm', label: 'Taze Kavrum' },
  { id: 7, image: '/images/culture-reading-corner.jpg', rotate: -3, size: 'md', label: 'Akşam Sohbeti' },
  { id: 8, image: '/images/heritage-patio-morning.jpg', rotate: 5, size: 'sm', label: 'Sabah Işığı' },
  { id: 9, image: '/images/heritage-06.jpg', rotate: 0, size: 'lg', label: 'Kutu Oyunu Masası', center: true },
]

export const coffeeJourneySteps = [
  {
    id: '01',
    key: 'cekirdek',
    title: 'Çekirdek',
    wavePos: 'low',
    text: 'Yüksek rakımlı çiftliklerden seçilen, elle ayıklanmış tek köken yeşil çekirdeklerle başlar her şey.',
    image: '/images/journey-cekirdek.jpg',
  },
  {
    id: '02',
    key: 'kavrum',
    title: 'Kavrum',
    wavePos: 'high',
    text: 'Kendi kavrum odamızda, küçük partiler halinde, çekirdeğin karakterini ortaya çıkaracak hassas bir eğriyle kavrulur.',
    image: '/images/journey-kavrum.jpg',
  },
  {
    id: '03',
    key: 'demleme',
    title: 'Demleme',
    wavePos: 'low',
    text: 'V60, Chemex ve espresso bazlı üçüncü nesil demleme teknikleriyle, her fincan barista gözetiminde hazırlanır.',
    image: '/images/journey-demleme.jpg',
  },
  {
    id: '04',
    key: 'tadim',
    title: 'Tadım',
    wavePos: 'high',
    text: 'Bahçede, kitap arasında veya kutu oyunu masasında — yolculuk, fincanınızla birlikte sizde son bulur.',
    image: '/images/journey-tadim.jpg',
  },
]

export const dualMarquee = {
  topStrip: [
    '/images/marquee-top-01.jpg',
    '/images/marquee-top-02.jpg',
    '/images/marquee-top-03.jpg',
    '/images/marquee-top-04.jpg',
    '/images/marquee-top-05.jpg',
    '/images/marquee-top-06.jpg',
    '/images/marquee-top-07.jpg',
  ],
  bottomStrip: [
    '/images/marquee-bottom-01.jpg',
    '/images/marquee-bottom-02.jpg',
    '/images/marquee-bottom-03.jpg',
    '/images/marquee-bottom-04.jpg',
    '/images/marquee-bottom-05.jpg',
    '/images/marquee-bottom-06.jpg',
    '/images/marquee-bottom-07.jpg',
  ],
}

export const cultureSpaces = [
  {
    id: 'bahce',
    title: 'Sıcak Atmosfer & Avlu',
    buttonLabel: 'Konumu Gör',
    buttonHref: '#iletisim',
    image: '/images/culture-bahce.jpg',
    text: 'Vintage dekorasyonu ve ferah arka avlusuyla şehrin temposuna zarif bir mola. Gündüz ışığı yapraklardan süzülür, geceleri sarı ışıklar avluyu sarar.',
  },
  {
    id: 'oyun',
    title: "Kutu Oyunları & Gece 00:00",
    buttonLabel: 'Masa Ayırt',
    buttonHref: null, // whatsappUrl kullanılır
    image: '/images/culture-oyun.jpg',
    text: 'Raflarımız onlarca kutu oyunuyla dolu, masalar geniş, sohbetler gece yarısına kadar sürüyor. The Roots, Eskişehir gençliğinin vazgeçilmez buluşma noktası.',
  },
  {
    id: 'bar',
    title: '3. Nesil Bar & Tatlı Atölyesi',
    buttonLabel: 'Lezzetlere Dön',
    buttonHref: '#imza-menu',
    image: '/images/culture-bar.jpg',
    text: 'Kendi kavrum odamızda hazırlanan özel harmanlar, V60 ve Chemex ile elde demleme, her sabah atölyemizde taze pişen San Sebastian cheesecake — damağınızda iz bırakan bir ritüel.',
  },
]

export const quiz = {
  eyebrow: '30 Saniyede Eşleşmeni Bul',
  title: 'Senin kahve & tatlı profilin hangisi?',
  subtitle: "Modundan damak tadına, 4 kısa soruda The Roots'taki imza eşleşmeni bul.",
  startLabel: 'Teste Başla',
  retryLabel: 'Testi Tekrar Çöz',
  shareLabel: "Bu İkiliyi WhatsApp'tan Sor",
  previewPills: ['☕ Özel Kahve', '🍰 İmza Tatlı', '✨ Barista Notu'],
  floatingGallery: [
    { image: '/images/menu-v60.jpg', label: 'V60 Etiyopya' },
    { image: '/images/menu-sansebastian-forest.jpg', label: 'Orman Meyveli' },
    { image: '/images/menu-coldbrew.jpg', label: 'Tropikal Cold Brew' },
    { image: '/images/menu-sansebastian-caramel.jpg', label: 'Tuzlu Karamel' },
    { image: '/images/menu-croissant.jpg', label: 'Taze Kruvasan' },
    { image: '/images/menu-flatwhite.jpg', label: 'Flat White' },
    { image: '/images/menu-espresso-shot.jpg', label: 'Kavrum Espresso' },
    { image: '/images/menu-brownie-chocolate.jpg', label: 'Çikolatalı Fındık' },
    { image: '/images/brew-latte-pour-02.jpg', label: 'Latte Art' },
    { image: '/images/menu-croissant-02.jpg', label: 'Çıtır Hamur İşi' },
    { image: '/images/menu-coldbrew-02.jpg', label: 'Buzlu Latte' },
    { image: '/images/coffee-beans-burlap-02.jpg', label: 'Doğal Çekirdek' },
    { image: '/images/brew-roasting-closeup.jpg', label: 'Taze Kavrum' },
    { image: '/images/heritage-books-table.jpg', label: 'Kitap & Kahve' },
  ],
  questions: [
    {
      id: 'q1',
      group: 'Mod',
      text: 'Bugün fincanına hangi enerji eşlik etsin?',
      options: [
        { id: 'q1a', label: 'Odaklanma & Sakinlik', weight: { calm: 2 } },
        { id: 'q1b', label: 'Arkadaşlarla Uzun Sohbet', weight: { social: 2 } },
        { id: 'q1c', label: 'Tatlı Kaçamağı', weight: { calm: 1, social: 1 } },
        { id: 'q1d', label: 'Gece Enerjisi', weight: { night: 2 } },
      ],
    },
    {
      id: 'q2',
      group: 'Kahve Karakteri',
      text: 'Kahvede seni ne yakalar?',
      options: [
        { id: 'q2a', label: 'Yoğun & Kavruk Espresso', weight: { night: 2 } },
        { id: 'q2b', label: 'Çiçeksi & Aromatik V60', weight: { calm: 2 } },
        { id: 'q2c', label: 'Kadifemsi Sütlü', weight: { social: 1, calm: 1 } },
        { id: 'q2d', label: 'Ferah & Soğuk', weight: { social: 2 } },
      ],
    },
    {
      id: 'q3',
      group: 'Tatlı İsteği',
      text: 'Yanına nasıl bir tatlı gelsin?',
      options: [
        { id: 'q3a', label: 'Akışkan Tuzlu Karamel', weight: { night: 1, purist: 1 } },
        { id: 'q3b', label: 'Mayhoş Orman Meyvesi', weight: { calm: 1, purist: 2 } },
        { id: 'q3c', label: 'Bol Çikolata & Fındık', weight: { social: 1, indulgent: 2 } },
        { id: 'q3d', label: 'Sıcak Çıtır Hamur', weight: { social: 1, indulgent: 1 } },
      ],
    },
    {
      id: 'q4',
      group: 'Aroma Dokunuşu',
      text: 'Son dokunuşun ne olsun?',
      options: [
        { id: 'q4a', label: 'Doğal & Şekersiz', weight: { purist: 2 } },
        { id: 'q4b', label: 'Bal & Baharat Sıcaklığı', weight: { indulgent: 2 } },
        { id: 'q4c', label: 'Tropikal & Meyvemsi', weight: { purist: 1, indulgent: 1 } },
        { id: 'q4d', label: 'Klasik Vanilya', weight: { indulgent: 2 } },
      ],
    },
  ],
  results: {
    'calm-purist': {
      profile: 'Doğal Kavrum Tutkunu',
      coffee: 'Etiyopya V60',
      coffeeImage: '/images/menu-v60.jpg',
      dessert: 'Orman Meyveli San Sebastian',
      dessertImage: '/images/menu-sansebastian-forest.jpg',
      sensory: { intensity: 55, sweetness: 40, freshness: 75 },
      note: 'Berrak, çiçeksi ve odaklanmış — çekirdeğin doğal karakterini seven bir damak.',
    },
    'calm-indulgent': {
      profile: 'Bahçe Hayalperesti',
      coffee: 'Flat White',
      coffeeImage: '/images/menu-flatwhite.jpg',
      dessert: 'Taze Çıtır Bademli Kruvasan',
      dessertImage: '/images/menu-croissant.jpg',
      sensory: { intensity: 45, sweetness: 55, freshness: 65 },
      note: 'Yumuşak, sütlü ve huzurlu — sakin bir köşede uzun uzun oturmayı seversin.',
    },
    'social-purist': {
      profile: 'Doğal Enerji Takımı',
      coffee: 'Etiyopya V60',
      coffeeImage: '/images/brew-latte-pour-02.jpg',
      dessert: 'Bol Çikolatalı Fındık',
      dessertImage: '/images/menu-brownie-chocolate.jpg',
      sensory: { intensity: 58, sweetness: 62, freshness: 55 },
      note: 'Paylaşımcı ve enerjik — ama damağın hâlâ doğal ve dengeli lezzetten yana.',
    },
    'social-indulgent': {
      profile: 'Kutu Oyunu Ruhu',
      coffee: 'Tropikal Bal-Espresso Cold Brew',
      coffeeImage: '/images/menu-coldbrew.jpg',
      dessert: 'Taze Artisan Kruvasan',
      dessertImage: '/images/menu-croissant-02.jpg',
      sensory: { intensity: 50, sweetness: 65, freshness: 80 },
      note: 'Enerjik, paylaşımcı ve tatlı canlısı — masan ve zarların seni bekliyor.',
    },
    'night-purist': {
      profile: 'Gece Kavrumcusu',
      coffee: 'Özel Kavrum Espresso',
      coffeeImage: '/images/menu-espresso-shot.jpg',
      dessert: 'Mayhoş Orman Meyveli San Sebastian',
      dessertImage: '/images/menu-sansebastian-forest.jpg',
      sensory: { intensity: 85, sweetness: 45, freshness: 35 },
      note: "Yoğun, samimi ve biraz gizemli — gece 00:00'a kadar senin saatin.",
    },
    'night-indulgent': {
      profile: 'Karamel Rüyası',
      coffee: 'Özel Kavrum Flat White',
      coffeeImage: '/images/menu-flatwhite.jpg',
      dessert: 'Tuzlu Karamelli San Sebastian',
      dessertImage: '/images/menu-sansebastian-caramel.jpg',
      sensory: { intensity: 75, sweetness: 80, freshness: 30 },
      note: 'Akışkan, tatlı ve sıcak — gece sohbetlerinin baş tacı.',
    },
  },
}

export const journalCards = [
  {
    id: 'journal-1',
    title: "Tuzlu Karamelli San Sebastian'ın Akışkan Kıvamı",
    category: 'Tatlı Atölyesi • İmza',
    image: '/images/journal-01.jpg',
    body: "The Roots'un imzası haline gelen bu cheesecake, her sabah atölyemizde küçük partiler halinde pişiyor. Sırrı; doğru fırın sıcaklığında yavaşça pişirilip oda sıcaklığında dinlendirilmesinde. Üzerine gezdirilen tuzlu karamel, akışkan iç kıvamla dengeleniyor.",
  },
  {
    id: 'journal-2',
    title: "Tek Köken Çekirdekten V60'a: Doğru Demlemenin Sırları",
    category: 'Demleme Rehberi • Bar',
    image: '/images/v60-pourover.jpg',
    body: 'Doğru demleme su sıcaklığıyla başlar: 92-94°C. Çekirdeğin tazeliği, öğütüm inceliği ve dökme hızı bir araya geldiğinde ortaya çiçeksi, berrak bir fincan çıkar. Barımızda her V60, barista gözetiminde, saniyesi sayılarak hazırlanır.',
  },
  {
    id: 'journal-3',
    title: "Gece 00:00'a Kadar Kutu Oyunları ve Nitelikli Demlemeler",
    category: 'Kültür • Her Gün',
    image: '/images/culture-friends-cups.jpg',
    body: 'Rafımızdaki kutu oyunu koleksiyonu her geçen ay büyüyor. Gece saatlerinde masalar dolar, demleme barımız V60 ve Chemex siparişleriyle hareketlenir — The Roots’ta gece henüz bitmemiştir.',
  },
]

export const footer = {
  menuLinks: [
    { label: 'Hero', href: '#hero' },
    { label: 'İmza Lezzetler', href: '#imza-menu' },
    { label: 'Kahve Yolculuğu', href: '#kahve-yolculugu' },
    { label: 'Atmosfer', href: '#gizli-bahce' },
    { label: 'Roots Testi', href: '#roots-testi' },
  ],
  closingTitleLine1: "ESKİŞEHİR'DE KAHVENİN",
  closingTitleLine2: 'YENİ RİTÜELİ',
  closingImage: '/images/closing-garden.jpg',
  copyright: '© 2026 The Roots Cafe Eskişehir',
  agencySignature: 'Kovan Web Studio tarafından tasarlandı',
}

export const navLinks = {
  left: [
    { label: 'HİKAYEMİZ', href: '#hikayemiz' },
    { label: 'KAHVE YOLCULUĞU', href: '#kahve-yolculugu' },
    { label: 'İMZA MENÜ', href: '#imza-menu' },
  ],
  right: [
    { label: 'ATMOSFER', href: '#gizli-bahce' },
    { label: 'ROOTS TESTİ', href: '#roots-testi' },
    { label: 'KONUM & İLETİŞİM', href: '#iletisim' },
  ],
}

const cafeConfig = {
  brand,
  theme,
  contact,
  heroScenes,
  heroWidget,
  signatureColorCards,
  heritageCollage,
  coffeeJourneySteps,
  dualMarquee,
  cultureSpaces,
  quiz,
  journalCards,
  footer,
  navLinks,
}

export default cafeConfig
