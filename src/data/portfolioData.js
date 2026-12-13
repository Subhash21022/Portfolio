import realActivity from './realActivity.json';
import contestHistory from './contestHistory.json';

/**
 * PORTFOLIO DATA FOR SUBHASH B
 * -----------------------------------------------------------
 * Populated from Subhash's verified profiles:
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
    availability: 'AIML STUDENT',
    email: 'subhash21022@gmail.com',
    // Leave null for typography-first hero; drop an image path here later when ready
    photoUrl: null,
    heroStatement:
      "AI/ML undergraduate at St. Joseph's College of Engineering building full-stack software, intelligent systems, and daily algorithmic consistency.",
    marqueeItems: [
      'SUBHASH B',
      'AIML STUDENT',
      'LEETCODE 281+ SOLVED',
      'ATCODER 9 KYU',
      '79 GITHUB REPOS',
      'FULL-STACK & AI SYSTEMS',
    ],
  },

  about: {
    headline:
      'ENGINEERED FOR SPEED. BUILDING AI/ML SYSTEMS AND SHIPPING FULL-STACK CODE EVERY DAY.',
    paragraphs: [
      "I am Subhash B, an AI & Machine Learning student at St. Joseph's College of Engineering (Chennai, India). I enjoy building practical full-stack applications, AI tooling, and developer utilities—from React & TypeScript interfaces to Python ML pipelines.",
      'I maintain strong daily momentum across LeetCode (217-day max streak, 200 Days Badge 2026), AtCoder Beginner Contests, and 79 public repositories on GitHub.',
    ],
    quickStats: [
      { label: 'COLLEGE', value: "St. Joseph's College of Engg." },
      { label: 'LEETCODE & ATCODER', value: '333+ Problems Solved' },
      { label: 'GITHUB', value: '79 Public Repositories' },
      { label: 'FOCUS', value: 'AI/ML & Full-Stack Dev' },
    ],
    skills: [
      {
        category: 'Languages',
        items: ['Python', 'TypeScript', 'JavaScript', 'C++ (CP)', 'Java'],
      },
      {
        category: 'AI / ML & Data',
        items: ['PyTorch / ML', 'Data Pipelines', 'LLM Tooling', 'Jupyter', 'Scikit-Learn'],
      },
      {
        category: 'Web & Systems',
        items: ['React', 'HTML / CSS', 'GSAP & Lenis', 'Node.js', 'Git & Docker'],
      },
      {
        category: 'Problem Solving',
        items: ['Sliding Window', 'Backtracking', 'Graphs & DP', 'Contest Speedruns'],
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
      title: 'AI VS HUMAN CODE BM',
      category: 'AI / ML',
      year: '2026',
      impact: 'Benchmarking AI-generated vs human-written Python code',
      summary:
        'Machine learning classification and code-style benchmarking repository built to distinguish AI-generated implementations from human solutions.',
      tech: ['Python', 'Machine Learning', 'AST Analysis', 'Benchmarking'],
      highlights: [
        'Analyzed structural and stylistic features across AI and human-authored code snippets.',
        'Built reproducible Python evaluation pipelines for feature extraction and classification.',
        'Published open source on GitHub (@Subhash21022/AI-VS-HUMAN-CODE-BM).',
      ],
      liveUrl: 'https://github.com/Subhash21022/AI-VS-HUMAN-CODE-BM',
      repoUrl: 'https://github.com/Subhash21022/AI-VS-HUMAN-CODE-BM',
      accentPattern: 'grid',
    },
    {
      id: '02',
      title: 'DATASENTRY',
      category: 'AI / ML',
      year: '2026',
      impact: 'Automated Python data validation & anomaly checks',
      summary:
        'Python data-quality monitoring toolkit for catching schema drift, missing distributions, and corrupted records before model training.',
      tech: ['Python', 'Data Validation', 'ML Pipelines', 'CLI'],
      highlights: [
        'Designed lightweight dataset inspection checks prior to ML training runs.',
        'Focused on readable reporting for quick debugging of training inputs.',
        'Hosted at github.com/Subhash21022/DataSentry.',
      ],
      liveUrl: 'https://github.com/Subhash21022/DataSentry',
      repoUrl: 'https://github.com/Subhash21022/DataSentry',
      accentPattern: 'diagonal',
    },
    {
      id: '03',
      title: 'HEIST PLANNER IMAGE EDITOR',
      category: 'FULL-STACK',
      year: '2026',
      impact: '3 GitHub Stars • Interactive TypeScript & React canvas app',
      summary:
        'Interactive browser-based image editor and visual planning studio built with React and TypeScript for responsive layer manipulation.',
      tech: ['TypeScript', 'React', 'Canvas API', 'CSS'],
      highlights: [
        'Built responsive visual editing tools with clean TypeScript state management.',
        'Earned 3 stars from the open-source community on GitHub.',
        'Available at github.com/Subhash21022/GTA-6-HEIST-PLANNER-REACT-IMAGE-EDITOR-.',
      ],
      liveUrl: 'https://github.com/Subhash21022/GTA-6-HEIST-PLANNER-REACT-IMAGE-EDITOR-',
      repoUrl: 'https://github.com/Subhash21022/GTA-6-HEIST-PLANNER-REACT-IMAGE-EDITOR-',
      accentPattern: 'rings',
    },
    {
      id: '04',
      title: 'MUSICAL DOODLE & RUSTRAK',
      category: 'SYSTEMS',
      year: '2026',
      impact: 'Interactive Python audio-visual & self-hosted telemetry exploration',
      summary:
        'Creative Python experimentation alongside self-hosted Rust error tracking and AI agent trace tooling.',
      tech: ['Python', 'Rust', 'Sentry SDK', 'PostgreSQL'],
      highlights: [
        'Explored self-hosted error tracking, logs, and AI agent trace pipelines.',
        'Built creative interactive Python prototypes in musical-doodle.',
        'All repositories accessible under github.com/Subhash21022.',
      ],
      liveUrl: 'https://github.com/Subhash21022/musical-doodle',
      repoUrl: 'https://github.com/Subhash21022/rustrak',
      accentPattern: 'waves',
    },
  ],

  certifications: [
    {
      id: 'CERT-01',
      title: 'LeetCode 200 Days Badge 2026',
      issuer: 'LeetCode (@subhash21022)',
      year: '2026',
      credentialId: 'LC-200D-2026',
      skills: ['278 Active Days', '217 Max Streak', '1,415 Submissions'],
      verifyUrl: 'https://leetcode.com/u/subhash21022/',
    },
    {
      id: 'CERT-02',
      title: 'LeetCode 50 Days Consistency Badge',
      issuer: 'LeetCode (@subhash21022)',
      year: '2026',
      credentialId: 'LC-50D-2026',
      skills: ['Sliding Window', 'Backtracking', '281+ Problems Solved'],
      verifyUrl: 'https://leetcode.com/u/subhash21022/',
    },
    {
      id: 'CERT-03',
      title: 'AtCoder Rated Competitor — 9 Kyu',
      issuer: 'AtCoder (@Subhashb21022)',
      year: '2026',
      credentialId: 'AC-27-CONTESTS',
      skills: ['27 Rated Matches', 'ABC 485', 'Peak Rating 276'],
      verifyUrl: 'https://atcoder.jp/users/Subhashb21022',
    },
    {
      id: 'CERT-04',
      title: 'B.E. / B.Tech in AI & Machine Learning (Ongoing)',
      issuer: "St. Joseph's College Of Engineering, Chennai",
      year: '2026',
      credentialId: 'AIML-SJCE-IN',
      skills: ['Machine Learning', 'Python', 'Algorithms', 'Full-Stack Web'],
      verifyUrl: 'https://github.com/Subhash21022',
    },
  ],

  socials: [
    { label: 'GITHUB', url: 'https://github.com/Subhash21022' },
    { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/subhash-b-a7ba72304/' },
    { label: 'LEETCODE', url: 'https://leetcode.com/u/subhash21022/' },
    { label: 'ATCODER', url: 'https://atcoder.jp/users/Subhashb21022' },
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
