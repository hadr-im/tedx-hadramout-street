// All editable site content lives here.

/** Event start — 12 Dec 2026, 09:00 Tunisia time (UTC+1). */
export const EVENT_DATE = new Date('2026-12-12T09:00:00+01:00')

export const EVENT = {
  name: 'TEDx Hadramout Street',
  dateLabel: '12.12.2026',
  dateSpaced: '12 - 12 - 2026',
  dateShort: '12 - 12 - 26',
  country: 'Tunisia',
  venue: 'Hotel Orient Palace',
  city: 'Sousse',
  ticketPrice: '10 DT',
  /** Number of talks shown on the ticket. */
  talks: 7,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Orient+Palace+Sousse',
  year: '2026',
}

// TODO: replace with the official Instagram account URL.
export const INSTAGRAM_URL = 'https://www.instagram.com/'
export const TEDX_PROGRAM_URL = 'https://www.ted.com/about/programs-initiatives/tedx-program'
/** This event's official page on ted.com. */
export const TEDX_EVENT_URL = 'https://www.ted.com/tedx/events/69151'
// TODO: replace with the LinkedIn page URL. While empty, the footer shows the LinkedIn button greyed out.
export const LINKEDIN_URL = ''

/** Sections that are temporarily hidden: not rendered, and left out of the footer links. Set to `true` to bring one back. */
export const SECTION_VISIBLE = {
  speakers: true,
  agenda: true,
} as const

export const NAV_LINKS = [
  { id: 'about', label: 'What is TEDx' },
  { id: 'theme', label: 'The theme' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'topics', label: 'Topics' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'venue', label: 'Venue' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'register', label: 'Register' },
  { id: 'partners', label: 'Partners' },
  { id: 'contact', label: 'Contact' },
] as const

export const TOPICS = [
  {
    title: 'AI: The shift has already begun',
    description:
      'Artificial intelligence is no longer a distant possibility: it is already reshaping economies, industries and the way we work, create, communicate and decide. This shift brings new opportunities and hard questions about the future of work and the role of people in it. This topic explores the scale of the transformation, its impact on individuals and societies, and how we can navigate a world increasingly shaped by intelligent technologies.',
  },
  {
    title: 'The power of influence',
    description:
      'Influence goes far beyond fame or followers. It lives in the power of an idea, a story, a work of art or a single voice to shape perspectives, challenge beliefs and inspire new ways of thinking. Through acting, comedy, music, content creation and communication, speakers share the journeys that shaped them and inspired others, and show how influence travels across people, cultures and generations to create lasting impact.',
  },
  {
    title: 'Made in Tunisia, made for the world',
    description:
      'International success is within reach of Tunisian talent. In sports, technology, entrepreneurship, science, arts and culture, Tunisians are building remarkable careers on the global stage. This topic celebrates those journeys and the challenges, decisions and turning points behind them, to challenge limiting perceptions and inspire a new generation to think beyond borders.',
  },
] as const

/** Speaker groups: the three topics (same order as TOPICS) plus the moderators. */
export const SPEAKER_GROUPS = [
  { key: 'ai', label: 'AI' },
  { key: 'influence', label: 'Influence' },
  { key: 'tunisia', label: 'Made in Tunisia' },
  { key: 'moderators', label: 'Moderators' },
] as const

export type SpeakerGroup = (typeof SPEAKER_GROUPS)[number]['key']

// Placeholder line-up until names are announced — replace `name` and `role` (job title) and add a `photo` per person.
export const SPEAKERS: {
  name: string
  /** Role / speciality. Leave empty until confirmed: the card then shows the name only. */
  role: string
  /** Topic (or 'moderators'). While any speaker has none, the section shows one grid instead of the topic switcher. */
  group?: SpeakerGroup
  /** Cut-out photo (transparent WebP/PNG) in /public/speakers. */
  photo?: string
  /** 'cover' for photos cut off at the sides: the photo then spans the card's full width. */
  photoFit?: 'contain' | 'cover'
  /** Zoom into a full-body photo (e.g. 1.25): the head stays in place, the legs run off the bottom. */
  photoZoom?: number
}[] = [
  { name: 'Achref Kacem', role: 'Senior process excellence specialist', photo: '/speakers/achref-kacem.webp', photoFit: 'cover' },
  { name: 'Bassem Sayadi', role: 'Gaming columnist & content creator', photo: '/speakers/bassem-sayadi.webp', photoZoom: 1.3 },
  { name: 'Jun Garza', role: 'Content creator & pastry shop manager', photo: '/speakers/jun-garza.webp' },
  { name: 'Mohamed Taher Dridi', role: 'Actor & producer', photo: '/speakers/mohamed-taher-dridi.webp', photoZoom: 1.3 },
  { name: 'Nesrine Ben Salah', role: 'PhD, AI adoption & governance consultant', photo: '/speakers/nesrine-ben-salah.webp' },
  { name: 'Nidhal Yahyaoui', role: 'Singer, composer & music researcher', photo: '/speakers/nidhal-yahyaoui.webp' },
  { name: 'Zayneb Gueddiche', role: 'Media presenter, content creator & podcast host', photo: '/speakers/zayneb-gueddiche.webp' },
  { name: 'Zied Guiga', role: 'Entrepreneur, co-founder of Wallys Cars', photo: '/speakers/zied-guiga.webp' },
]

