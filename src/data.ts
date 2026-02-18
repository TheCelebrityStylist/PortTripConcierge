export type RiskLevel = 'Low' | 'Medium' | 'High'

export interface CruiseCall {
  cruiseLine: string
  shipName: string
  arrivalTime: string
  allAboardTime: string
  terminalName: string
  tender: boolean
}

export interface Attraction {
  name: string
  distanceKm: number
  transport: string
  costRange: string
  durationHours: number
  walkingDifficulty: 'Easy' | 'Moderate' | 'Challenging'
}

export interface PortIntel {
  slug: string
  name: string
  country: string
  intro: string
  crowdByMonth: string
  tenderWait: string
  scamsWarning: string
  closures: string
  strikeRisk: string
  localDishes: string[]
  cafes: string[]
  hiddenSpot: string
  instagramSpot: string
  quickSnack: string
  attractions: Attraction[]
  faqs: { q: string; a: string }[]
}

export const cruiseCalls: CruiseCall[] = [
  {
    cruiseLine: 'Royal Caribbean',
    shipName: 'Odyssey of the Seas',
    arrivalTime: '08:00',
    allAboardTime: '17:30',
    terminalName: 'Moll Adossat Terminal C',
    tender: false,
  },
  {
    cruiseLine: 'MSC Cruises',
    shipName: 'MSC World Europa',
    arrivalTime: '07:30',
    allAboardTime: '18:00',
    terminalName: 'Molo Beverello',
    tender: false,
  },
  {
    cruiseLine: 'Celebrity Cruises',
    shipName: 'Celebrity Beyond',
    arrivalTime: '09:00',
    allAboardTime: '19:00',
    terminalName: 'Athinios Tender Pier',
    tender: true,
  },
]

export const ports: PortIntel[] = [
  {
    slug: 'barcelona',
    name: 'Barcelona Cruise Port Guide (2026) – What To Do In 1 Day',
    country: 'Spain',
    intro:
      'Barcelona is one of Europe\'s best cruise turnaround and transit ports, with quick access to Gothic streets, Gaudí icons, beaches, and tapas neighborhoods.',
    crowdByMonth: 'Peak crowds: Jun-Aug. Shoulder months Apr-May and Sep-Oct are ideal.',
    tenderWait: 'Mostly docked ships. Tender wait is rare and generally under 10 minutes.',
    scamsWarning: 'Beware pickpockets on La Rambla and at Sagrada Família queues.',
    closures: 'Many small shops close on Sundays; major museums may have reduced hours.',
    strikeRisk: 'Low. Occasional transport strikes, usually announced in advance.',
    localDishes: ['Pa amb tomàquet', 'Bombas Barceloneta', 'Crema Catalana'],
    cafes: ['Satan’s Coffee Corner', 'Nomad Coffee Lab'],
    hiddenSpot: 'Bunkers del Carmel sunrise viewpoint',
    instagramSpot: 'Park Güell mosaic terrace',
    quickSnack: 'Bocadillo stand near Columbus Monument',
    attractions: [
      {
        name: 'Sagrada Família',
        distanceKm: 6,
        transport: 'Taxi / Metro L3 + L5',
        costRange: '€26-€40',
        durationHours: 2,
        walkingDifficulty: 'Easy',
      },
      {
        name: 'Gothic Quarter',
        distanceKm: 3,
        transport: 'Shuttle + Walk',
        costRange: 'Free-€20',
        durationHours: 2.5,
        walkingDifficulty: 'Moderate',
      },
      {
        name: 'Barceloneta Beach',
        distanceKm: 4,
        transport: 'Taxi / Bus',
        costRange: 'Free-€15',
        durationHours: 2,
        walkingDifficulty: 'Easy',
      },
    ],
    faqs: [
      { q: 'Is Barcelona cruise port walkable?', a: 'Partially. You can walk from terminal to shuttle, but main sights require transport.' },
      { q: 'How much time should I leave to return?', a: 'Aim to arrive back 60-90 minutes before all aboard.' },
    ],
  },
  {
    slug: 'naples',
    name: 'Naples Cruise Port Guide (2026) – What To Do In 1 Day',
    country: 'Italy',
    intro:
      'Naples gives cruisers direct access to historic Naples, Pompeii, and the Amalfi coast while demanding careful timing due to urban traffic.',
    crowdByMonth: 'Peak crowds Jul-Aug; best balance in May-Jun and Sep.',
    tenderWait: 'Typically docked at Molo Beverello. Tender delays uncommon.',
    scamsWarning: 'Watch for taxi overcharging near port gates; agree fare first.',
    closures: 'Some churches and family restaurants close Sunday afternoons.',
    strikeRisk: 'Medium. Italy can have rail or transit strike days.',
    localDishes: ['Pizza Margherita', 'Sfogliatella', 'Cuoppo di mare'],
    cafes: ['Gran Caffè Gambrinus', 'Mexico Coffee'],
    hiddenSpot: 'Quartieri Spagnoli mural lanes',
    instagramSpot: 'Lungomare Castel dell’Ovo',
    quickSnack: 'Fried pizza near Via Toledo',
    attractions: [
      {
        name: 'Pompeii Ruins',
        distanceKm: 26,
        transport: 'Circumvesuviana Train',
        costRange: '€18-€35',
        durationHours: 4,
        walkingDifficulty: 'Challenging',
      },
      {
        name: 'Spaccanapoli',
        distanceKm: 2,
        transport: 'Walk / Taxi',
        costRange: 'Free-€25',
        durationHours: 2,
        walkingDifficulty: 'Moderate',
      },
    ],
    faqs: [
      { q: 'Is Naples cruise port walkable?', a: 'Yes for old town highlights, but Pompeii requires train.' },
      { q: 'Should I book ship excursion?', a: 'Only for Amalfi if you want guaranteed return buffer.' },
    ],
  },
  {
    slug: 'santorini',
    name: 'Santorini Cruise Port Guide (2026) – What To Do In 1 Day',
    country: 'Greece',
    intro:
      'Santorini is iconic but tender logistics and cable-car queues can decide whether your port day feels magical or stressful.',
    crowdByMonth: 'Heavy crowds from Jun-Sep. May and Oct offer easier flow.',
    tenderWait: 'Tender waits can be 20-60 minutes during peak windows.',
    scamsWarning: 'Ignore unofficial “fast lane” queue sellers around cable car zone.',
    closures: 'Many businesses open late Sunday; museums may close early.',
    strikeRisk: 'Low-Medium. Ferry disruptions possible on high wind days.',
    localDishes: ['Fava purée', 'Tomatokeftedes', 'White eggplant dishes'],
    cafes: ['Kastro Oia Café', 'Galini Fira'],
    hiddenSpot: 'Pyrgos village alleys',
    instagramSpot: 'Oia blue domes',
    quickSnack: 'Gyro wrap near Fira bus station',
    attractions: [
      {
        name: 'Oia Village',
        distanceKm: 16,
        transport: 'Bus / Taxi',
        costRange: '€2-€45',
        durationHours: 3,
        walkingDifficulty: 'Moderate',
      },
      {
        name: 'Akrotiri',
        distanceKm: 13,
        transport: 'Taxi / Tour Bus',
        costRange: '€12-€60',
        durationHours: 2,
        walkingDifficulty: 'Easy',
      },
    ],
    faqs: [
      { q: 'Any tender tips for Santorini?', a: 'Take first tender off ship and return before 15:30 to avoid queues.' },
      { q: 'Is Santorini suitable for seniors?', a: 'Yes with taxi planning and reduced stair routes.' },
    ],
  },
]

