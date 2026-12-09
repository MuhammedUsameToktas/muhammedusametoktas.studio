/**
 * Dottopus Game Design Club — Events Production & Community Archive (2023–2026)
 * Co-founded by Muhammed Usame Toktaş & Cennet Gizmen at İstinye University.
 *
 * Content rules:
 * - Original event titles preserved verbatim.
 * - Unconfirmed dates are flagged internally (`dateConfirmed: false`, `internalNote`)
 *   so they can be updated cleanly without presenting unverified facts.
 * - Optional `gallery` array on each event is ready for additional event photography.
 */

export const DOTTOPUS_COMMUNITY = {
  name: 'Dottopus Game Design Club',
  institution: 'İstinye University',
  period: '2023–2026',
  role: 'Co-Founder & Event Organizer',
  coFounder: 'Cennet Gizmen',
  summary:
    'Co-founded with Cennet Gizmen at İstinye University, Dottopus grew from a student club into a multi-year game development community and event production initiative spanning 2023 to 2026. Across 24 organized game jams, workshops, conferences, hackathons, and community gatherings, my work focused on event production, team coordination, inter-community collaborations, and on-site operations.',
  statusNote:
    'Dottopus Game Design Club (2023–2026) is presented as a former co-founded community and event production portfolio rather than a current active position.',
  capabilities: [
    'Event Planning & Management',
    'Community Building',
    'Game Jam Organization',
    'Workshops & Conferences',
    'Team Coordination',
    'Inter-Community Collaborations',
    'On-Site Event Operations',
    'Creative Direction'
  ],
  links: [
    {
      label: 'Website',
      handle: 'dottopus.com',
      url: 'https://www.dottopus.com/'
    },
    {
      label: 'LinkedIn',
      handle: 'company/dottopus',
      url: 'https://tr.linkedin.com/company/dottopus'
    },
    {
      label: 'Instagram',
      handle: '@dottopus',
      url: 'https://www.instagram.com/dottopus/'
    },
    {
      label: 'itch.io',
      handle: 'dottopus.itch.io',
      url: 'https://dottopus.itch.io/'
    },
    {
      label: 'Fiuby',
      handle: '@dottopus',
      url: 'https://fiuby.com/@dottopus'
    },
    {
      label: 'Global Game Jam',
      handle: 'users/dottopus',
      url: 'https://globalgamejam.org/users/dottopus'
    }
  ]
};

export const EVENT_CATEGORIES = [
  'All',
  'Game Jams',
  'Workshops',
  'Conferences',
  'Community Events',
  'Hackathons'
];

export const EVENT_YEARS = ['All', '2026', '2025', '2024', '2023'];

