import realActivity from './realActivity.json';
import contestHistory from './contestHistory.json';
import { assetUrl } from '../utils/assetUrl';

/**
 * PORTFOLIO DATA FOR SUBHASH B
 * -----------------------------------------------------------
 * Populated from Subhash's Resume + verified online profiles:
 * - Email:    subhashbabu869@gmail.com
 * - GitHub:   https://github.com/Subhash21022
 * - LeetCode: https://leetcode.com/u/subhash21022/
 * - AtCoder:  https://atcoder.jp/users/Subhashb21022
 * - LinkedIn: https://www.linkedin.com/in/subhash-b-a7ba72304/
 * - X:        https://x.com/subhashB788840
 *
 * Set `photoUrl` below whenever you want to add your photo to the Hero.
 */

export const PORTFOLIO_DATA = {
  profile: {
    firstName: 'SUBHASH',
    lastName: 'B',
    monogram: 'SUBHASH B',
    tagline: 'AIML STUDENT & COMPETITIVE PROGRAMMER',
    location: 'CHENNAI, IN',
    availability: 'Portfolio',
    email: 'subhashbabu869@gmail.com',
    // Leave null for typography-first hero; drop an image path here later when ready
    photoUrl: null,
    heroStatement:
      "Third-year B.Tech Artificial Intelligence & Machine Learning student building scalable full-stack systems, stateful AI agents, and interactive 3D web experiences.",
    heroSpecs: [
      { label: 'INSTITUTION', value: "St. Joseph's College of Engineering, OMR, Chennai-119" },
      { label: 'PROGRAM', value: 'B.Tech AI & Machine Learning • CGPA 8.06' },
      { label: 'FOCUS', value: 'Full-Stack • AI Agents • CP • 3D Modeling' },
    ],
    marqueeItems: [
      'GSSoC 2026 GLOBAL RANK #117 — TOP 1% — 43 PRs MERGED — 11 OPEN-SOURCE PROJECTS',
      'LUNAR SUBSURFACE ICE DETECTION — NATIONAL-LEVEL PAPER PRESENTATION WINNER',
      'GENERATIVE AI INTERN — EVOLVE ROBOT LAB',
      'LEETCODE 281+ SOLVED — ATCODER 9 KYU — 217-DAY MAXIMUM STREAK',
    ],
  },

  about: {
    headline:
      'ENGINEERING SCALABLE FULL-STACK SYSTEMS, AI AGENTS, AND INTERACTIVE WEB EXPERIENCES.',
    paragraphs: [
      "I am Subhash B, a third-year B.Tech Artificial Intelligence and Machine Learning student at St. Joseph's College of Engineering, OMR, Chennai-119 (CGPA 8.06, expected graduation May 2028). Certified Meta Front-End Developer focused on building responsive React, TypeScript, and Node.js/FastAPI applications.",
      'My technical interests span full-stack web architecture, stateful AI agent workflows, and interactive 3D/motion experiences—backed by open-source contributions in GSSoC 2026 and daily competitive programming on LeetCode and AtCoder.',
    ],
    quickStats: [
      {
        label: 'EDUCATION',
        value: "St. Joseph's College of Engineering, OMR, Chennai-119",
        detail: 'B.Tech AIML • CGPA 8.06 • May 2028',
        targetId: 'about-education',
      },
      {
        label: 'GEN AI INTERNSHIP',
        value: 'Evolve Robot Lab',
        detail: 'Dec 2025 – Jan 2026 • LLMs & Automation',
        targetId: 'experience',
      },
    ],
    focus: {
      label: 'ENGINEERING FOCUS',
      text: 'Focused on building scalable full-stack web systems, stateful AI agent workflows, and applied machine learning pipelines—combining clean React and Node.js architecture with 3D modeling, GSAP motion design, and data-driven research across Kaggle benchmarks, lunar polarimetry, and urban transit analytics.',
    },
    experience: [
      {
        role: 'Generative AI Intern',
        company: 'Evolve Robot Lab (Nanganallur)',
        period: 'Dec 2025 – Jan 2026',
        certificatePreview: {
          image: assetUrl('/certificates/evolve-genai-internship.png'),
          caption: 'Evolve Robot Lab — Certificate of Internship (Gen AI)',
          meta: 'ISSUE NO: RIL260110',
          orientation: 'portrait',
        },
        highlights: [
          'Developed and implemented Generative AI applications using Large Language Models (LLMs) and modern AI frameworks.',
          'Built AI-powered solutions involving prompt engineering, API integration, and workflow automation for real-world use cases.',
        ],
      },
    ],
    education: {
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: "St. Joseph's College of Engineering, OMR, Chennai-119",
      location: 'Chennai, India',
      meta: '3rd Year',
      expectedGraduation: 'Expected Graduation: May 2028',
      recognitions: [
        'Meta Front-End Development Certification',
        '1st Place — National Symposium Paper Presentation (Loyola-ICAM)',
        'Wellbore Geology Prediction — Kaggle 951th Place',
      ],
    },
    skills: [
      {
        category: 'Programming Languages',
        items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'],
      },
      {
        category: 'Frontend & Interactive UI',
        items: ['React', 'GSAP', 'Lenis', 'SwiftUI', 'HTML / CSS'],
      },
      {
        category: 'Backend & Databases',
        items: [
          'Node.js',
          'Express.js',
          'FastAPI',
          'MongoDB',
          'Mongoose',
          'Cassandra',
          'Supabase',
          'REST APIs & JWT',
        ],
      },
      {
        category: 'AI & Machine Learning',
        items: [
          'LLMs & Prompt Engineering',
          'AI Agents & Tool Use',
          'SSE Streaming',
          'NumPy & Scikit-Learn',
          'Jupyter Notebook',
        ],
      },
      {
        category: 'Tools & Specializations',
        items: ['Git & GitHub', 'Docker', 'VS Code', 'QGIS / GDAL', '3D Modeling & Design'],
      },
    ],
  },

  codingStreaks: {
    summaryStats: [
      { label: 'LC MAX STREAK', value: '217', unit: 'DAYS' },
      { label: 'LC ACTIVE DAYS', value: '278', unit: 'THIS YEAR' },
      { label: 'CP SOLVED', value: '333', unit: 'LC + AC' },
      { label: 'GITHUB CONTRIBS', value: '689', unit: 'PAST YEAR' },
    ],
    platforms: [
      {
        key: 'leetcode',
        name: 'LeetCode',
        handle: '@subhash21022',
        url: 'https://leetcode.com/u/subhash21022/',
        rankBadge: '200 DAYS BADGE • RANK 579,949',
        accentColor: '#d2ff00',
        activityUnit: 'submissions',
        metrics: [
          { label: 'CONTEST RATING', value: '1,294', sub: 'Peak 1,477 (25 Contests)' },
          { label: 'MAX STREAK', value: '217', sub: '278 Active Days', highlight: true },
          { label: 'SOLVED', value: '281', sub: '1,415 Submissions / Yr' },
        ],
        breakdown: [
          { label: 'Easy', solved: 182, total: 980, color: '#86efac' },
          { label: 'Medium', solved: 91, total: 2162, color: '#d2ff00' },
          { label: 'Hard', solved: 8, total: 1000, color: '#fb923c' },
        ],
        recentTopics: ['200 Days Badge 2026', '50 Days Badge', 'Sliding Window', 'Backtracking'],
      },
      {
        key: 'atcoder',
        name: 'AtCoder',
        handle: '@Subhashb21022',
        url: 'https://atcoder.jp/users/Subhashb21022',
        rankBadge: '9 KYU • TOP 37% (RANK 46,344)',
        accentColor: '#38bdf8',
        activityUnit: 'submissions',
        metrics: [
          { label: 'RATING', value: '243', sub: 'Highest 276 (9 Kyu)' },
          { label: 'RATED MATCHES', value: '27', sub: 'Last: ABC 485', highlight: true },
          { label: 'AC SOLVED', value: '52', sub: '88 Submissions' },
        ],
        breakdown: [
          { label: 'ABC (A-D)', solved: 52, total: 140, color: '#86efac' },
          { label: 'ABC (E-F)', solved: 0, total: 80, color: '#38bdf8' },
          { label: 'ARC / AGC', solved: 0, total: 50, color: '#a78bfa' },
        ],
        recentTopics: ['ABC 485', 'Algorithm Rated', 'India', 'St. Josephs CE'],
      },
      {
        key: 'github',
        name: 'GitHub',
        handle: '@Subhash21022',
        url: 'https://github.com/Subhash21022',
        rankBadge: 'OPEN SOURCE • 79 REPOS',
        accentColor: '#4ade80',
        activityUnit: 'contributions',
        metrics: [
          { label: 'YEAR CONTRIBS', value: '689', sub: '144 Active Days' },
          { label: 'MAX STREAK', value: '35', sub: 'DAYS THIS YEAR', highlight: true },
          { label: 'REPOSITORIES', value: '79', sub: '9 Followers • 4 Stars' },
        ],
        breakdown: [
          { label: 'Python Repos', solved: 18, total: 47, color: '#4ade80' },
          { label: 'TypeScript Repos', solved: 11, total: 47, color: '#d2ff00' },
          { label: 'JavaScript Repos', solved: 9, total: 47, color: '#38bdf8' },
        ],
        recentTopics: ['Python', 'TypeScript', 'JavaScript', 'AI / ML'],
      },
    ],
    heatmapWeeks: 20,
  },

  projects: [
    {
      id: '01',
      title: 'LUNAR SUBSURFACE ICE DETECTION',
      category: 'ISRO BHARATIYA ANTARIKSH HACKATHON 2026',
      year: '2026',
      impact: 'Chandrayaan-2 DFSAR L-band • 759 × 355,768 px polar scene',
      summary:
        "Radar-based investigation identifying candidate subsurface water-ice regions in doubly shadowed craters near the Moon's south polar region using Chandrayaan-2 DFSAR L-band data.",
      tech: ['Python', 'NumPy', 'QGIS', 'GDAL', 'MIDAS', 'PRADAN', 'Radar Polarimetry'],
      highlights: [
        'Processed Chandrayaan-2 Dual Frequency Synthetic Aperture Radar (DFSAR) L-band hybrid-polarimetric scenes (759 × 355,768 px) for ISRO Problem Statement PS-8.',
        'Implemented Stokes-parameter, Circular Polarization Ratio (CPR), and Degree of Polarization (DoP) pipelines from scratch for contrast and polarization investigation.',
        'Mapped candidate ice-bearing crater zones and potential rover exploration / landing corridors in QGIS (identifying promising candidate regions rather than claiming confirmed ice).',
      ],
      repoUrl: 'https://github.com/Subhash21022/QGIS-ISRO-PROJECT',
      liveUrl: null,
      liveLabel: null,
      visualType: 'lunar',
      previewNote: 'CH-2 DFSAR L-BAND • SOUTH POLE CANDIDATES',
    },
    {
      id: '02',
      title: 'CHENNAI METRO RIDERSHIP PREDICTION',
      category: 'MAPATHON / DATA SCIENCE / GEOSPATIAL ANALYTICS',
      year: '2026',
      impact: '43 Phase 1 stations archived • 128 Phase 2 stations modeled (LOOCV)',
      summary:
        'Automated CMRL daily ridership dataset pipeline paired with a 5D geospatial catchment model predicting station-level passenger potential across 128 Phase 2 Chennai Metro stations.',
      tech: ['Python', 'Pandas', 'GeoPandas', 'Scikit-Learn', 'QGIS', 'OSMnx', 'Excel'],
      highlights: [
        'Built an automated twice-daily Python pipeline (CMRL-DATASETS) capturing 43 Blue/Green Line stations with revision-aware archiving, Excel/CSV exports, and fare-mix/HHI entropy features.',
        'Engineered 5D walkable catchment features (Density, Diversity, Design, Destination accessibility, Distance to transit) using GeoPandas, OSMnx, NetworkX, Rasterio, and ISRO/NRSC Bhuvan data for IIT Bombay FOSSEE Mapathon 2026.',
        'Compared Linear Regression, Elastic Net, Random Forest, Gradient Boosting, and Negative Binomial GLM via Leave-One-Out CV (Random Forest achieved Spearman ρ = 0.532, R² = 0.103, MAE = 3,400) with Moran’s I spatial residual checks.',
      ],
      repoUrl: 'https://github.com/Subhash21022/Mapathon',
      secondaryRepoUrl: 'https://github.com/Subhash21022/CMRL-DATASETS',
      secondaryRepoLabel: 'CMRL DATASET REPO',
      liveUrl: 'https://subhash21022.github.io/MapTestRan-files/',
      liveLabel: 'LIVE MAP DEMO',
      visualType: 'metro',
      previewNote: 'CMRL PHASE 1 + 2 • 5D CATCHMENT MODEL',
    },
    {
      id: '03',
      title: 'DEAD RECKONING',
      category: 'NAVIGATION / POSITION ESTIMATION',
      year: '2026',
      impact: '5-State EKF + ZUPT • 0.4%–8.6% drift across 10s–120s GNSS outages',
      summary:
        'Multi-modal inertial dead reckoning and GNSS-denied navigation system fusing 100 Hz smartphone IMU sensors with a 5-State Extended Kalman Filter, ZUPT, and ONNX speed estimators.',
      tech: [
        'Python',
        'PyTorch',
        'ONNX Runtime',
        '5-State EKF + ZUPT',
        'Flutter (Dart)',
        'FastAPI',
        'MapLibre GL',
      ],
      highlights: [
        'Fused accelerometer, gyroscope, magnetometer, and barometer readings via a 5-State Extended Kalman Filter ([pE, pN, v, ψ, b_g]) with dual-stage ZUPT/ZARU idle vibration decoupling and topological trail map-matching.',
        'Trained MotionClassifierGRU and 1D-CNN speed estimators (UniversalSpeedEstimatorCNN, PedestrianSpeedEstimatorCNN) on Phyphox scooter trials and IO-VNBD data, deployed via ONNX Runtime.',
        'Benchmarked across 10s–120s simulated GNSS blackouts (5.02 m FPE at 10s; 1.72 m map-matched FPE at 60s) with a full-stack Flutter mobile app, FastAPI + Supabase WebSocket backend, and Next.js MapLibre dashboard.',
      ],
      repoUrl: 'https://github.com/Subhash21022/DEAD-RECKONING-PROJECT-',
      secondaryRepoUrl: 'https://github.com/Subhash21022/modeldr',
      secondaryRepoLabel: 'ML & EKF ENGINE REPO',
      liveUrl: null,
      liveLabel: null,
      visualType: 'deadreckoning',
      previewNote: '5-STATE EKF + ZUPT • 100 HZ IMU FUSION',
    },
  ],

  certifications: [
    {
      id: 'CERT-01',
      issuerKey: 'meta',
      title: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Meta',
      platform: 'Coursera • 9-Course Program',
      year: '2026',
      issuedDate: 'Apr 14, 2026',
      credentialLabel: 'ID: U0G2DJK5N2N9',
      summary:
        'Completed Meta’s 9-course front-end engineering track covering responsive web architecture, JavaScript, component-driven React interfaces, UX/UI principles, and Git workflows.',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'UX/UI Design', 'Version Control'],
      verifyUrl: 'https://coursera.org/verify/professional-cert/U0G2DJK5N2N9',
      verifyLabel: 'VERIFY CERTIFICATE',
      certificatePreview: {
        image: assetUrl('/certificates/meta-frontend-certificate.png'),
        caption: 'Meta Front-End Developer Professional Certificate',
        meta: 'APR 14, 2026 • ID: U0G2DJK5N2N9',
        orientation: 'landscape',
      },
    },
    {
      id: 'CERT-02',
      issuerKey: 'gssoc',
      title: 'GirlScript Summer of Code (GSSoC) 2026',
      issuer: 'GirlScript Foundation',
      platform: 'Open-Source Program Certificate',
      year: '2026',
      issuedDate: '2026 Cohort',
      credentialLabel: 'Rank #117 • Top 1%',
      summary:
        'Recognized for sustained open-source engineering contributions during GSSoC 2026 — achieving Global Rank #117 (Top 1%) with 43 merged pull requests across 11 repositories and 12 badges earned.',
      skills: [
        'Global Rank #117',
        'Top 1%',
        '43 Pull Requests Merged',
        '11 Open-Source Projects',
        '12 Badges Earned',
      ],
      verifyUrl: 'https://gssoc.girlscript.org/profile/f3c1d416-2141-4b6f-aa17-f64dc60a6671',
      verifyLabel: 'VIEW VERIFICATION',
      certificatePreview: {
        image: assetUrl('/certificates/gssoc-2026-certificate.png'),
        caption: 'GirlScript Summer of Code 2026 — Certificate of Participation',
        meta: 'GLOBAL RANK #117 • TOP 1%',
        orientation: 'landscape',
      },
    },
  ],

  experienceAndAchievements: {
    experience: [
      {
        id: 'EXP-01',
        role: 'GEN AI INTERN',
        company: 'Evolve Robot Lab (Nanganallur)',
        period: 'DEC 2025 – JAN 2026',
        certificatePreview: {
          image: assetUrl('/certificates/evolve-genai-internship.png'),
          caption: 'Evolve Robot Lab — Certificate of Internship (Gen AI)',
          meta: 'ISSUE NO: RIL260110 • AWARDED 05/01/2026',
          orientation: 'portrait',
        },
        highlights: [
          'Developed and implemented Generative AI applications using Large Language Models (LLMs) and modern AI frameworks.',
          'Built AI-powered solutions involving prompt engineering, API integration, and workflow automation for real-world use cases.',
        ],
        tags: ['LLMs', 'Prompt Engineering', 'API Integration', 'Workflow Automation'],
      },
    ],
    achievements: [
      {
        id: 'ACH-01',
        title: "GSSoC '26 — Global Rank #117 (Top 1%)",
        org: 'GirlScript Summer of Code 2026',
        metric: '43 PRs • 11 Projects',
        description:
          'Ranked #117 globally (Top 1%) with 43 merged pull requests across 11 open-source projects and earned the Champion Badge (26,000 points).',
        url: 'https://www.linkedin.com/posts/subhashb21022_gssoc2026-opensource-girlscriptsummerofcode-ugcPost-7495877638536724480-fHUO/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE3Bgn8BdCcQjOKkW7d19UEtRQkxCNo5pB4',
        certificatePreview: {
          image: assetUrl('/certificates/gssoc-2026-certificate.png'),
          caption: 'GirlScript Summer of Code 2026 — Certificate of Participation',
          meta: '43 PRS • 11 PROJECTS',
          orientation: 'landscape',
        },
      },
      {
        id: 'ACH-02',
        title: 'Wellbore Geology Prediction — 951th Place',
        org: 'Kaggle Competition',
        metric: '951th Place',
        description:
          'Built machine learning tabular feature engineering and modeling workflows in a competitive Kaggle challenge.',
        url: 'https://www.linkedin.com/posts/subhashb21022_kaggle-machinelearning-datascience-ugcPost-7492986323616772097-53B7/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE3Bgn8BdCcQjOKkW7d19UEtRQkxCNo5pB4',
        certificatePreview: {
          image: assetUrl('/certificates/kaggle-wellbore-951.png'),
          caption: 'ROGII — Wellbore Geology Prediction (Rank #951)',
          meta: 'SCORE 9.398 • ▲ 459 POSITIONS',
          badgeLabel: 'LEADERBOARD PROOF',
          pillLabel: 'RANK',
          orientation: 'landscape',
          ratio: 521 / 1024,
          darkMat: true,
        },
      },
      {
        id: 'ACH-03',
        title: '1st Place — National Technical Symposium',
        org: 'Loyola-ICAM College of Engineering',
        metric: 'First Place',
        description:
          'Awarded First Place in Paper Presentation at the National Level Technical Symposium.',
        url: 'https://www.linkedin.com/posts/subhashb21022_delighted-to-share-that-i-secured-first-ugcPost-7493646602415263745-qvdw/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE3Bgn8BdCcQjOKkW7d19UEtRQkxCNo5pB4',
        certificatePreview: {
          image: assetUrl('/certificates/licet-national-symposium.png'),
          caption: "LICET SLICE '26 — Certificate of Merit (First Place)",
          meta: '8 AUG 2026 • LUNAR SUBSURFACE ICE',
          orientation: 'landscape',
        },
      },
      {
        id: 'ACH-04',
        title: 'Bharatiya Antariksh Hackathon 2026 (ISRO)',
        org: 'ISRO Problem Statement PS-8',
        metric: 'Certificate of Participation',
        description:
          'Implemented Stokes-parameter, CPR, and DoP lunar subsurface water-ice detection on 759 × 355,768 px Chandrayaan-2 DFSAR imagery.',
        url: 'https://www.linkedin.com/posts/subhashb21022_isro-bharatiyaantarikshhackathon2026-hack2skill-ugcPost-7497574123699625984-LtZ1/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE3Bgn8BdCcQjOKkW7d19UEtRQkxCNo5pB4',
        certificatePreview: {
          image: assetUrl('/certificates/isro-antariksh-hackathon-2026.png'),
          caption: 'ISRO Bharatiya Antariksh Hackathon 2026 — Certificate',
          meta: 'ID: 2026H2S06BAH-P23194',
          orientation: 'landscape',
        },
      },
    ],
  },

  kaggleDatasets: {
    profile: {
      handle: '@subhashb21022',
      name: 'SUBHASH B',
      url: 'https://www.kaggle.com/subhashb21022/datasets',
      totalDatasets: 7,
      totalUpvotes: 55,
      highlights: ['7 Public Datasets', '55 Upvotes', '10.0 Usability Flagships'],
    },
    featured: [
      {
        id: 'DS-01',
        badge: 'UEFA FOOTBALL // 10.0 USABILITY',
        medal: {
          tier: 'bronze',
          label: 'BRONZE MEDAL',
          detail: '16 UPVOTES',
        },
        title: 'UEFA NATIONS LEAGUE 2026/27 — MATCH RESULTS, TEAM',
        subtitle: 'Match results, group standings & 1,400+ player stats',
        description:
          'Multi-table international football telemetry tracking UEFA Nations League fixtures, regular-time scores, venue attendance, group tables, and granular player and squad statistics.',
        license: 'CC BY-SA 4.0',
        size: '8.39 MB',
        fileSummary: '14 Files • 492 Columns',
        kaggleUrl: 'https://www.kaggle.com/datasets/subhashb21022/uefa-nations-league-2026',
        repoUrl: null,
        cliCommand: 'kaggle datasets download -d subhashb21022/uefa-nations-league-2026',
        metrics: [
          { label: 'VIEWS', value: '2,804' },
          { label: 'DOWNLOADS', value: '611' },
          { label: 'UPVOTES', value: '16' },
          { label: 'NOTEBOOKS', value: '6' },
        ],
        tables: [
          {
            file: 'matches.csv',
            shape: '156 rows × 34 cols',
            note: 'Fixtures, scores, regular-time split, venue, attendance & finished_matches.csv (104 rows)',
            columns: [
              'match_id',
              'matchday',
              'round_name',
              'league_name',
              'group_name',
              'status',
              'kickoff_date',
              'home_team_name',
              'away_team_name',
              'home_score',
              'away_score',
              'result',
              'winner_team_name',
              'stadium_name',
              'match_attendance',
              'scraped_at',
            ],
          },
          {
            file: 'group_standings.csv',
            shape: '54 rows × 14 cols',
            note: 'League and group table rankings, match outcomes, goal difference & points',
            columns: [
              'league_name',
              'group_name',
              'position',
              'team_name',
              'team_code',
              'team_id',
              'played',
              'won',
              'drawn',
              'lost',
              'goals_for',
              'goals_against',
              'goal_difference',
              'points',
            ],
          },
          {
            file: 'players_summary.csv',
            shape: '1,468 rows × 44 cols',
            note: 'Per-player attacking, passing, physical & defensive telemetry (plus 11,752-row players_latest.csv)',
            columns: [
              'player_id',
              'player_name',
              'country_code',
              'position',
              'team_name',
              'minutes_played_official',
              'matches_appearance',
              'goals',
              'assists',
              'top_speed',
              'distance_covered',
              'passes_accuracy',
              'attempts_on_target',
              'tackles',
              'saves',
              'clean_sheet',
            ],
          },
          {
            file: 'teams_summary.csv',
            shape: '54 rows × 45 cols',
            note: 'Squad-level possession, passing efficiency, attacks & discipline (plus 432-row teams_latest.csv)',
            columns: [
              'team_id',
              'team_name',
              'team_code',
              'matches_appearance',
              'matches_win',
              'goals',
              'ball_possession',
              'passes_accuracy',
              'passes_completed',
              'attacks',
              'assists',
              'tackles',
              'clearance_attempted',
              'clean_sheet',
              'fouls_committed',
            ],
          },
        ],
      },
      {
        id: 'DS-02',
        badge: 'TRANSIT ANALYTICS // 10.0 USABILITY',
        medal: {
          tier: 'bronze',
          label: 'BRONZE MEDAL',
          detail: '19 UPVOTES',
        },
        title: 'CHENNAI METRO (CMRL) RIDERSHIP 2026 DATASETS',
        subtitle: 'Daily stationflow, hourly peaks, ticketing mix & 5D urban catchment features',
        description:
          'Automated twice-daily station-level ridership archive built from the official CMRL commuters API with revision-aware latest-capture-wins snapshots across all 43 Phase 1 stations.',
        license: 'CC BY-SA 4.0',
        size: '570 kB',
        fileSummary: '14 Files • 252 Columns',
        kaggleUrl: 'https://www.kaggle.com/datasets/subhashb21022/cmrl-datasets',
        repoUrl: 'https://github.com/Subhash21022/CMRL-DATASETS',
        cliCommand: 'kaggle datasets download -d subhashb21022/cmrl-datasets',
        metrics: [
          { label: 'VIEWS', value: '1,474' },
          { label: 'DOWNLOADS', value: '739' },
          { label: 'UPVOTES', value: '19' },
          { label: 'NOTEBOOKS', value: '2' },
        ],
        tables: [
          {
            file: '03_station_features.csv',
            shape: '86 rows × 69 cols',
            note: 'Modeling table across 43 Phase 1 stations (26 Blue + 17 Green) with derived fare-mix features',
            columns: [
              'date',
              'line',
              'station_name',
              'Total',
              '26 Blue Line',
              '17 Green Line',
              '17 fare-media cols',
              'fare-mix shares',
              'HHI entropy',
              'history_station_features.csv',
            ],
          },
          {
            file: '01_station_ridership_wide.csv',
            shape: '86 rows × 27 cols',
            note: 'One row per station-day; 17 fare-media columns partition and sum exactly to station Total',
            columns: [
              'date',
              'line',
              'station',
              'Total',
              'QR',
              'NCMC',
              'SVP (noOfSVP)',
              'Smart Card',
              'Single Journey',
              'Return Journey',
              'Revision-checked totals',
            ],
          },
          {
            file: '02_station_ridership_long.csv',
            shape: '1,548 rows × 11 cols',
            note: 'Tidy station × day × fare-medium long table ready for aggregation and visualization',
            columns: [
              'date',
              'line',
              'station',
              'fare_medium',
              'passengers',
              'history_station_daily.csv',
            ],
          },
          {
            file: '04_hourly_network.csv',
            shape: '48 rows × 29 cols',
            note: 'Network-wide hourly passenger profile gap-filled to a 0–23 service-hour grid',
            columns: [
              'date',
              'hour (0–23)',
              'network_entries',
              'peak_hour',
              'hourly_share',
              'history_hourly.csv',
              'history_network_daily.csv',
            ],
          },
        ],
      },
    ],
    more: [
      {
        id: 'DS-03',
        title: 'Global Cycling Race Performance Dataset',
        subtitle: '806K+ pro cycling results (2010–2026) with GPX terrain & hourly weather',
        meta: '10 Files • 10.0 Usability • CC BY-SA 4.0',
        stats: '270 Views • 57 Downloads',
        url: 'https://www.kaggle.com/datasets/subhashb21022/global-cycling-race-performance-dataset',
      },
      {
        id: 'DS-04',
        title: 'Cricket Pitch and Weather Performance Benchmark',
        subtitle: '1.6M+ ball-by-ball outcomes linked to weather, air density & pitch soil',
        meta: '13 Files • 10.0 Usability • MIT',
        stats: '212 Views • 100 Downloads',
        url: 'https://www.kaggle.com/datasets/subhashb21022/cricket-pitch-and-weather-performance-benchmark',
      },
      {
        id: 'DS-05',
        title: 'AI vs Human Code Evolution Benchmark',
        subtitle: 'Empirical comparison of human and AI code across 5 stages of evolution',
        meta: '10.0 Usability • CC0 Public Domain',
        stats: '148 Views • 50 Downloads',
        url: 'https://www.kaggle.com/datasets/subhashb21022/ai-vs-human-code-evolution-benchmark',
      },
    ],
  },

  socials: [
    { label: 'GITHUB', url: 'https://github.com/Subhash21022' },
    { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/subhash-b-a7ba72304/' },
    { label: 'LEETCODE', url: 'https://leetcode.com/u/subhash21022/' },
    { label: 'ATCODER', url: 'https://atcoder.jp/users/Subhashb21022' },
    { label: 'KAGGLE', url: 'https://www.kaggle.com/subhashb21022' },
    { label: 'X / TWITTER', url: 'https://x.com/subhashB788840' },
  ],
};

/**
 * Returns Subhash's real 20-week (140-day) activity dataset fetched from
 * LeetCode, AtCoder (Kenkoooo), and GitHub Contributions APIs.
 */
export function generateHeatmapData() {
  return realActivity;
}

export function getContestHistory() {
  return contestHistory;
}
