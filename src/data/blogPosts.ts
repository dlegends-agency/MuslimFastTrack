export type BlogSection =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  tag: string
  date: string
  readTime: string
  image: string
  imageAlt: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'suhoor-that-sustains',
    title: 'Suhoor That Sustains: Simple Fuel for a Long Fast',
    excerpt:
      'What to prioritize before Fajr so energy, hydration, and focus last through the day — without overcomplicating your plate.',
    tag: 'Fasting',
    date: 'August 1, 2026',
    readTime: '5 min read',
    image: '/images/blog/suhoor.png',
    imageAlt: 'Dates, yogurt, oats, and water prepared for Suhoor before dawn',
    sections: [
      {
        type: 'p',
        text: 'A strong Suhoor is less about eating everything and more about choosing foods that release energy slowly, keep you hydrated, and feel gentle on the stomach until Maghrib.',
      },
      { type: 'h2', text: 'Prioritize these three' },
      {
        type: 'ul',
        items: [
          'Complex carbs such as oats, whole wheat bread, or brown rice for steadier energy',
          'Protein and healthy fats — eggs, yogurt, nuts, or avocado — to stay fuller longer',
          'Water first: drink consistently before Fajr rather than gulping one large glass at the last minute',
        ],
      },
      { type: 'h2', text: 'What to ease up on' },
      {
        type: 'p',
        text: 'Very salty, fried, or sugary foods can leave you thirsty and drained by midday. Keep portions calm, chew slowly, and stop with enough time to make wudu and pray Fajr without rushing.',
      },
      {
        type: 'p',
        text: 'RamadanFastTrack can remind you before Suhoor ends so your meal stays intentional — not a scramble against the clock.',
      },
    ],
  },
  {
    slug: 'autophagy-explained',
    title: 'Autophagy During Ramadan, Explained Simply',
    excerpt:
      'How prolonged fasting may support cellular renewal, and why RamadanFastTrack treats timelines as educational estimates — not medical advice.',
    tag: 'Science',
    date: 'July 24, 2026',
    readTime: '6 min read',
    image: '/images/blog/autophagy.png',
    imageAlt: 'Abstract teal and gold visualization of cellular renewal during fasting',
    sections: [
      {
        type: 'p',
        text: 'Autophagy is your body\'s cleanup process — recycling damaged cell components so healthier ones can take their place. Interest in fasting often grows around when this process may become more active.',
      },
      { type: 'h2', text: 'Why timelines vary' },
      {
        type: 'p',
        text: 'Age, activity, metabolism, and what you ate before the fast all influence how your body uses fuel. That is why one-size-fits-all clocks are incomplete. Educational timelines help you learn the stages — glucose use, ketosis, deeper repair windows — without pretending every body matches the same hour marks.',
      },
      { type: 'h2', text: 'Faith first, science clear' },
      {
        type: 'p',
        text: 'In Ramadan, the purpose of fasting remains worship. Autophagy insight is a secondary lens: motivating, informative, never a substitute for medical guidance. If you have health conditions, consult a qualified professional before changing fasting habits.',
      },
      {
        type: 'p',
        text: 'RamadanFastTrack shows estimated autophagy stages beside your fast timer so curiosity stays grounded in clear, humble language.',
      },
    ],
  },
  {
    slug: 'prayer-times-accuracy',
    title: 'Getting Prayer & Iftar Times Right',
    excerpt:
      'Why location matters, how calculation methods differ, and when to follow your local mosque over any app clock.',
    tag: 'Worship',
    date: 'July 12, 2026',
    readTime: '4 min read',
    image: '/images/blog/prayer-times.png',
    imageAlt: 'Mosque silhouette at Maghrib dusk with warm gold and teal sky',
    sections: [
      {
        type: 'p',
        text: 'Prayer and fasting times depend on the sun\'s position where you are. Move cities — or even neighborhoods with different mosque conventions — and the clock can shift.',
      },
      { type: 'h2', text: 'Apps help. Mosques decide.' },
      {
        type: 'p',
        text: 'Calculation methods (angles for Fajr and Isha, for example) differ by region and scholarly preference. A well-built app estimates local times from your location. Your local mosque or trusted authority remains the final guide when numbers disagree.',
      },
      { type: 'h2', text: 'Practical tip for Ramadan' },
      {
        type: 'ul',
        items: [
          'Confirm Maghrib with your community especially on the first nights',
          'Allow a buffer if you are traveling between time zones',
          'Use app alerts as helpers, not as a replacement for the adhan you trust',
        ],
      },
      {
        type: 'p',
        text: 'RamadanFastTrack uses location to personalize Suhoor, Iftar, and prayer countdowns — while reminding you to follow local guidance when it differs.',
      },
    ],
  },
  {
    slug: 'hydration-between-maghrib-and-suhoor',
    title: 'Hydration Between Maghrib and Suhoor',
    excerpt:
      'How to rebuild fluids after Maghrib so thirst does not steal your focus the next day — without overdoing it at once.',
    tag: 'Wellness',
    date: 'July 3, 2026',
    readTime: '5 min read',
    image: '/images/blog/hydration.png',
    imageAlt: 'Glasses of water and a clay jug on a table after Iftar',
    sections: [
      {
        type: 'p',
        text: 'Long summer fasts ask a lot from your hydration. The evening window between Maghrib and Suhoor is your chance to refill calmly — not drown yourself in one sitting.',
      },
      { type: 'h2', text: 'A simple evening rhythm' },
      {
        type: 'ul',
        items: [
          'Start Iftar with water and dates, then pause before a full meal',
          'Sip steadily through the evening rather than chugging large amounts late at night',
          'Include hydrating foods: cucumber, watermelon, yogurt, soups',
        ],
      },
      { type: 'h2', text: 'Watch the thirst traps' },
      {
        type: 'p',
        text: 'Caffeine and very salty foods can increase fluid loss. If you enjoy coffee or tea, keep portions modest and pair them with water. Listen to your body — headaches and dry mouth the next day often point back to evening habits.',
      },
      {
        type: 'p',
        text: 'Pair your Maghrib reminder in RamadanFastTrack with a gentle water goal so recovery stays part of the routine, not an afterthought.',
      },
    ],
  },
  {
    slug: 'calm-ramadan-routine-with-kids',
    title: 'A Calm Ramadan Routine With Kids',
    excerpt:
      'Small household rhythms that protect Suhoor, prayer, and kindness — even when bedtime and energy levels are unpredictable.',
    tag: 'Family',
    date: 'June 22, 2026',
    readTime: '5 min read',
    image: '/images/blog/family-routine.png',
    imageAlt: 'Parent and child sharing a calm Ramadan evening at home',
    sections: [
      {
        type: 'p',
        text: 'Ramadan with children is rarely perfect — and it does not need to be. Consistency in a few loving rituals matters more than an elaborate schedule.',
      },
      { type: 'h2', text: 'Keep the anchors simple' },
      {
        type: 'ul',
        items: [
          'One shared Iftar dua, even on busy nights',
          'A short Quran moment after Maghrib when energy allows',
          'Suhoor prep the night before so mornings feel less chaotic',
        ],
      },
      { type: 'h2', text: 'Protect adult worship without guilt' },
      {
        type: 'p',
        text: 'Tag-team night prayers if needed. Celebrate small wins: a child who waits patiently for Iftar, a quieter Suhoor, a sincere apology after a tired moment. The month teaches mercy to the whole home.',
      },
      {
        type: 'p',
        text: 'Household Suhoor and Iftar alerts in RamadanFastTrack help the family move together — less negotiating, more presence.',
      },
    ],
  },
  {
    slug: 'traveling-during-ramadan',
    title: 'Traveling During Ramadan: Times, Intentions, and Tracking',
    excerpt:
      'How to stay oriented when airports, time zones, and Maghrib skies keep changing — without losing the spirit of the fast.',
    tag: 'Travel',
    date: 'June 10, 2026',
    readTime: '6 min read',
    image: '/images/blog/travel.png',
    imageAlt: 'Airplane window at dusk with travel documents and a phone during Ramadan',
    sections: [
      {
        type: 'p',
        text: 'Travel in Ramadan is a test of flexibility. Prayer directions shift, fasting lengths change with latitude, and airport food courts rarely feel serene. Intention and clarity go further than rigid plans.',
      },
      { type: 'h2', text: 'Before you fly' },
      {
        type: 'ul',
        items: [
          'Know whether you will follow origin or destination timings for that day according to trusted guidance',
          'Pack Suhoor-friendly snacks and a refillable bottle for layovers',
          'Update your app location when you land so Maghrib and Fajr match the new sky',
        ],
      },
      { type: 'h2', text: 'On the move' },
      {
        type: 'p',
        text: 'If you are eligible for travel concessions in the fast, consult knowledge you trust — apps cannot issue rulings. What they can do is keep local times visible so your worship stays coordinated with where you actually are.',
      },
      {
        type: 'p',
        text: 'RamadanFastTrack recalculates prayer and fasting windows from your location so city-hopping Mid-Ramadan stays manageable.',
      },
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== slug).slice(0, limit)
}
