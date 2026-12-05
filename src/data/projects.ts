import type { Project, TagName } from '../types';

export const ALL_TAGS: TagName[] = ['HCI', 'Civil Eng', 'Design', 'iOS', 'Medical', 'ML', 'Dev'];

export const TAG_COL: Record<TagName, string> = {
  'HCI': '#F0506E',
  'Civil Eng': '#E8604A',
  'Design': '#E84060',
  'iOS': '#DA3055',
  'Medical': '#D02848', 
  'ML': '#C82040',
  'Dev': '#B81838',
};

export const PROJECTS: Project[] = [

  {
    title: 'AllClear',
    subtitle: 'SNU Club Discovery App',
    period: 'Sep 2025 – Present',
    role: 'Mobile Developer (React Native)',
    venue: 'App Store Released',
    tags: ['Dev'],
    cg: 'cg9',
    thumbnail: '/projects/AllClear/img/1.png',
    links: [
      { label: 'GitHub', href: 'https://github.com/wafflestudio/allclear-app' },
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/%EC%84%9C%EC%9A%B8%EB%8C%80-%EB%AA%A8%EB%93%A0-%EB%8F%99%EC%95%84%EB%A6%AC-%EC%98%AC%ED%81%B4/id6461214029' },
    ],
    bullets: [],
    body: [
      { type: 'image-row', images: [
        { src: '/projects/AllClear/img/1.png' },
        { src: '/projects/AllClear/img/2.png' },
        { src: '/projects/AllClear/img/3.png' },
        { src: '/projects/AllClear/img/4.png' },
        { src: '/projects/AllClear/img/5.png' },
      ]},
      { type: 'text', content: 'AllClear brings together recruitment schedules, activity descriptions, and event information for all student clubs at Seoul National University. Maintained by Waffle Studio, SNU\'s largest student development organization, the app serves as the primary discovery channel for students navigating SNU\'s hundreds of registered clubs.' },
      { type: 'heading', content: 'A Closer Look' },
      { type: 'subheading', content: 'Infrastructure Migration' },
      { type: 'text', content: 'The app was originally distributed under a different organization\'s Apple Developer account. Migration to Waffle Studio\'s account required resolving code signing conflicts across development and distribution certificates, updating provisioning profiles for all build targets, and reconfiguring the deployment pipeline without service interruption for the existing user base.' },
      { type: 'subheading', content: 'Admin Feature Task Force' },
      { type: 'text', content: 'The Admin TF defined and built the club administrator interface, which allows club leaders to manage profiles, update recruitment schedules, and push event announcements. The work involved translating ambiguous product requirements into concrete API contracts and UI specifications before implementation began.' },
      { type: 'role', bullets: [
        'Contributed to the Apple Developer account migration by resolving code signing and provisioning issues and maintaining deployment continuity.',
        'Leading the Admin Feature TF: defined requirements, drove product decisions between design and backend, and coordinated implementation.',
      ]},
    ],
  },

  {
    title: 'Siksha',
    subtitle: 'SNU Dining Information App',
    period: 'Mar 2024 – Present',
    role: 'iOS Developer',
    venue: 'App Store Released',
    tags: ['iOS', 'Dev'],
    cg: 'cg6',
    thumbnail: '/projects/Siksha/thumbnail.png',
    links: [
      { label: 'GitHub', href: 'https://github.com/wafflestudio/siksha-ios' },
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/%EC%8B%9D%EC%83%A4-%EC%84%9C%EC%9A%B8%EB%8C%80%ED%95%99%EA%B5%90-%EC%8B%9D%EB%8B%A8-%EC%95%B1/id1032700617' },
    ],
    bullets: [],
    body: [
      { type: 'image-row', images: [
        { src: '/projects/Siksha/img/1.png' },
        { src: '/projects/Siksha/img/2.png' },
        { src: '/projects/Siksha/img/3.png' },
        { src: '/projects/Siksha/img/4.png' },
        { src: '/projects/Siksha/img/5.png' },
      ]},
      { type: 'text', content: 'Siksha is a daily-use dining app for 10,000+ students that aggregates cafeteria menus, opening hours, and peer ratings across Seoul National University\'s dining facilities. It is maintained by Waffle Studio as a long-running production service with a codebase spanning multiple years and generations of contributors.' },
      { type: 'heading', content: 'A Closer Look' },
      { type: 'subheading', content: 'KakaoTalk Menu Sharing' },
      { type: 'text', content: 'A menu sharing feature via KakaoTalk integrates with the primary communication channel used across SNU\'s student community. Implementation required updating the KakaoTalk SDK (the existing integration was built on a deprecated version), designing a shareable message card format, and building the share flow into the existing menu detail screen without disrupting adjacent views.' },
      { type: 'subheading', content: 'Review Management: Three Structural Problems' },
      { type: 'text', content: 'The "my reviews" screen exposed three layered issues. The review list API returned only mealId while the codebase expected a full Meal object everywhere, requiring a new getMenuFromId() method. The review compose view was built write-only, making edit mode architecturally impossible. The fix split the entry path into create and edit modes, with edit injecting existing review data as initial state. Finally, the update API only accepted images as binary uploads, meaning unchanged images had to be re-downloaded and re-uploaded on every save, degrading quality over iterations. This last issue was escalated to the backend team and added to the backlog with a concrete proposed fix.' },
      { type: 'role', bullets: [
        'Proposed and implemented KakaoTalk menu sharing, from updating the SDK to building the sharing UI.',
        'Configured Fastlane for Apple certificate management.',
        { text: 'Built the review management screen, resolving three cascading architecture issues.', sub: [
          'Added getMenuFromId() to fetch full Meal objects on demand because the review list API returned only mealId',
          'Split the write-only review compose view into create and edit modes, with existing review data supplied to edit mode',
          'Escalated the image update API’s full binary re-upload requirement to the backend team with a proposed fix',
        ]},
        'Contributed to design renewal and feature additions across several release cycles.',
      ]},
    ],
  },

  {
    title: 'MATHENA',
    subtitle: 'Mamba-based Dental Anatomy Hierarchical Estimator',
    period: '2026',
    role: 'Co-author',
    venue: 'Under review',
    tags: ['Medical', 'ML'],
    pinned: true,
    cg: 'cg2',
    thumbnail: '/projects/MATHENA/thumbnail.png',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2604.00537' },
    ],
    bullets: [],
    body: [
      { type: 'text', content: 'Dental diagnosis from panoramic radiographs (OPGs) requires coordinating four tasks simultaneously: tooth detection, caries segmentation, anomaly detection, and dental developmental staging. Most prior work addresses these independently, with models that either lack global context or incur prohibitive computational overhead. MATHENA is a unified framework built on Mamba\'s linear-complexity State Space Models (SSM), addressing all four tasks within a single architecture. It integrates MATHE, a multi-resolution SSM-driven tooth detector using directional Vision State Space (VSS) blocks for O(N) global context modeling, and HENA, a lightweight Mamba-UNet with a triple-head architecture for per-tooth multi-task analysis.' },
      { type: 'image', src: '/projects/MATHENA/thumbnail.png', caption: 'Quantitative results on the PARTHENON benchmark: (a) MATHE variants outperform baselines in tooth detection (mAP₅₀); (b, c) MATHENA variants show superior Dice scores in caries segmentation and anomaly detection.' },
      { type: 'heading', content: 'PARTHENON Benchmark' },
      { type: 'text', content: 'To address dataset fragmentation across existing dental AI research, the paper introduces PARTHENON, a large-scale benchmark comprising 15,062 annotated instances unified from ten existing datasets, covering all four diagnostic tasks with a standardized evaluation protocol.' },
      { type: 'heading', content: 'Results' },
      { type: 'text', content: 'MATHENA achieves 93.78% mAP₅₀ on tooth detection, 90.11% Dice for caries segmentation, 88.35% for anomaly detection, and 72.40% accuracy for dental developmental staging, consistently outperforming prior single-task baselines across all four targets.' },
      { type: 'role', bullets: [
        'Co-author.',
        { text: 'Led dataset curation for the PARTHENON benchmark.', sub: [
          'Analyzed ten dental datasets with differing annotation formats, label taxonomies, and metadata',
          'Designed a unified schema and performed the full merge',
          'Produced segmentation mask visualizations and verified labeling quality in-meeting',
        ]},
        'Wrote the Dataset section (§2) of the paper.',
      ]},
    ],
  },

  {
    title: 'Color 3D',
    subtitle: '3D Tactile Color Display for Visual Accessibility',
    period: 'Jul 2025 – Dec 2025',
    role: 'Project Lead · Full-Stack Software Developer',
    venue: 'HCI Korea 2026',
    tags: ['HCI', 'Design', 'iOS'],
    pinned: true,
    cg: 'cg1',
    thumbnail: '/projects/Color3D/thumbnail.png',
    links: [
      { label: 'Paper (HCI Korea 2026)', href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12746013' },
    ],
    bullets: [],
    body: [
      { type: 'text', content: 'Approximately 2.5 million people in Korea and 285 million worldwide live with visual impairment. Color, a core carrier of meaning across object identity, state, and emotion, is largely inaccessible to them. Existing assistive approaches depend on verbal description (indirect, subject to interpreter error) or text-display systems (binary, unable to represent continuous color information). Color 3D proposes a different modality: mapping the three-dimensional color space onto one-dimensional tactile height, rendered through a 24-motor actuator grid that can be felt directly.' },
      { type: 'youtube', id: 'YvVZpce-Tag', caption: 'System demo from ICAT 2025. The user holds their fingertips to the 24-motor actuator grid; heights update in real time as the iOS app\'s camera points at different objects.' },
      { type: 'heading', content: 'Color–Height Mapping Algorithm' },
      { type: 'text', content: 'The core algorithmic problem is projecting 3D color space onto a single height value h ∈ [0, 1] with maximal discriminability. Two mapping strategies were designed and compared via 1,000-sample Monte Carlo simulation over random sRGB colors. The HSV approach uses hue as the primary axis; the LAB approach uses perceptual lightness L*, which correlates more directly with human color discrimination. Both were evaluated on coverage (utilization of the actuator height range) and collision rate (fraction of perceptually distinct colors mapped to indistinguishably close heights).' },
      { type: 'heading', content: 'System Architecture' },
      { type: 'text', content: 'The system runs across two layers. The iOS application handles the real-time camera feed, runs color analysis on-device, streams BLE motor commands at ~30 Hz, and provides a voice-guided interface for users who cannot see the screen. The ESP32 firmware drives 24 independent servo motors via an asynchronous control loop. The BLE communication protocol, including its packet format, acknowledgement scheme, and update cadence, was designed from scratch for this hardware configuration.' },
      { type: 'heading', content: 'Publication' },
      { type: 'text', content: 'The project was presented as an invited talk at the International Conference on Appropriate Technology (ICAT 2025). The full paper was accepted and presented at HCI Korea 2026 as a first-authored poster paper.' },
      { type: 'role', bullets: [
        'First and corresponding author on the HCI Korea 2026 paper.',
        'As project manager, handled conference submissions, scheduling, and administrative coordination.',
        'Sole software developer. Designed and ran the color–height mapping simulation study.',
        { text: 'Built the full iOS application.', sub: [
          'Real-time camera pipeline with on-device color analysis',
          'BLE command streaming to hardware at ~30 Hz',
          'Fully voice-guided interface for non-visual interaction',
          'On-device AI image description feature',
        ]},
        { text: 'Designed and implemented the ESP32 firmware.', sub: [
          'Custom BLE communication protocol with a dedicated packet format, acknowledgement scheme, and update cadence',
          '24-motor asynchronous control system for precise tactile rendering',
        ]}
      ]},
    ],
  },

  {
    title: 'Acon',
    subtitle: 'Search-free Restaurant Discovery Map',
    period: 'Jan 2025 – Oct 2025',
    role: 'iOS Lead Developer',
    venue: 'App Store Released',
    tags: ['iOS', 'Dev'],
    pinned: true,
    cg: 'cg5',
    thumbnail: '/projects/Acon/thumbnail.png',
    thumbnailPosition: 'bottom',
    links: [
      { label: 'GitHub (iOS)', href: 'https://github.com/AconInc/ACON-iOS' },
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/acon-%EA%B2%80%EC%83%89-%EC%97%86%EB%8A%94-%EB%A7%9B%EC%A7%91-%EC%A7%80%EB%8F%84/id6740120473' },
    ],
    bullets: [],
    body: [
      { type: 'image-row', images: [
        { src: '/projects/Acon/img/1.png' },
        { src: '/projects/Acon/img/2.png' },
        { src: '/projects/Acon/img/3.png' },
        { src: '/projects/Acon/img/4.png' },
      ]},
      { type: 'text', content: 'Acon is a location-based restaurant discovery map that removes the search bar. Instead of querying by keyword or browsing ranked lists, users navigate their surroundings on a spatial map and encounter restaurants through proximity. The app was developed through two phases: an intensive hackathon with a team of 14, followed by a year-long post-release iteration cycle with a team of 7.' },
      { type: 'heading', content: 'A Closer Look' },
      { type: 'subheading', content: 'Memory-Optimized Custom Photo Album' },
      { type: 'text', content: 'The design spec required a custom photo album sheet built on Apple\'s Photos framework, but rapid scrolling through large photo libraries caused memory to spike enough to terminate the app. The fix involved NSCache-based image caching to eliminate repeated allocation, 50-item paginated loading, low-resolution thumbnail requests with on-demand full-resolution fetch, immediate cancellation of off-screen load requests, and fully asynchronous loading on a background thread. Memory usage dropped by over 90%.' },
      { type: 'subheading', content: 'Glassmorphism System and Button Components' },
      { type: 'text', content: 'Acon\'s visual language uses blur, translucent borders, and layered backgrounds to create a glassmorphism style (*it was released before iOS 26). Initially, these styles were copied into each screen. A refactor introduced GlassmorphismType (encapsulating blur, border, and background configuration) and GlassmorphismView (unifying rendering). On top of this, ACButton was built as a generic component driven by an ACButtonType protocol, with GlassButtonState managing active/inactive transitions internally. New button variants now require only a type declaration.' },
      { type: 'role', bullets: [
        'As iOS lead developer, proposed and designed the app architecture from scratch.',
        'Led cross-functional coordination across PM, design, Android, and backend; managed the end-to-end App Store release.',
        { text: 'Implemented the memory-optimized custom photo album (90% memory reduction).', sub: [
          'NSCache-based image caching to eliminate repeated allocation',
          '50-item paginated loading with async background fetching',
          'Low-resolution thumbnails on scroll, full-resolution on demand',
          'Immediate cancellation of off-screen image load requests',
        ]},
        'Built the CoreLocation + Multicast Delegate location system integrated with Naver Map API.',
        'Designed and implemented the typed glassmorphism and button component system.',
        'Set up Amplitude analytics infrastructure.'
      ]},
    ],
  },

  {
    title: 'Dateroad',
    subtitle: 'Date Course Sharing App',
    period: 'Jul 2024 – Mar 2025',
    role: 'iOS Developer',
    venue: 'App Store Released',
    tags: ['iOS', 'Dev'],
    cg: 'cg7',
    thumbnail: '/projects/Dateroad/thumbnail.png',
    links: [
      { label: 'GitHub', href: 'https://github.com/TeamDATEROAD/DATEROAD-iOS' },
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/%EB%8D%B0%EC%9D%B4%ED%8A%B8%EB%A1%9C%EB%93%9C-%EC%BB%A4%ED%94%8C%EB%93%A4%EC%9D%B4-%EC%A7%81%EC%A0%91-%EA%B3%B5%EC%9C%A0%ED%95%98%EB%8A%94-%EB%8D%B0%EC%9D%B4%ED%8A%B8-%EC%BD%94%EC%8A%A4/id6560104262' },
    ],
    bullets: [],
    body: [
      { type: 'image-row', images: [
        { src: '/projects/Dateroad/img/1.webp' },
        { src: '/projects/Dateroad/img/2.webp' },
        { src: '/projects/Dateroad/img/3.webp' },
        { src: '/projects/Dateroad/img/4.webp' },
        { src: '/projects/Dateroad/img/5.webp' },
        { src: '/projects/Dateroad/img/6.webp' },
        { src: '/projects/Dateroad/img/7.webp' },
        { src: '/projects/Dateroad/img/8.webp' },
      ]},
      { type: 'text', content: 'Dateroad is a date course sharing platform where couples publish and browse complete outings as sequenced experiences with per-stop timing, cost, and narrative. The core unit is the course: a structured itinerary that can be browsed, saved, and unlocked. The service reached 2,400 registered users before the server was taken offline.' },
      { type: 'heading', content: 'A Closer Look' },
      { type: 'subheading', content: 'Date Schedule Component' },
      { type: 'text', content: 'The date schedule view is the primary content surface, presenting a vertically stacked timeline of stops with arrival times, durations, and cost breakdowns. The component handles variable-length content, nested scroll regions, and switching between read and edit states, and is used across course detail, course creation, and the schedule editor. It required a shared implementation that adapts to each context without duplicating state management.' },
      { type: 'subheading', content: 'Monetization and Sharing' },
      { type: 'text', content: 'Google AdMob rewarded video ads gate access to full course previews, requiring users to watch an ad to unlock content beyond the teaser. KakaoTalk sharing allows courses to be sent as formatted message cards, requiring a custom template and handling of the SDK\'s asynchronous callback flow. Both features required coordinating with the backend team to define the data embedded in the share payload.' },
      { type: 'role', bullets: [
        'iOS developer in a 14-person cross-functional team.',
        'Built the date schedule UI component and refactored it for clean state management and reusability across entry points.',
        'Integrated Google AdMob rewarded video ads.',
        'Implemented KakaoTalk course sharing end-to-end.',
      ]},
    ],
  },

  {
    title: 'River Memory',
    subtitle: 'Memory and Spatial Patterns in Long-Term River Discharge and Water Quality Using Fractal Theory',
    period: 'Mar 2024 – Nov 2024',
    role: 'Co-Author',
    venue: 'KSCE 2024 Convention',
    tags: ['Civil Eng', 'Dev'],
    cg: 'cg4',
    thumbnail: '/projects/Fractal/thumbnail.png',
    links: [
      { label: 'Paper (KSCE 2024)', href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12088233' },
    ],
    bullets: [],
    body: [
      { type: 'text', content: 'Memory in river systems is the statistical persistence in discharge and water quality that carries information across time scales and propagates spatially through the watershed network. Prior research treated spatial patterns and memory separately, leaving the spatial organization of memory largely uncharacterized. This study analyzes memory in long-term time series of discharge and 14 water quality parameters across Korea\'s five major river basins (Han, Geum, Yeongsan, Seomjin, Nakdong) and maps how that memory varies with watershed hierarchy.' },
      { type: 'heading', content: 'Methods' },
      { type: 'text', content: 'Each time series was transformed to the frequency domain via Fast Fourier Transform and fit to a power law S(f) ∝ 1/f^α. The spectral exponent α classifies memory: white noise (α ≈ 0, near-random) to pink noise (α ≈ 1, long-memory) to red noise (α ≈ 2, short-period). Spatial patterns were classified using the Horton-Strahler (H-S) stream ordering method, which encodes the branching hierarchy of the river network. The study covers 466 water quality monitoring stations and 123 discharge stations across all five basins.' },
      { type: 'heading', content: 'Key Findings' },
      { type: 'text', content: 'Rainfall has near-zero memory across all basins, consistent with its role as a stochastic input unfiltered by the watershed. Discharge exhibits white-to-pink noise memory, and 82% of sub-basins show a memory increase from rainfall to discharge, confirming that watershed filtering amplifies persistence. Water quality parameters show longer memory than discharge in most cases, with memory structure varying by parameter type and basin. Discharge memory follows fractal scaling with H-S stream order, as higher-order rivers integrate more upstream area and show stronger autocorrelation. Water quality memory trends are parameter-specific and do not follow a consistent spatial pattern across basins.' },
      { type: 'role', bullets: [
        'Co-author.',
        'Built the Python analysis pipeline end-to-end, covering data ingestion and harmonization across 14 water quality parameters and hundreds of monitoring stations, FFT-based power spectrum estimation, power law fitting, and log-log visualization.',
      ]},
    ],
  },
];