export const premiumFeatures = {
  free: ['1 itinerary preview', 'Basic port highlights', 'Standard map links'],
  pro: [
    'Full AI itinerary and route optimizer',
    'Downloadable PDF + offline mode',
    'Budget intelligence calculator',
    'Return-to-Ship Safety Timer',
    'Live dock map routing',
  ],
}

export const blogPosts = [
  '10 Ways To Save €500 On Cruise Excursions',
  'How To Explore Rome From Civitavecchia Without A Tour',
  'The Biggest Cruise Port Mistakes Travelers Make',
  'How Much Time Do You REALLY Have In Port?',
  'Cruise Port Safety Playbook For Families',
  'DIY vs Ship Excursions: Real Price Breakdown',
  'Best Mediterranean Port Foods By Stop',
  'First-Time Cruiser Port Day Checklist',
  'How To Build The Perfect 6-Hour Port Plan',
  'Avoiding Tender Delays: Proven Tactics',
  'Cruise Budget Traps Nobody Talks About',
  'Best Photo Spots Near Major Cruise Ports',
  'Senior-Friendly Shore Day Planning',
  'Cruise Day Bags: What To Pack & Why',
  'How To Never Miss The Ship Again',
]

export const longTailRoutes = [
  'what-to-do-in-barcelona-cruise-port-in-6-hours',
  'is-naples-cruise-port-walkable',
  'santorini-cruise-port-tender-tips',
  'best-beaches-near-mykonos-cruise-port',
  'how-to-avoid-missing-cruise-ship-in-rome',
]

export const dbSchema = {
  ports: ['id', 'slug', 'name', 'country', 'terminal_name', 'tender', 'seasonality'],
  attractions: ['id', 'port_id', 'name', 'distance_km', 'duration_hours', 'tags'],
  restaurants: ['id', 'port_id', 'name', 'type', 'budget_level'],
  cruise_lines: ['id', 'name', 'support_email'],
  ships: ['id', 'cruise_line_id', 'name', 'capacity'],
  blog_posts: ['id', 'slug', 'title', 'category', 'content_md', 'seo_meta'],
  seo_pages: ['id', 'slug', 'intent', 'faq_jsonld', 'howto_jsonld'],
  itineraries: ['id', 'user_id', 'ship_id', 'port_id', 'timeline_json', 'budget_json'],
}
