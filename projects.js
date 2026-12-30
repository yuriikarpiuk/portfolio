// Edit projects here. Images live in img/<id>-<n>.webp (full) and img/<id>-<n>-s.webp (small).
//   genres   shown on the card and used by the genre filter; new genres appear there by themselves
//   shots    how many images the project has, numbered from 0; image 0 is the cover
//   stage    image number used as the big background on the first screen
//   featured shows the project on the first-screen shelf
//   videos   { yt: "<YouTube id>", label } or { file: "video/x.mp4", poster: <image number>, label }
const PROJECTS = [
  {
    id: "jiglive", title: "JigLive: Jigsaw Video Puzzle", short: "JigLive", type: "Mobile",
    genres: ["Puzzle"],
    platforms: "iOS, Android", metric: "4.8 rating on Google Play", accent: "#ffb52e",
    featured: true, stage: 0, shots: 7,
    line: "Jigsaw puzzles where every picture is a moving video.",
    points: [
      "Built LiveOps features: Live Events, Races, Daily Challenges, rewards, progression and limited-time content.",
      "Developed gameplay, UI, in-app purchases and engagement systems.",
      "Fixed bugs and ANRs, and optimized performance, memory use and stability."
    ],
    videos: [{ yt: "1nWWdbkaacQ", label: "Trailer" }],
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=games.burny.jiglive.jigsaw.video.puzzle"],
      ["App Store", "https://apps.apple.com/ua/app/jiglive-video-jigsaw-puzzle/id6761056847"]
    ]
  },
  {
    id: "death-horizon-reloaded", title: "Death Horizon: Reloaded", short: "Death Horizon: Reloaded", type: "VR / MR",
    genres: ["Shooter"],
    platforms: "Quest, Pico, SteamVR", metric: "500,000+ downloads in the first year", accent: "#ff6a5e",
    featured: true, stage: 1, shots: 4,
    line: "Zombie shooter that held #1 in its Oculus Store category for a few months.",
    points: [
      "Contributed to a title with 500,000+ downloads in its first year and a 4.5+ rating on the Oculus Store.",
      "Designed and optimized rendering and shaders, improving performance by about 40%.",
      "Implemented cross-platform support for Quest, Pico and SteamVR.",
      "Developed multiplayer and network systems, and mixed reality features."
    ],
    videos: [{ yt: "q0FwZiLpsbc", label: "Official trailer" }, { yt: "l15-pVczbHM", label: "Quest 3 and 3S update" }],
    links: []
  },
  {
    id: "you-are-ghost", title: "You Are Ghost", short: "You Are Ghost", type: "VR / MR",
    genres: ["Sandbox"],
    platforms: "Meta Quest", metric: "4.7 rating on Meta Store", accent: "#4fe3ee",
    featured: true, stage: 1, shots: 6,
    line: "Physics sandbox where you haunt a house and prank Grandpa.",
    points: [
      "Delivered a highly rated sandbox game on the Meta Store.",
      "Focused on gameplay systems, performance and player experience.",
      "Improved retention through gameplay iteration and feature optimization."
    ],
    videos: [{ yt: "Tw2uotV5bak", label: "Gameplay by Fudgy" }, { yt: "Z50VJ3oAsBs", label: "Early access gameplay by 99TH VR" }],
    links: [["Meta Store", "https://www.meta.com/experiences/you-are-ghost/9102560149856027/"]]
  },
  {
    id: "video-solitaire", title: "Video Solitaire: Live Cards", short: "Video Solitaire", type: "Mobile",
    genres: ["Puzzle", "Card"],
    platforms: "iOS, Android", metric: "4.8 rating on Google Play", accent: "#8fe05a",
    featured: true, stage: 0, shots: 7,
    line: "Solitaire where matching cards come together into video scenes.",
    points: [
      "Developed and maintained core puzzle gameplay, Daily Rewards, Events, Tournaments and Races, missions and progression.",
      "Worked on content releases, bug fixing, ANR and crash investigation, performance and stability."
    ],
    videos: [{ yt: "7Fr0UvRVBVI", label: "Trailer" }],
    links: [
      ["Google Play", "https://play.google.com/store/apps/details?id=games.burny.solitaire.video.jigsaw.puzzle"],
      ["App Store", "https://apps.apple.com/ua/app/video-solitaire-cards-game/id6762663951"]
    ]
  },
  {
    id: "scout-camp", title: "Scout Camp: Infinite Nights", short: "Scout Camp", type: "VR / MR",
    genres: ["Survival"],
    platforms: "Meta Quest", metric: "4.6 rating on Meta Store", accent: "#ff9345",
    featured: true, stage: 1, shots: 6,
    line: "Co-op survival in a forest that gets worse every night. Now on the store as Survival Camp.",
    points: [
      "Designed the multiplayer architecture on Photon: matchmaking, lobby and sync.",
      "Improved connection stability and reduced latency issues.",
      "Implemented the in-game economy and IAP systems, increasing monetization efficiency.",
      "Built scalable backend integrations for cloud save and progression."
    ],
    videos: [{ yt: "e4ATFaKkB9k", label: "Trailer" }],
    links: [["Meta Store", "https://www.meta.com/experiences/survival-camp/25034864159482938/"]]
  },
  {
    id: "cyberfusion", title: "Death Horizon: Cyberfusion", short: "Cyberfusion", type: "VR / MR",
    genres: ["Shooter"],
    platforms: "Quest, Pico, SteamVR", metric: "", accent: "#ffa04d",
    featured: true, stage: 1, shots: 3,
    line: "The cyberpunk chapter of the Death Horizon series.",
    points: [
      "Contributed to architecture design and cross-platform porting to Quest, Pico and SteamVR.",
      "Implemented weapon systems and modular gameplay features.",
      "Optimized performance and kept the game consistent across platforms."
    ],
    videos: [{ yt: "Vac6v6asx6o", label: "Launch trailer" }],
    links: []
  },
  {
    id: "death-horizon-vr", title: "Death Horizon VR", short: "Death Horizon VR", type: "VR / MR",
    genres: ["Shooter"],
    platforms: "Oculus Go, Gear VR, Daydream", metric: "100K+ downloads in Oculus Store", accent: "#ff6a5e",
    shots: 3,
    line: "The original mobile VR shooter. Audience Choice at Casual Connect Kyiv 2017.",
    points: [
      "Delivered a VR shooter across Oculus Go, Gear VR and Daydream.",
      "Implemented AI behavior, weapon systems and animation pipelines.",
      "Optimized graphics and performance for mobile VR devices."
    ],
    videos: [{ yt: "6Jvt8SQYQRQ", label: "Trailer" }],
    links: []
  },
  {
    id: "button-up", title: "Puxers / Button Up", short: "Puxers / Button Up", type: "Mobile",
    genres: ["Puzzle"],
    platforms: "Mobile", metric: "1M+ downloads", accent: "#ffb52e",
    shots: 5,
    line: "Physics puzzle: flick the buttons, chain the hits.",
    points: [
      "Delivered a puzzle game with 1M+ downloads on mobile platforms.",
      "Implemented physics-based gameplay systems and animations.",
      "Integrated ad monetization, balancing UX and revenue."
    ],
    videos: [{ yt: "sOnG66w7ayY", label: "Button Up preview" }, { yt: "FdMkqppldX0", label: "Puxers preview" }],
    links: []
  },
  {
    id: "zombie-harvest", title: "Zombie Harvest", short: "Zombie Harvest", type: "Mobile",
    genres: ["Action"],
    platforms: "Android", metric: "10M+ downloads on Google Play", accent: "#ff6a5e",
    shots: 5,
    line: "Armed vegetables defend the farm from zombies.",
    points: [
      "Worked across the whole game, covering all areas of Unity development.",
      "Integrated third-party services and in-app purchases.",
      "Prepared and shipped game updates."
    ],
    videos: [{ yt: "LBYg5zxXZmk", label: "Official trailer" }],
    links: [["Google Play", "https://play.google.com/store/apps/details?id=com.creativemobile.zombieharvest"]]
  },
  {
    id: "polar-jam", title: "Polar Jam", short: "Polar Jam", type: "Mobile",
    genres: ["Arcade"],
    platforms: "Mobile", metric: "", accent: "#5cc8ff",
    shots: 4,
    line: "Arcade action on the ice, taken from prototype to release.",
    points: [
      "Delivered the full cycle, from prototype to release.",
      "Designed and implemented gameplay systems, UI and progression mechanics.",
      "Integrated ads and social features with the Facebook SDK."
    ],
    videos: [{ yt: "TkFoC_8bcxY", label: "Trailer" }, { yt: "AJ0IR90N9uE", label: "Gameplay video" }],
    links: []
  },
  {
    id: "battlesheep", title: "Battlesheep", short: "Battlesheep", type: "Mobile",
    genres: ["Arcade", "Action"],
    platforms: "iOS, Android", metric: "100K+ downloads", accent: "#8fe05a",
    shots: 2,
    line: "Legacy game rebuilt in C# with a new UI.",
    points: [
      "Migrated a legacy project from UnityScript to C#, improving maintainability and performance.",
      "Redesigned the UI and refactored core systems.",
      "Integrated ads and analytics to support monetization."
    ],
    videos: [{ yt: "C8XlwwGl_HI", label: "Gameplay video" }],
    links: []
  },
  {
    id: "spintowin", title: "SpinToWin Slots", short: "SpinToWin Slots", type: "Mobile",
    genres: ["iGaming"],
    platforms: "iOS, Android", metric: "", accent: "#ff6a5e",
    shots: 2,
    line: "Themed slot machines with bonus games.",
    points: [
      "Implemented UI systems and gameplay features in a large-scale production environment.",
      "Worked with cross-functional teams to deliver a polished user experience."
    ],
    videos: [{ yt: "mLcefrJyHyg", label: "Preview" }],
    links: []
  },
  {
    id: "fishing-reality", title: "Fishing Reality: The Awesome Catch", short: "Fishing Reality", type: "AR",
    genres: ["Simulation"],
    platforms: "Mobile AR", metric: "", accent: "#7fd94a",
    shots: 3,
    line: "Point the phone at any picture and it becomes a fishing pond.",
    points: [
      "Implemented AR features with the Vuforia SDK.",
      "Designed shaders, animations and gameplay systems.",
      "Delivered an interactive AR experience with optimized performance."
    ],
    videos: [{ file: "video/fishing-reality.mp4", poster: 0, label: "AR gameplay video" }],
    links: []
  }
];
