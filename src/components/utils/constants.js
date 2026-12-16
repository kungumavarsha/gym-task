export const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Blog', target: 'blog' },
  { label: 'Services', target: 'services' },
  { label: 'Trainers', target: 'trainers' },
];

export const HERO_STATS = [
  { value: '500+', label: 'MEMBERS' },
  { value: '50+', label: 'TRAINERS' },
];

export const FACILITIES = [
  {
    id: 'trainer',
    title: '1 - 1 Trainer',
    description:
      'Personalized training tailored to your goals, with dedicated support from certified trainers every step of your journey.',
    accentBg: '#F1EFFA',
    iconColor: '#5B4D8C',
    iconKey: 'trainer',
    watermarkKey: 'trainer',
  },
  {
    id: 'nutrition',
    title: 'Nutrition Plan',
    description:
      'Custom meal plans tailored to your fitness goals, preferences, medical conditions, and lifestyle.',
    accentBg: '#EDF6F3',
    iconColor: '#2E7D6B',
    iconKey: 'nutrition',
    watermarkKey: 'nutrition',
  },
  {
    id: 'instruments',
    title: 'Exclusive Instruments',
    description:
      'Custom equipment engineered with smart technology to deliver precise, high-impact workout results.',
    accentBg: '#FBF6E8',
    iconColor: '#B88924',
    iconKey: 'instruments',
    watermarkKey: 'instruments',
  },
  {
    id: 'shower',
    title: 'Shower Facility',
    description:
      'Enjoy private, sparkling clean shower stalls with toiletries, warm water, and lockers for your comfort.',
    accentBg: '#EAF6FC',
    iconColor: '#2587B5',
    iconKey: 'shower',
    watermarkKey: 'shower',
  },
  {
    id: 'locker',
    title: 'Personal Locker',
    description:
      'Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.',
    accentBg: '#FBF0F4',
    iconColor: '#B84D76',
    iconKey: 'locker',
    watermarkKey: 'locker',
  },
  {
    id: 'community',
    title: 'Fitness Community',
    description:
      'A motivating, goal-oriented community that keeps you inspired via group workouts and challenge milestones.',
    accentBg: '#F1F2F8',
    iconColor: '#4B5578',
    iconKey: 'community',
    watermarkKey: 'community',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'growth',
    title: 'Growth',
    description:
      'Structured plans built for steady progress.',
    iconBg: '#FDEFA8',
    iconColor: '#D69E14',
    iconKey: 'growth',
  },
  {
    id: 'revenue',
    title: 'Results',
    description:
      'Measured metrics to track every milestone.',
    iconBg: '#BEEEDF',
    iconColor: '#239471',
    iconKey: 'results',
  },
];

export const SERVICES = [
  {
    id: 'personal-training',
    title: 'Personal\nTraining',
    cardBg: '#DFF4A9',
    ringBg: '#D2EB94',
    image: '/images/service-pt.jpg',
    srcSet: '/images/service-pt-sm.jpg 540w, /images/service-pt.jpg 1152w',
    width: 1152,
    height: 864,
    summary:
      'One-on-one biomechanics assessment, progressive overload programming, and real-time coaching cues.',
    duration: '60 min session',
    highlights: ['Custom split & form correction', 'Weekly strength benchmarks', 'Dedicated coach accountability'],
  },
  {
    id: 'assessment',
    title: 'Assessment',
    cardBg: '#BCD9E4',
    ringBg: '#AACAD7',
    image: '/images/service-assessment.jpg',
    srcSet: '/images/service-assessment-sm.jpg 540w, /images/service-assessment.jpg 1152w',
    width: 1152,
    height: 864,
    summary:
      'Complete metabolic, VO2, heart-rate zone, and mobility screening to calibrate your exact training baseline.',
    duration: '45 min diagnostic',
    highlights: ['Heart-rate & lactate zones', '3D posture & mobility screen', 'Custom recovery roadmap'],
  },
  {
    id: 'group-fitness',
    title: 'Group Fitness\nClasses',
    cardBg: '#DCB7F7',
    ringBg: '#CFA2F0',
    image: '/images/blog-pilates.jpg',
    width: 900,
    height: 600,
    summary:
      'High-energy small-group HIIT, vinyasa yoga, and athletic conditioning sessions led by specialist coaches.',
    duration: '50 min class',
    highlights: ['Max 14 members per class', 'Morning & evening slots', 'Live heart-rate leaderboard'],
  },
  {
    id: 'nutrition-coaching',
    title: 'Nutrition\nCoaching',
    cardBg: '#FFC7CB',
    ringBg: '#F6B1B7',
    image: '/images/service-nutrition.jpg',
    width: 800,
    height: 533,
    summary:
      'Sustainable macro-balanced meal architecture, hydration protocols, and bi-weekly check-ins with sports dietitians.',
    duration: 'Bi-weekly review',
    highlights: ['Macro & meal prep guides', 'Supplement audit', 'Flexible lifestyle adjustments'],
  },
];