export type AgendaItem = {
  time: string
  type: 'ceremony' | 'keynote' | 'talk' | 'qna' | 'break'
  title: string
  /** Talk speaker, keynote partner, or a short detail line. */
  detail?: string
}

// Event agenda. Each talk slot is 30 min: a 20 min talk followed by 10 min of Q&A.
export const AGENDA: { part: string; range: string; items: AgendaItem[] }[] = [
  {
    part: 'Morning',
    range: '09:00 — 11:45',
    items: [
      { time: '09:00 – 10:00', type: 'ceremony', title: 'Check-in', detail: 'Registration' },
      { time: '10:00 – 10:30', type: 'ceremony', title: 'Opening ceremony' },
      { time: '10:30 – 11:00', type: 'talk', title: 'Talk 01', detail: 'Nesrine Ben Salah' },
      { time: '11:00 – 11:30', type: 'talk', title: 'Talk 02', detail: 'Achref Kacem' },
      { time: '11:30 – 11:45', type: 'break', title: 'Break' },
    ],
  },
  {
    part: 'Midday',
    range: '11:45 — 13:45',
    items: [
      { time: '11:45 – 12:00', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '12:00 – 12:30', type: 'talk', title: 'Talk 03', detail: 'Zied Guiga' },
      { time: '12:30 – 13:00', type: 'talk', title: 'Talk 04', detail: 'Nidhal Yahyaoui' },
      { time: '13:00 – 13:45', type: 'break', title: 'Break' },
    ],
  },
  {
    part: 'Afternoon',
    range: '13:45 — 16:15',
    items: [
      { time: '13:45 – 14:15', type: 'talk', title: 'Talk 05', detail: 'Bassem Sayadi' },
      { time: '14:15 – 14:45', type: 'talk', title: 'Talk 06', detail: 'Zayneb Gueddiche' },
      { time: '14:45 – 15:00', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '15:00 – 15:30', type: 'talk', title: 'Talk 07', detail: 'Mohamed Taher Dridi' },
      { time: '15:30 – 16:00', type: 'talk', title: 'Talk 08', detail: 'Jun Garza' },
      { time: '16:00 – 16:15', type: 'ceremony', title: 'Closing ceremony' },
    ],
  },
]

/** Partners by tier. Logos live in /public/partners (cropped from src/assets/partners). */
export const PARTNERS: { tier: string; size: 'lg' | 'md' | 'sm'; logos: { name: string; logo: string }[] }[] = [
  {
    tier: 'Platinum investors',
    size: 'lg',
    logos: [
      { name: 'GFI University & Polytechnique Sousse', logo: '/partners/gfi-polytechnique.webp' },
      { name: 'AIESEC', logo: '/partners/aiesec.webp' },
    ],
  },
  {
    tier: 'Premium partners',
    size: 'md',
    logos: [
      { name: 'Revo', logo: '/partners/revo.webp' },
      { name: 'Harvest Group', logo: '/partners/harvest-group.webp' },
      { name: 'Attijari bank', logo: '/partners/attijari-bank.webp' },
      { name: 'Ki Com & Events', logo: '/partners/ki-com-events.webp' },
    ],
  },
  {
    tier: 'Silver partners',
    size: 'sm',
    logos: [
      { name: 'Tawem.com', logo: '/partners/tawem.webp' },
      { name: 'Assurances Maghrebia, Agence Nouri Guen', logo: '/partners/assurances-maghrebia.webp' },
      { name: 'Zedni Center', logo: '/partners/zedni-center.webp' },
      { name: 'ilZan9a', logo: '/partners/ilzanqa.webp' },
      { name: 'Mobystore', logo: '/partners/mobystore.webp' },
      { name: 'Idées Impression Décor', logo: '/partners/idees-impression-decor.webp' },
      { name: 'Fricasseria', logo: '/partners/fricasseria.webp' },
      { name: 'MAD', logo: '/partners/mad.webp' },
      { name: 'Jawhara FM', logo: '/partners/jawhara-fm.webp' },
      { name: 'Idhaat Ech-Chabab', logo: '/partners/idhaat-chabab.webp' },
      { name: 'RadioMed', logo: '/partners/radiomed.webp' },
      { name: 'Golden Chips', logo: '/partners/golden-chips.webp' },
      { name: 'FM', logo: '/partners/fm.webp' },
      { name: 'Dima', logo: '/partners/dima.webp' },
      { name: 'Wael Mansouri', logo: '/partners/wael-mansouri.webp' },
    ],
  },
]

export const TEAM = [
  {
    role: 'Project Head',
    name: 'Rayen Yahyaoui',
    email: 'rayenyahyaoui@aiesec.net',
    phone: '+216 27 222 312',
    icon: 'sparkles',
    badge: 'red',
  },
  {
    role: 'Head of Sales',
    name: 'Amine Touati',
    email: 'aminetouati@aiesec.net',
    phone: '+216 53 679 141',
    icon: 'arrow',
    badge: 'white',
  },
  {
    role: 'Participant Experience Head',
    name: 'Safa Ziraoui',
    email: 'safaziraoui@aiesec.net',
    phone: '+216 21 798 023',
    icon: 'users',
    badge: 'red',
  },
] as const
