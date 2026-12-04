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
  agenda: false,
} as const

export const NAV_LINKS = [
  { id: 'about', label: 'What is TEDx' },
  { id: 'theme', label: 'The theme' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'topics', label: 'Topics' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'venue', label: 'Venue' },
  { id: 'register', label: 'Register' },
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
  { name: 'Ghanem Zrelli', role: 'Actor', photo: '/speakers/ghanem-zrelli.webp' },
  { name: 'Jun Garza', role: 'Content creator & pastry shop manager', photo: '/speakers/jun-garza.webp' },
  { name: 'Mohamed Taher Dridi', role: 'Actor & producer', photo: '/speakers/mohamed-taher-dridi.webp', photoZoom: 1.3 },
  { name: 'Nesrine Ben Salah', role: 'PhD, AI adoption & governance consultant', photo: '/speakers/nesrine-ben-salah.webp' },
  { name: 'Nidhal Yahyaoui', role: 'Singer, composer & music researcher', photo: '/speakers/nidhal-yahyaoui.webp' },
  { name: 'Zied Guiga', role: 'Entrepreneur, co-founder of Wallys Cars', photo: '/speakers/zied-guiga.webp' },
]

export type AgendaItem = {
  time: string
  type: 'ceremony' | 'keynote' | 'talk' | 'qna' | 'break'
  title: string
  /** Talk speaker, keynote partner, or a short detail line. */
  detail?: string
}

// Draft agenda — replace placeholders (speakers, partners) and adjust timings as they are confirmed.
export const AGENDA: { part: string; range: string; items: AgendaItem[] }[] = [
  {
    part: 'Morning',
    range: '08:30 — 12:45',
    items: [
      { time: '08:30 – 10:30', type: 'ceremony', title: 'Check-in' },
      { time: '10:30 – 11:20', type: 'ceremony', title: 'Opening ceremony' },
      { time: '11:20 – 11:35', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '11:35 – 11:55', type: 'talk', title: 'Talk 01', detail: 'Speaker 01' },
      { time: '11:55 – 12:05', type: 'qna', title: 'Q&A space' },
      { time: '12:05 – 12:25', type: 'talk', title: 'Talk 02', detail: 'Speaker 02' },
      { time: '12:25 – 12:40', type: 'qna', title: 'Q&A space' },
      { time: '12:40 – 12:45', type: 'keynote', title: 'Keynote', detail: 'Partner' },
    ],
  },
  {
    part: 'Midday',
    range: '12:45 — 14:35',
    items: [
      { time: '12:45 – 13:05', type: 'break', title: 'Break' },
      { time: '13:05 – 13:10', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '13:10 – 13:30', type: 'talk', title: 'Talk 03', detail: 'Speaker 03' },
      { time: '13:30 – 13:45', type: 'qna', title: 'Q&A space' },
      { time: '13:50 – 13:55', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '13:55 – 14:15', type: 'talk', title: 'Talk 04', detail: 'Speaker 04' },
      { time: '14:15 – 14:25', type: 'qna', title: 'Q&A space' },
      { time: '14:25 – 14:35', type: 'keynote', title: 'Keynote', detail: 'Partner' },
    ],
  },
  {
    part: 'Afternoon',
    range: '14:35 — 16:00',
    items: [
      { time: '14:35 – 15:15', type: 'break', title: 'Break' },
      { time: '15:15 – 15:20', type: 'keynote', title: 'Keynote', detail: 'Partner' },
      { time: '15:20 – 15:40', type: 'talk', title: 'Talk 05', detail: 'Speaker 05' },
      { time: '15:40 – 15:55', type: 'qna', title: 'Q&A space' },
      { time: '16:00', type: 'ceremony', title: 'Closing ceremony' },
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