export const CLUB_GALLERY = [
  {
    id: 1,
    src: '/images/club-1.jpg',
    srcSet: '/images/club-1-sm.jpg 540w, /images/club-1.jpg 1152w',
    width: 1152,
    height: 864,
    alt: 'Modern cardio machines row at FitBegin',
  },
  {
    id: 2,
    src: '/images/club-2.jpg',
    srcSet: '/images/club-2-sm.jpg 540w, /images/club-2.jpg 1152w',
    width: 1152,
    height: 864,
    alt: 'Member resting between bright studio sets',
  },
  {
    id: 3,
    src: '/images/club-3.jpg',
    srcSet: '/images/club-3-sm.jpg 540w, /images/club-3.jpg 1152w',
    width: 1152,
    height: 864,
    alt: 'Athlete performing cable lat pulldown',
  },
  {
    id: 4,
    src: '/images/club-4.jpg',
    width: 800,
    height: 533,
    alt: 'Core and conditioning studio workout',
  },
];

export const TRAINERS = [
  {
    id: 'blake-carter',
    name: 'Blake Carter',
    role: 'Strength Coach',
    image: '/images/trainer-1.jpg',
    width: 800,
    height: 533,
    experience: '9 yrs experience',
    specialty: 'Powerlifting, Hypertrophy & Athletic Conditioning',
    certifications: ['CSCS', 'USAW Level 2'],
  },
  {
    id: 'emma-lee',
    name: 'Emma Lee',
    role: 'Fitness Coach',
    image: '/images/trainer-2.jpg',
    width: 800,
    height: 534,
    experience: '7 yrs experience',
    specialty: 'Functional Mobility, Core & HIIT Conditioning',
    certifications: ['NASM-CPT', 'FRCms'],
  },
  {
    id: 'ethan-cole',
    name: 'Ethan Cole',
    role: 'Cardio Coach',
    image: '/images/trainer-3.jpg',
    srcSet: '/images/trainer-3-sm.jpg 540w, /images/trainer-3.jpg 800w',
    width: 800,
    height: 1200,
    experience: '8 yrs experience',
    specialty: 'Endurance Intervals, Metabolic Engine & Sprint Mechanics',
    certifications: ['ACE-CPT', 'EXOS'],
  },
  {
    id: 'austin-ray',
    name: 'Austin Ray',
    role: 'Bodybuilding Coach',
    image: '/images/trainer-4.jpg',
    srcSet: '/images/trainer-4-sm.jpg 540w, /images/trainer-4.jpg 800w',
    width: 800,
    height: 1196,
    experience: '10 yrs experience',
    specialty: 'Body Recomposition, Aesthetics & Progressive Overload',
    certifications: ['IFBB Pro Coach', 'ISSN-SNS'],
  },
];

export const TESTIMONIALS = [
  {
    id: 'celia',
    name: 'Celia Almeda',
    role: 'Corporate Professional',
    quote:
      '“Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!”',
    avatar: '/images/avatar-1.jpg',
    width: 400,
    height: 600,
    bgGradient: 'linear-gradient(135deg, #FFC8CD 0%, #FFB8C0 55%, #FFD7DA 100%)',
  },
  {
    id: 'caleb',
    name: 'Caleb Hart',
    role: 'Fitness Enthusiast',
    quote:
      '“The strength and conditioning program here has taken my performance to the next level. I’ve gained muscle, endurance, and confidence!”',
    avatar: '/images/avatar-2.jpg',
    width: 400,
    height: 600,
    bgGradient: 'linear-gradient(135deg, #FFE4B3 0%, #FFD694 55%, #FFEDC8 100%)',
  },
  {
    id: 'harper',
    name: 'Harper Quinn',
    role: 'Marathoner',
    quote:
      '“I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly!”',
    avatar: '/images/avatar-3.jpg',
    width: 400,
    height: 600,
    bgGradient: 'linear-gradient(135deg, #BAEDD2 0%, #A6E3C4 55%, #CEF5E0 100%)',
  },
];

