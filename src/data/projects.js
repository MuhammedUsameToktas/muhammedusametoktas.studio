/**
 * MUT Portfolio — 100% Real Portfolio Resources Dataset
 * Every image and project entry comes directly from Portfolio Resources & CV.
 */

export const PROJECTS_DATA = [
  {
    id: '3d-models-renders',
    title: '3D Models & Renders',
    subtitle: 'Environments, Dioramas & Game Props',
    category: '3D Art',
    status: 'Portfolio Showcase',
    isPlaceholder: false,
    art: './portfolio/scifi-env.jpg',
    gallery: [
      { src: './portfolio/scifi-env.jpg', caption: 'Sci-Fi Environment Render' },
      { src: './portfolio/bedroom-3d.jpg', caption: 'Stylized Isometric Bedroom' },
      { src: './portfolio/mushrooms-3d.jpg', caption: 'Mushrooms in Bottle' },
      { src: './portfolio/container-3d-angle.jpg', caption: 'Game Lab Shipping Container' },
      { src: './portfolio/powerbox-3d.jpg', caption: 'Power Box 3D Prop' },
      { src: './portfolio/winebarrel-3d.jpg', caption: 'Wooden Wine Barrel' }
    ],
    roles: '3D Modeling · Texturing · Lighting & Rendering',
    format: 'Blender · Autodesk Maya · ZBrush',
    shortDesc:
      'Original 3D environments, stylized dioramas, and textured game-ready props crafted across Blender, Maya, ZBrush, and Substance.',
    fullDesc:
      'A collection of original 3D scenes and game-ready models spanning moody sci-fi environments, stylized lighting studies, and Substance-textured props including the Game Lab Shipping Container, Power Box, and Wine Barrel.',
    highlights: [
      {
        label: 'Environments & Lighting',
        detail: 'Sci-Fi canyon environment render, stylized isometric bedroom diorama, and glass bottle lighting study.'
      },
      {
        label: 'Props & Texturing',
        detail: 'Substance-textured Game Lab shipping container, modular power box, and wooden wine barrel models.'
      }
    ]
  },
  {
    id: 'part-time-guards',
    title: 'Part Time Guards',
    subtitle: 'Cooperative Medieval Fantasy',
    category: 'Games',
    status: 'In Development',
    isPlaceholder: false,
    art: './portfolio/iso-palace-25d.png',
    gallery: [
      { src: './portfolio/iso-palace-25d.png', caption: 'Isometric Palace Level Layout' },
      { src: './portfolio/winebarrel-3d.jpg', caption: 'Medieval Wooden Barrel Prop' }
    ],
    roles: 'Game Design · Game Development · Creative Direction · Project Management',
    format: '4-Player Co-op',
    shortDesc:
      'A cooperative medieval fantasy game where up to four friends protect and escort a king and his horse cart toward his kingdom.',
    fullDesc:
      'A cooperative medieval fantasy game where up to four friends protect and escort a king and his horse cart toward his kingdom. Currently paired with original level layout and medieval prop visuals from the portfolio archive while dedicated game screenshots are in production.',
    highlights: [
      {
        label: 'Core Concept',
        detail:
          'Up to four friends work together to protect and escort a king and his horse cart safely toward his kingdom.'
      },
      {
        label: 'Genre & Format',
        detail: 'Cooperative medieval fantasy adventure focused on teamwork and shared moments.'
      }
    ]
  },
  {
    id: 'ui-ux-design',
    title: 'Game UI / UX Design',
    subtitle: 'Sci-Fi Racing Cockpit HUD',
    category: 'UI / UX',
    status: 'Completed Study',
    isPlaceholder: false,
    art: './portfolio/ui-ux-hud.jpg',
    gallery: [
      { src: './portfolio/ui-ux-hud.jpg', caption: 'Colored Retro CRT Racing HUD' }
    ],
    roles: 'UI / UX Design · Visual Direction',
    format: 'Game Interface Design',
    shortDesc:
      'Diegetic cockpit HUD concept for a high-speed sci-fi racer featuring lap timing, shield telemetry, track radar, and CRT display texture.',
    fullDesc:
      'A complete diegetic game interface study designed around instant legibility at high speeds—combining retro-futuristic cockpit framing, track radar, lap splits, speed readout, and charge indicators.',
    highlights: [
      {
        label: 'Information Hierarchy',
        detail: 'Structured peripheral telemetry panels keep the central forward sightline unobstructed.'
      },
      {
        label: 'Visual Identity',
        detail: 'Custom angled frames, green phosphor CRT glow, and readable numeric typography.'
      }
    ]
  },
  {
    id: '2d-levels-pixel-art',
    title: '2D Levels & Pixel Art',
    subtitle: 'Platformer Tilesets & Scenes',
    category: '2D & Level Design',
    status: 'Portfolio Showcase',
    isPlaceholder: false,
    art: './portfolio/pixel-level.png',
    gallery: [
      { src: './portfolio/pixel-level.png', caption: 'Platformer Level Tileset Layout' },
      { src: './portfolio/pixel-forest-2d.png', caption: 'Night Magic Forest Scene' },
      { src: './portfolio/iso-palace-25d.png', caption: 'Isometric Palace Blockout' }
    ],
    roles: 'Level Design · 2D Art · Tileset Design',
    format: 'Aseprite · 2D Level Design',
    shortDesc:
      'Modular pixel-art tilesets, multi-tier platformer level layouts, and atmospheric 2D environments built in Aseprite.',
    fullDesc:
      'Original 2D game design work exploring modular tileset construction, readable platformer traversal paths, hazard contrast, and atmospheric pixel-art scenes.',
    highlights: [
      {
        label: 'Modular Tilesets',
        detail: 'Reusable terrain, cliff, waterfall, and foliage tiles built for clean level assembly.'
      },
      {
        label: 'Spatial Readability',
        detail: 'Clear figure-ground contrast separating playable surfaces, portals, and background layers.'
      }
    ]
  },
  {
    id: 'character-concept-design',
    title: 'Character & Concept Art',
    subtitle: '2D Characters, Sketches & Worlds',
    category: '2D & Level Design',
    status: 'Portfolio Showcase',
    isPlaceholder: false,
    art: './portfolio/character-sheet-2d.jpg',
    gallery: [
      { src: './portfolio/character-sheet-2d.jpg', caption: 'Character & World Concept Sheet' },
      { src: './portfolio/cyborg-2d.png', caption: 'Cyborg Robot Character' },
      { src: './portfolio/standing-robot-2d.png', caption: 'Standing Robot Sketch' },
      { src: './portfolio/robot-arm-2d.png', caption: 'Mechanical Arm Design' }
    ],
    roles: 'Game Preproduction · Character Design',
    format: '2D Concept Art',
    shortDesc:
      'Hand-drawn character silhouettes, robotic creatures, mechanical props, and world sketches created during game preproduction.',
    fullDesc:
      'Original hand-drawn preproduction explorations spanning expressive robot characters, mechanical limbs, enemy concepts, and vibrant environment silhouettes.',
    highlights: [
      {
        label: 'Preproduction Exploration',
        detail: 'Rapid visual ideation translating gameplay roles into distinctive character shapes.'
      },
      {
        label: 'Playful Identity',
        detail: 'Expressive hand-inked linework and bold silhouettes crafted for memorable indie worlds.'
      }
    ]
  },
  {
    id: 'toy-physical-design',
    title: 'Toy Design Prototype',
    subtitle: 'Physical Articulated Character Craft',
    category: 'Design Studies',
    status: 'Physical Prototype',
    isPlaceholder: false,
    art: './portfolio/toy-prototype.jpg',
    gallery: [
      { src: './portfolio/toy-prototype.jpg', caption: 'Handcrafted Articulated Mecha Prototype' }
    ],
    roles: 'Physical Prototyping · Character Form',
    format: 'Physical Toy Design',
    shortDesc:
      'Handcrafted articulated physical character prototype translating stylized winged mecha proportions into tactile 3D form.',
    fullDesc:
      'A physical toy design study exploring character silhouette, articulated limb construction, and real-world proportions by hand-building a winged robot figure.',
    highlights: [
      {
        label: 'Tactile Form Study',
        detail: 'Bridges 2D character concepts and 3D spatial proportions through hands-on physical assembly.'
      },
      {
        label: 'Articulation & Silhouette',
        detail: 'Distinctive winged profile and segmented mechanical limbs designed for expressive posing.'
      }
    ]
  }
];

export const CATEGORIES = ['All', '3D Art', 'Games', 'UI / UX', '2D & Level Design', 'Design Studies'];