export const EVENTS_DATA = [
  // =========================================================================
  // 2026
  // =========================================================================
  {
    id: 'global-game-jam-2026',
    title: 'Global Game Jam 2026 – Dottopus x ÜNOG',
    year: '2026',
    category: 'Game Jams',
    categoryLabel: 'International Game Jam',
    dateDisplay: 'January 30 – February 1, 2026',
    dateConfirmed: true,
    internalNote: 'Official event dates, venue, format, and organizer listing verified via Global Game Jam.',
    caption: '48 hours. Countless ideas. One global game development community.',
    description:
      'A hybrid Global Game Jam organized in collaboration between Dottopus and ÜNOG at İstinye University Vadi H Campus and online through Discord. The event brought together university students, indie developers, hobbyists, and first-time creators to develop original games during the worldwide 48-hour game development event. The physical event accommodated up to 150 participants, while online participation was also available. The organization focused on community building, mentorship, teamwork, and making game development accessible to a wider audience.',
    poster: './portfolio/events/global-game-jam-2026.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [
      { label: 'Format & Venue', detail: 'Hybrid — İstinye University Vadi H Campus & Discord' },
      { label: 'Collaboration', detail: 'Co-organized by Dottopus and ÜNOG' },
      { label: 'Scale', detail: 'Physical venue capacity up to 150 participants alongside online participation' }
    ],
    gallery: []
  },

  // =========================================================================
  // 2025
  // =========================================================================
  {
    id: 'snowberry-game-jam-2025',
    title: 'SnowBerry Game Jam',
    year: '2025',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: 'December 26–28, 2025',
    dateConfirmed: true,
    internalNote: 'Confirmed dates; itch.io jam page records 27 entries.',
    caption: 'A winter collaboration between creative communities.',
    description:
      'A three-day game development event organized through a collaboration between Dottopus and Gedik. Developers, artists, designers, and storytellers came together to build original games from scratch, emphasizing teamwork, rapid prototyping, and experimentation.',
    poster: './portfolio/events/snowberry-game-jam.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [
      { label: 'Collaboration', detail: 'Joint winter game jam organized by Dottopus and Gedik' },
      { label: 'Recorded Entries', detail: '27 entries recorded on the itch.io jam listing' }
    ],
    gallery: []
  },
  {
    id: 'game-awards-2025',
    title: 'Game Awards 2025',
    year: '2025',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'A night celebrating the best of the gaming industry.',
    description:
      "A community watch party celebrating The Game Awards 2025. Participants gathered to follow the ceremony, discover upcoming games, celebrate industry achievements, and share their reactions to the year's biggest announcements.",
    poster: './portfolio/events/game-awards-2025.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'halloween-game-jam-2025',
    title: 'Halloween Game Jam 2025',
    year: '2025',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: 'October 31 – November 2, 2025',
    dateConfirmed: true,
    internalNote: 'Advertised event dates; itch.io listing records 45 entries and 33 submissions.',
    caption: 'Possession, paranoia, and games from the other side.',
    description:
      'A Halloween-themed game development marathon organized by Dottopus at İstinye University Vadi H Campus. With the theme Possession, participants explored horror, supernatural storytelling, and unsettling gameplay concepts to create original games. The event also featured cosplay-related activities and a creative community atmosphere.',
    poster: './portfolio/events/halloween-game-jam-2025.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [
      { label: 'Venue & Theme', detail: 'İstinye University Vadi H Campus · Theme: Possession' },
      { label: 'Recorded Entries', detail: '45 entries and 33 submissions recorded on itch.io' }
    ],
    gallery: []
  },
  {
    id: 'jamination-8-game-jam',
    title: 'Jamination 8 Game Jam',
    year: '2025',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: 'October 17–19, 2025',
    dateConfirmed: true,
    internalNote: 'Confirmed dates; itch.io event listing records 65 entries.',
    caption: 'Multiple communities. One shared creative challenge.',
    description:
      'The eighth edition of the Jamination game jam series, organized through collaboration between multiple university game development communities, including Dottopus and ÜNOG. The event connected developers across Istanbul, Ankara, and İzmir, with simultaneous physical locations and online participation.',
    poster: './portfolio/events/jamination-8-game-jam.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [
      { label: 'Multi-City Format', detail: 'Simultaneous physical locations in Istanbul, Ankara, and İzmir plus online participation' },
      { label: 'Collaboration', detail: 'Co-organized across university game development communities including Dottopus and ÜNOG' },
      { label: 'Recorded Entries', detail: '65 entries recorded on the itch.io event listing' }
    ],
    gallery: []
  },
  {
    id: 'dottopus-game-jam-2025',
    title: 'Dottopus Game Jam 2025',
    year: '2025',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: 'August 1–6, 2025 · TBC',
    dateConfirmed: false,
    internalNote: 'Dates need confirmation; matching online listing shows Aug 1–6, 2025 and 5 entries.',
    caption: 'A creative challenge built around teamwork and experimentation.',
    description:
      'A Dottopus-organized game development challenge where participants worked in teams to create original games. The event encouraged rapid prototyping, collaboration, and creative problem-solving.',
    poster: './portfolio/events/dottopus-game-jam-2025.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'cosplay-party-2025',
    title: 'Cosplay Party 2025',
    year: '2025',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Step into character and celebrate gaming culture.',
    description:
      'A community celebration of gaming, anime, and pop culture through cosplay, costumes, social activities, and shared experiences. An opportunity for participants to express their creativity and connect with fellow enthusiasts.',
    poster: './portfolio/events/cosplay-party-2025.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'character-concept-art-workshop',
    title: 'Character Concept Art Workshop',
    year: '2025',
    category: 'Workshops',
    categoryLabel: 'Workshop',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'From imagination to character design.',
    description:
      'An educational workshop exploring the fundamentals of character concept art, visual development, and creative design. Participants had the opportunity to learn about developing characters through sketches, visual references, and artistic exploration.',
    poster: './portfolio/events/character-concept-art-workshop.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'dottopus-game-night-sleepless-edition',
    title: 'Dottopus Game Night – Sleepless Edition',
    year: '2025',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'One night. Endless games. Zero sleep.',
    description:
      'An extended gaming night bringing the Dottopus community together for multiplayer games, friendly competition, social activities, and shared entertainment. A community-focused experience designed to connect students beyond game development.',
    poster: './portfolio/events/dottopus-game-night-sleepless-edition.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'exploring-xr',
    title: 'Exploring XR',
    year: '2025',
    category: 'Workshops',
    categoryLabel: 'Talk / Workshop',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Exploring the next dimension of interactive experiences.',
    description:
      'An event introducing participants to Extended Reality (XR), including Virtual Reality (VR), Augmented Reality (AR), and emerging immersive technologies. An opportunity to explore how these technologies can shape the future of interactive media and game development.',
    poster: './portfolio/events/exploring-xr.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'game-actor-conference',
    title: 'Game Actor Conference',
    year: '2025',
    category: 'Conferences',
    categoryLabel: 'Conference',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Bringing characters to life through performance.',
    description:
      'A conference exploring acting and performance in video games, focusing on how voice acting, character interpretation, and performance contribute to immersive storytelling and memorable gaming experiences.',
    poster: './portfolio/events/game-actor-conference.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'game-localization-in-turkey',
    title: 'Game Localization in Turkey',
    year: '2025',
    category: 'Conferences',
    categoryLabel: 'Industry Talk',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: "Making games speak every player's language.",
    description:
      'An industry-focused event exploring game localization in Türkiye, discussing translation, cultural adaptation, language accessibility, and the importance of connecting games with players across different markets.',
    poster: './portfolio/events/game-localization-in-turkey.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'gartic-phone-night',
    title: 'Gartic Phone Night',
    year: '2025',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Terrible drawings. Hilarious misunderstandings.',
    description:
      'A casual online and community gaming session centered around Gartic Phone. Participants played drawing and guessing games, creating funny interpretations and unexpected results while enjoying a relaxed social environment.',
    poster: './portfolio/events/gartic-phone-night.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'patch-your-energy',
    title: 'Patch Your Energy',
    year: '2025',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2025 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date and specific activities to be confirmed.',
    caption: 'Take a break, recharge, and reconnect.',
    description:
      'A community-focused event designed to give participants a break from their usual routines, encouraging social interaction, relaxation, and positive energy through shared activities.',
    poster: './portfolio/events/patch-your-energy.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },

  // =========================================================================
  // 2024
  // =========================================================================
  {
    id: 'game-awards-2024',
    title: 'Game Awards 2024',
    year: '2024',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: 'December 2024 · Exact Date TBC',
    dateConfirmed: false,
    internalNote: 'December 2024 — exact date to confirm.',
    caption: 'Celebrating another year of unforgettable games.',
    description:
      'A gaming community gathering organized around The Game Awards 2024. Participants came together to watch the ceremony, discuss nominees and winners, discover new announcements, and celebrate the creativity and achievements of the video game industry.',
    poster: './portfolio/events/game-awards-2024.jpg',
    landscape: true,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'dot-hackathon-2024',
    title: 'DOT Hackathon 2024',
    year: '2024',
    category: 'Hackathons',
    categoryLabel: 'Hackathon',
    dateDisplay: '2024 · Date Verification Pending',
    dateConfirmed: false,
    internalNote:
      'Date needs verification: earlier record references a DOT Hackathon (Body Horror theme) on May 30–June 1, 2025 in collaboration with Fiuby.',
    caption: 'Think fast. Build together. Push creative boundaries.',
    description:
      'A collaborative hackathon focused on rapid development, experimentation, and teamwork. Participants worked together to turn creative concepts into functional projects under time constraints.',
    poster: './portfolio/events/dot-hackathon-2024.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'rio-de-jamerio-game-jam-2024',
    title: 'Rio de Jamerio Game Jam 2024',
    year: '2024',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2024 · Date Verification Pending',
    dateConfirmed: false,
    internalNote:
      'Date discrepancy to verify: earlier record places the fourth RioDeJameiro event on February 28–March 2, 2025 at Vadi H Campus.',
    caption: 'A creative marathon where every idea has a chance to shine.',
    description:
      'A collaborative game development marathon where participants formed teams and created original games through rapid prototyping, experimentation, and teamwork.',
    poster: './portfolio/events/rio-de-jamerio-game-jam-2024.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'spooky-game-jam-2024',
    title: 'Spooky Game Jam 2024',
    year: '2024',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2024 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Turning creepy ideas into interactive experiences.',
    description:
      'A horror-inspired creative challenge inviting participants to explore spooky themes, unsettling atmospheres, and unusual gameplay concepts while developing original games in teams.',
    poster: './portfolio/events/spooky-game-jam-2024.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'tangerine-game-jam-2024',
    title: 'Tangerine Game Jam 2024',
    year: '2024',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2024 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'A burst of creativity, collaboration, and game development.',
    description:
      'A themed game jam organized by Dottopus, bringing together creative minds to experiment with game mechanics, explore new concepts, and develop original games within a collaborative environment.',
    poster: './portfolio/events/tangerine-game-jam-2024.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'the-4th-awakens-2024',
    title: 'The 4th Awakens 2024',
    year: '2024',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2024 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact date and specific event activities to be confirmed.',
    caption: 'A galaxy of games, creativity, and community.',
    description:
      'A themed community event bringing together gaming enthusiasts for a shared experience inspired by science fiction and gaming culture.',
    poster: './portfolio/events/the-4th-awakens-2024.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },

  // =========================================================================
  // 2023
  // =========================================================================
  {
    id: 'game-awards-2023',
    title: 'Game Awards 2023',
    year: '2023',
    category: 'Community Events',
    categoryLabel: 'Community Event',
    dateDisplay: '2023 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Celebrating the games that inspire us.',
    description:
      "A community gathering centered around The Game Awards, bringing game enthusiasts together to watch the ceremony, celebrate the year's achievements, discuss nominated games, and share their passion for the gaming industry.",
    poster: './portfolio/events/game-awards-2023.jpg',
    landscape: true,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'winter-game-jam-2023',
    title: 'Winter Game Jam 2023',
    year: '2023',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2023 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Ending the year by creating games together.',
    description:
      'A winter-themed game development event bringing students and aspiring developers together for a collaborative creative challenge. Participants formed teams, explored new ideas, and developed playable projects within a limited timeframe.',
    poster: './portfolio/events/winter-game-jam-2023.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'halloween-game-jam-2023',
    title: 'Halloween Game Jam 2023',
    year: '2023',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2023 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'A spooky weekend of creativity and game development.',
    description:
      'A Halloween-themed game jam where participants collaborated to create original games inspired by spooky concepts, horror aesthetics, and imaginative storytelling. Combining game development with a seasonal community experience.',
    poster: './portfolio/events/halloween-game-jam-2023.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  },
  {
    id: 'dottopus-game-jam-2023',
    title: 'Dottopus Game Jam 2023',
    year: '2023',
    category: 'Game Jams',
    categoryLabel: 'Game Jam',
    dateDisplay: '2023 · Date TBC',
    dateConfirmed: false,
    internalNote: 'Exact event date to be confirmed.',
    caption: 'Where ideas turn into playable experiences.',
    description:
      'A collaborative game development event bringing together aspiring game developers, designers, and artists to create games, experiment with ideas, and work in teams. An early event in building the Dottopus game development community.',
    poster: './portfolio/events/dottopus-game-jam-2023.jpg',
    landscape: false,
    role: 'Co-Founder & Event Organizer',
    highlights: [],
    gallery: []
  }
];