export const BLOG_CATEGORIES = [
  'Medical Knowledge',
  'Bodybuilding',
  'Veggie Food',
  'Sickness',
  'Life Style',
  'Diet',
  'Diseases',
  'Healthy Food',
];

export const BLOG_ARTICLES = {
  featured: {
    id: 'best-home-gym',
    category: 'Equipment',
    date: 'May 2, 2024',
    title: 'BEST FULL-BODY HOME GYM MACHINES!',
    image: '/images/blog-featured.jpg',
    srcSet: '/images/blog-featured-sm.jpg 540w, /images/blog-featured.jpg 1400w',
    width: 1400,
    height: 933,
    readTime: '6 min read',
    body: [
      'Building a complete home training corner starts with multi-planar machines that cover push, pull, hinge, and squat patterns without taking over an entire room.',
      'We tested compact functional cable trainers, smart resistance towers, and air bikes across 120 sessions to measure smoothness, footprint, and progressive overload range.',
      'Pair one versatile dual-pulley rack with adjustable dumbbells and a foldable bench to unlock over 65 full-body strength movements in under 40 square feet.',
    ],
  },
  running: {
    id: 'start-running',
    category: 'Life Style',
    date: 'Apr 24, 2024',
    title: 'READY, SET, GO! HOW TO START RUNNING TO STAY FIT',
    excerpt:
      'Running is recognized as a safe and effective mode of exercise. When the goal is to improve fitness, health, or form, something as simple as a daily brisk walk can help...',
    links: [
      {
        id: 'cadence-guide',
        label: 'HOW TO IMPROVE RUNNING CADENCE LIKE A PRO',
        category: 'Life Style',
        date: 'Apr 18, 2024',
        readTime: '4 min read',
        body: [
          'Raising your step cadence by just 5% reduces knee impact forces while keeping your aerobic pace crisp and sustainable.',
          'Start with 30-second relaxed tempo drills on flat ground and focus on landing softly beneath your center of mass.',
        ],
      },
      {
        id: 'recovery-fuel',
        label: 'HOW TO FUEL & RECOVER AFTER LONG RUNS',
        category: 'Healthy Food',
        date: 'Apr 12, 2024',
        readTime: '5 min read',
        body: [
          'Within 45 minutes after finishing an endurance run, aim for a 3:1 carbohydrate-to-protein ratio alongside sodium-rich hydration.',
          'Consistent post-run recovery accelerates glycogen replenishment and keeps your legs ready for your next quality workout.',
        ],
      },
    ],
  },
  laziness: {
    id: 'overcoming-laziness',
    category: 'Life Style',
    date: 'May 1, 2024',
    title: 'OVERCOMING LAZINESS IN SPORTS',
    readTime: '5 min read',
    image: '/images/blog-runner.jpg',
    srcSet: '/images/blog-runner-sm.jpg 540w, /images/blog-runner.jpg 800w',
    width: 800,
    height: 1200,
    body: [
      'What feels like laziness is almost always decision fatigue or an overly steep starting threshold. Shrink the friction to the first 5 minutes.',
      'Lay out your training kit the night before, commit to a 10-minute warm-up rule, and anchor workouts to an existing daily habit.',
    ],
  },
  pilates: {
    id: 'athletic-training',
    category: 'Bodybuilding',
    date: 'Apr 29, 2024',
    title: 'ATHLETIC TRAINING IS BUILT ON HARD STYLES OF TRAINING',
    readTime: '7 min read',
    image: '/images/service-group.jpg',
    width: 800,
    height: 504,
    body: [
      'True athletic resilience blends isometric core control with explosive power output and intentional breathwork under fatigue.',
      'Adding controlled Pilates stability work twice a week noticeably improves barbell bracing, hip mobility, and rotational power.',
    ],
  },
};
