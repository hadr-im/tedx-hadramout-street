// All editable site content lives here.

/** Event start — 12 Dec 2026, 09:00 Tunisia time (UTC+1). */
export const EVENT_DATE = new Date('2026-12-12T09:00:00+01:00')

export const EVENT = {
  name: 'TEDx Hadramout Street',
  dateLabel: '12.12.2026',
  dateSpaced: '12 - 12 - 2026',
  dateShort: '12 - 12 - 26',
  country: 'Tunisia',
  year: '2026',
}

// TODO: replace with the official Instagram account URL.
export const INSTAGRAM_URL = 'https://www.instagram.com/'
export const TEDX_PROGRAM_URL = 'https://www.ted.com/about/programs-initiatives/tedx-program'

/** Sections that are temporarily hidden: not rendered, and left out of the footer links. Set to `true` to bring one back. */
export const SECTION_VISIBLE = {
  speakers: false,
  agenda: false,
} as const

export const NAV_LINKS = [
  { id: 'about', label: 'What is TEDx' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'topics', label: 'Topics' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'register', label: 'Register' },
  { id: 'contact', label: 'Contact' },
] as const

export const TOPICS = [
  {
    title: 'AI: The shift has already begun',
    description:
      'AI is no longer waiting in the future. Explore how it is already changing the way we create, work, learn, and connect.',
  },
  {
    title: 'The power of influence',
    description:
      'From one voice to an entire culture: a closer look at how influence shapes behavior, sparks movements, and moves communities.',
  },
  {
    title: 'Made in Tunisia, made for the world',
    description:
      'A celebration of Tunisian talent, craft, technology, and ambition—and the local ideas ready to make an impact far beyond our borders.',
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
  role: string
  group: SpeakerGroup
  /** Optional cut-out photo (transparent PNG/WebP), e.g. '/speakers/jane-doe.png' in /public/speakers. */
  photo?: string
}[] = [
  { name: 'Speaker 01', role: 'Job title', group: 'ai' },
  { name: 'Speaker 02', role: 'Job title', group: 'ai' },
  { name: 'Speaker 03', role: 'Job title', group: 'ai' },
  { name: 'Speaker 04', role: 'Job title', group: 'ai' },
  { name: 'Speaker 05', role: 'Job title', group: 'influence' },
  { name: 'Speaker 06', role: 'Job title', group: 'influence' },
  { name: 'Speaker 07', role: 'Job title', group: 'influence' },
  { name: 'Speaker 08', role: 'Job title', group: 'influence' },
  { name: 'Speaker 09', role: 'Job title', group: 'tunisia' },
  { name: 'Speaker 10', role: 'Job title', group: 'tunisia' },
  { name: 'Speaker 11', role: 'Job title', group: 'tunisia' },
  { name: 'Speaker 12', role: 'Job title', group: 'tunisia' },
  { name: 'Moderator 01', role: 'Moderator', group: 'moderators' },
  { name: 'Moderator 02', role: 'Moderator', group: 'moderators' },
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
