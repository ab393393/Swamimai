export type LifePathInfo = {
  num: number;
  title: string;
  keywords: string;
  overview: string;
  strengths: string;
  challenges: string;
  affinity: string;
};

export const LIFE_PATHS: LifePathInfo[] = [
  {
    num: 1,
    title: 'The Pioneer',
    keywords: 'Initiative · Independence · Originality',
    overview:
      'Life Path 1 carries the imprint of self-direction and fresh starts. You learn most naturally by stepping forward first, trusting direct experience, and shaping ideas into tangible momentum.',
    strengths: 'Decisive action, self-reliance, inventive problem-solving, quiet courage under pressure.',
    challenges: 'Impatience with slower pacing, over-carrying responsibility alone, mistaking control for clarity.',
    affinity: 'Harmonic with 3, 5, and 6',
  },
  {
    num: 2,
    title: 'The Peacemaker',
    keywords: 'Intuition · Diplomacy · Partnership',
    overview:
      'Life Path 2 is tuned to nuance, tone, and subtle relational undercurrents. Where others see friction, you perceive how opposing needs can settle into a steady equilibrium.',
    strengths: 'Deep empathy, tactile listening, mediation, patience for slow-ripening craft and alliances.',
    challenges: 'Hesitating to state personal boundaries, absorbing surrounding tension, second-guessing quiet instincts.',
    affinity: 'Harmonic with 4, 6, and 8',
  },
  {
    num: 3,
    title: 'The Expressive',
    keywords: 'Communication · Joy · Creative Form',
    overview:
      'Life Path 3 brings vitality through voice, image, and story. Your energy clarifies when shared—turning inner observations into conversations, aesthetics, or work that lifts a room.',
    strengths: 'Articulate expression, warmth, imaginative synthesis, natural optimism during change.',
    challenges: 'Scattering attention across too many sparks, smoothing over harder feelings with charm.',
    affinity: 'Harmonic with 1, 5, and 9',
  },
  {
    num: 4,
    title: 'The Architect',
    keywords: 'Structure · Craft · Enduring Order',
    overview:
      'Life Path 4 builds what lasts. Grounded in patient method and practical stewardship, you turn abstract intentions into reliable routines, spaces, and systems others can lean on.',
    strengths: 'Steadfast follow-through, analytical clarity, devotion to craft, calm reliability in crises.',
    challenges: 'Over-tightening into rigid schedules, resisting unscripted turns, forgetting to rest between milestones.',
    affinity: 'Harmonic with 2, 6, and 8',
  },
  {
    num: 5,
    title: 'The Explorer',
    keywords: 'Adaptability · Curiosity · Freedom',
    overview:
      'Life Path 5 learns through movement, contrast, and lived variety. Stagnation dulls your clarity; thoughtful change, travel, and new skills keep your judgment sharp and awake.',
    strengths: 'Resourcefulness, magnetic curiosity, quick adaptation, bridging diverse worlds and people.',
    challenges: 'Restlessness before commitments bear fruit, trading depth for constant novelty.',
    affinity: 'Harmonic with 1, 3, and 7',
  },
  {
    num: 6,
    title: 'The Steward',
    keywords: 'Harmony · Care · Domestic Grace',
    overview:
      'Life Path 6 gravitates toward home, beauty, and mutual responsibility. You notice when a space or household is out of tune and instinctively work to restore warmth and proportion.',
    strengths: 'Loyal protection, aesthetic sensibility, hospitality, steady commitment to family and community.',
    challenges: 'Over-functioning for others, perfectionism around domestic standards, neglecting personal solitude.',
    affinity: 'Harmonic with 2, 4, and 9',
  },
  {
    num: 7,
    title: 'The Seeker',
    keywords: 'Contemplation · Inquiry · Discernment',
    overview:
      'Life Path 7 looks beneath surface appearances. Drawn to quiet study, pattern recognition, and spiritual or technical depth, you need unhurried silence to hear your own counsel clearly.',
    strengths: 'Penetrating insight, independent scholarship, poise in solitude, resistance to shallow hype.',
    challenges: 'Withdrawing when misunderstood, over-analysing heartfelt choices, mistrusting simple support.',
    affinity: 'Harmonic with 5 and 9',
  },
  {
    num: 8,
    title: 'The Executive',
    keywords: 'Stewardship · Authority · Material Balance',
    overview:
      'Life Path 8 works at the intersection of vision and tangible scale. Your lesson is learning how ambition, generosity, and ethical authority reinforce one another over the long arc.',
    strengths: 'Strategic foresight, resilience, capacity to organise resources, calm poise with large stakes.',
    challenges: 'Measuring worth strictly by output, carrying unspoken strain, reluctance to delegate.',
    affinity: 'Harmonic with 2, 4, and 6',
  },
  {
    num: 9,
    title: 'The Humanitarian',
    keywords: 'Compassion · Completion · Perspective',
    overview:
      'Life Path 9 holds the widest horizon of the single digits. Marked by empathy and an intuitive grasp of endings and renewal, you thrive when your work serves something larger than ego.',
    strengths: 'Generous perspective, artistic sensitivity, forgiveness, natural mentorship across generations.',
    challenges: 'Holding onto chapters that have naturally closed, absorbing collective grief without replenishment.',
    affinity: 'Harmonic with 3, 6, and 7',
  },
  {
    num: 11,
    title: 'The Intuitive · Master Number',
    keywords: 'Insight · Inspiration · Attunement',
    overview:
      'Unreduced Master Number 11 heightens the sensitivity of 2 with lightning intuition. Ideas often arrive whole before language catches up; grounding your nervous system lets that perception serve calmly.',
    strengths: 'Visionary empathy, symbolic literacy, quiet catalytic presence in creative or advisory work.',
    challenges: 'Sensory overwhelm, alternating between self-doubt and intense idealism.',
    affinity: 'Carries both 11 and foundational 2 qualities',
  },
  {
    num: 22,
    title: 'The Master Builder · Master Number',
    keywords: 'Vision · Structure · Lasting Scale',
    overview:
      'Unreduced Master Number 22 pairs 11’s breadth of vision with 4’s disciplined hands. You are at your steadiness when translating high ideals into concrete spaces, institutions, or craft.',
    strengths: 'Architectural patience, practical mastery, rare capacity to unite inspiration and execution.',
    challenges: 'Fear of falling short of grand internal expectations, carrying heavy pressure quietly.',
    affinity: 'Carries both 22 and foundational 4 qualities',
  },
  {
    num: 33,
    title: 'The Master Teacher · Master Number',
    keywords: 'Compassion · Guidance · Creative Service',
    overview:
      'Unreduced Master Number 33 blends the expressive warmth of 3 with the stewardship of 6. Its current moves through patient teaching, healing arts, and creating spaces where others feel safe to grow.',
    strengths: 'Nurturing wisdom, expressive clarity, steady heart-centred leadership without ego.',
    challenges: 'Over-giving until depleted, assuming emotional responsibility for another person’s path.',
    affinity: 'Carries both 33 and foundational 6 qualities',
  },
];

export type MajorCard = {
  numeral: string;
  index: number;
  name: string;
  element: string;
  upright: string;
  reversed: string;
  reflection: string;
};

export const MAJOR_ARCANA: MajorCard[] = [
  {
    numeral: '0',
    index: 0,
    name: 'The Fool',
    element: 'Air · Uranus',
    upright: 'Clean beginnings, open curiosity, stepping forward without stale baggage.',
    reversed: 'Hesitation before an obvious threshold, or leaping without checking footing.',
    reflection: 'Where would beginner’s curiosity serve you better than trying to predict every outcome?',
  },
  {
    numeral: 'I',
    index: 1,
    name: 'The Magician',
    element: 'Air · Mercury',
    upright: 'Focused skill, aligning thought with tangible craft; the tools you need are already at hand.',
    reversed: 'Scattered intention, overthinking presentation instead of beginning the real work.',
    reflection: 'Which existing skill or resource are you overlooking right in front of you?',
  },
  {
    numeral: 'II',
    index: 2,
    name: 'The High Priestess',
    element: 'Water · Moon',
    upright: 'Quiet knowing, patience before speaking, honouring subtle signals and stillness.',
    reversed: 'Drowning out inner discernment with outside noise or rushing an unripe answer.',
    reflection: 'What already feels quietly clear to you when you stop polling other opinions?',
  },
  {
    numeral: 'III',
    index: 3,
    name: 'The Empress',
    element: 'Earth · Venus',
    upright: 'Nourishment, sensory ease, patient creative growth rooted in beauty and care.',
    reversed: 'Creative dryness from neglecting rest, or tending everyone else’s garden before your own.',
    reflection: 'How can your daily space feel gentler, warmer, and more supportive this week?',
  },
  {
    numeral: 'IV',
    index: 4,
    name: 'The Emperor',
    element: 'Fire · Aries',
    upright: 'Steady boundaries, clear structure, calm stewardship over home or enterprise.',
    reversed: 'Rigid control out of fear, or avoiding a necessary boundary conversation.',
    reflection: 'Where would one clear, calm boundary restore order without creating friction?',
  },
  {
    numeral: 'V',
    index: 5,
    name: 'The Hierophant',
    element: 'Earth · Taurus',
    upright: 'Lineage, trusted counsel, proven principles, learning within a grounded tradition.',
    reversed: 'Following form out of habit long after its living meaning has faded.',
    reflection: 'Which time-tested principle still rings true for you, and which habit feels merely inherited?',
  },
  {
    numeral: 'VI',
    index: 6,
    name: 'The Lovers',
    element: 'Air · Gemini',
    upright: 'Wholehearted alignment, conscious choice, harmony between values and commitment.',
    reversed: 'Divided attention, hedging between paths instead of choosing with integrity.',
    reflection: 'What choice brings your daily actions closest to what you genuinely value?',
  },
  {
    numeral: 'VII',
    index: 7,
    name: 'The Chariot',
    element: 'Water · Cancer',
    upright: 'Collected direction, holding opposing pulls in balance to move steadily forward.',
    reversed: 'Pushing harder without checking direction, or letting scattered impulses steer.',
    reflection: 'What single destination deserves your undivided reins right now?',
  },
  {
    numeral: 'VIII',
    index: 8,
    name: 'Strength',
    element: 'Fire · Leo',
    upright: 'Quiet fortitude, patience, meeting intensity with steady warmth rather than force.',
    reversed: 'Self-doubt wearing down composure, or mistaking exhaustion for resilience.',
    reflection: 'Where could gentle steadiness accomplish what sheer effort has struggled to shift?',
  },
  {
    numeral: 'IX',
    index: 9,
    name: 'The Hermit',
    element: 'Earth · Virgo',
    upright: 'Intentional solitude, inner lantern, stepping back to hear your own clarity.',
    reversed: 'Isolation that turns brooding rather than restorative, or avoiding quiet reflection.',
    reflection: 'What question needs an hour of unhurried silence rather than another discussion?',
  },
  {
    numeral: 'X',
    index: 10,
    name: 'Wheel of Fortune',
    element: 'Fire · Jupiter',
    upright: 'Turning of cycles, timely shifts, recognising larger rhythms beyond personal control.',
    reversed: 'Clinging to yesterday’s season when circumstances have already begun to turn.',
    reflection: 'What cycle in your work or home is visibly shifting—and how can you meet it lightly?',
  },
  {
    numeral: 'XI',
    index: 11,
    name: 'Justice',
    element: 'Air · Libra',
    upright: 'Fairness, clear-eyed truth, cause and effect weighed without distortion.',
    reversed: 'Tipping the scales with harsh self-judgement or avoiding an honest reckoning.',
    reflection: 'If you looked at this situation as a calm, neutral observer, what would feel balanced?',
  },
  {
    numeral: 'XII',
    index: 12,
    name: 'The Hanged Man',
    element: 'Water · Neptune',
    upright: 'Deliberate pause, seeing a familiar dilemma from an unexpected angle.',
    reversed: 'Stalling indefinitely in limbo when the insight you needed has already arrived.',
    reflection: 'What changes if you temporarily stop forcing an outcome and invert your assumption?',
  },
  {
    numeral: 'XIII',
    index: 13,
    name: 'Death',
    element: 'Water · Scorpio',
    upright: 'Clean completion, natural shedding of what has run its course to make room for renewal.',
    reversed: 'Dragging out a natural ending out of habit or fear of empty space.',
    reflection: 'What outdated commitment or clutter is ready to be released cleanly?',
  },
  {
    numeral: 'XIV',
    index: 14,
    name: 'Temperance',
    element: 'Fire · Sagittarius',
    upright: 'Measured blending, patience, restoring rhythm between effort and ease.',
    reversed: 'Swinging between extremes, rushing what requires slow calibration.',
    reflection: 'Where in your schedule or space do two opposites need a gentler middle ground?',
  },
  {
    numeral: 'XV',
    index: 15,
    name: 'The Devil',
    element: 'Earth · Capricorn',
    upright: 'Examining attachments, unspoken habits, or gilded cages you actually hold the key to.',
    reversed: 'Loosening an old tie, naming a subtle pattern clearly enough to step free.',
    reflection: 'Which obligation feels fixed from the outside, yet rests on an unspoken agreement?',
  },
  {
    numeral: 'XVI',
    index: 16,
    name: 'The Tower',
    element: 'Fire · Mars',
    upright: 'Sudden clarity breaking through brittle structures; truth clearing the air.',
    reversed: 'Delaying an inevitable change, feeling the tremor while pretending nothing moved.',
    reflection: 'What fragile arrangement would actually feel lighter if you rebuilt it honestly?',
  },
  {
    numeral: 'XVII',
    index: 17,
    name: 'The Star',
    element: 'Air · Aquarius',
    upright: 'Quiet hope, renewal after strain, clarity flowing cleanly without urgency.',
    reversed: 'Fatigue dimming perspective, forgetting how far your steadiness has brought you.',
    reflection: 'What small practice restores calm faith in your longer direction?',
  },
  {
    numeral: 'XVIII',
    index: 18,
    name: 'The Moon',
    element: 'Water · Pisces',
    upright: 'Walking by twilight, navigating nuance, dreams, and subtle emotional currents.',
    reversed: 'Mist clearing at dawn, distinguishing genuine intuition from anxious projection.',
    reflection: 'Are you reacting to what is actually present, or to a shadow from earlier experience?',
  },
  {
    numeral: 'XIX',
    index: 19,
    name: 'The Sun',
    element: 'Fire · Sun',
    upright: 'Warmth, uncomplicated vitality, open clarity where things stand plainly in daylight.',
    reversed: 'Temporary cloud cover muting joy, or shrinking from recognition that fits you.',
    reflection: 'Where can you welcome simplicity and open warmth without complicating it?',
  },
  {
    numeral: 'XX',
    index: 20,
    name: 'Judgement',
    element: 'Fire · Pluto',
    upright: 'Awakening to a truer calling, forgiving earlier missteps, answering with maturity.',
    reversed: 'Harsh inner criticism silencing a clear next chapter.',
    reflection: 'What older chapter are you ready to integrate so you can step forward unburdened?',
  },
  {
    numeral: 'XXI',
    index: 21,
    name: 'The World',
    element: 'Earth · Saturn',
    upright: 'Wholeness, integration, completing a meaningful cycle with poise and gratitude.',
    reversed: 'A loose thread waiting to be tied off before celebrating what you have built.',
    reflection: 'What milestone have you already reached that deserves quiet acknowledgement before the next?',
  },
];

export const TAROT_SUITS = [
  {
    name: 'Suit of Wands',
    element: 'Fire',
    theme: 'Initiative, Purpose & Creative Momentum',
    description:
      'Wands trace spark, ambition, and lived courage—from the first impulse of an Ace to carrying a long project across the finish line.',
    icon: 'wand' as const,
  },
  {
    name: 'Suit of Cups',
    element: 'Water',
    theme: 'Emotion, Intuition & Relational Depth',
    description:
      'Cups reflect heart, hospitality, memory, and subtle feeling—how we connect, grieve, forgive, and keep spaces emotionally nourishing.',
    icon: 'cup' as const,
  },
  {
    name: 'Suit of Swords',
    element: 'Air',
    theme: 'Clarity, Discernment & Honest Speech',
    description:
      'Swords examine thought, truth, boundaries, and decision-making—cutting through ambiguity while reminding us not to wound with over-analysis.',
    icon: 'sword' as const,
  },
  {
    name: 'Suit of Pentacles',
    element: 'Earth',
    theme: 'Home, Craft, Work & Tangible Stability',
    description:
      'Pentacles ground spirit in everyday form: stewardship of your home, steady livelihood, health habits, and patient craft.',
    icon: 'pentacle' as const,
  },
];

export type ZodiacSign = {
  id: string;
  name: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  ruler: string;
  summary: string;
  strengths: string;
  balance: string;
  glyph: string;
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: 'aries',
    name: 'Aries',
    dates: 'March 21 – April 19',
    element: 'Fire',
    modality: 'Cardinal',
    ruler: 'Mars',
    summary: 'Direct, pioneering, and candid—Aries brings the first spark that turns intention into movement.',
    strengths: 'Decisive courage, clean honesty, fresh momentum.',
    balance: 'Leave room for slow pacing so urgency never crowds out clarity.',
    glyph: 'M7 10c0-3 2-5 4.5-5S16 7 16 10c0 2.5-2 4.5-4 8.5m0 0c-2-4-4-6-4-8.5',
  },
  {
    id: 'taurus',
    name: 'Taurus',
    dates: 'April 20 – May 20',
    element: 'Earth',
    modality: 'Fixed',
    ruler: 'Venus',
    summary: 'Rooted in tactile beauty, patience, and steady devotion to whatever is built with care.',
    strengths: 'Calm reliability, sensory discernment, enduring loyalty.',
    balance: 'Distinguish comforting stability from holding onto outgrown routines.',
    glyph: 'M6 5c1.5 2.5 3.5 4 6 4s4.5-1.5 6-4M12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    dates: 'May 21 – June 20',
    element: 'Air',
    modality: 'Mutable',
    ruler: 'Mercury',
    summary: 'Quick-witted, observant, and curious—translating patterns across conversations and ideas.',
    strengths: 'Mental agility, lucid storytelling, natural adaptability.',
    balance: 'Quiet periods away from constant inputs sharpen true insight.',
    glyph: 'M6 5c4 1.5 8 1.5 12 0M6 19c4-1.5 8-1.5 12 0M9.5 5.8v12.4M14.5 5.8v12.4',
  },
  {
    id: 'cancer',
    name: 'Cancer',
    dates: 'June 21 – July 22',
    element: 'Water',
    modality: 'Cardinal',
    ruler: 'Moon',
    summary: 'Attuned to atmosphere, memory, and sanctuary—sensing immediately how a home holds its people.',
    strengths: 'Protective warmth, emotional intelligence, strong intuition.',
    balance: 'Offer yourself the same steady refuge you create for others.',
    glyph: 'M17 8.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM7 15.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0ZM7 8c3-3 8.5-3 11 0M17 16c-3 3-8.5 3-11 0',
  },
  {
    id: 'leo',
    name: 'Leo',
    dates: 'July 23 – August 22',
    element: 'Fire',
    modality: 'Fixed',
    ruler: 'Sun',
    summary: 'Radiant, generous, and wholehearted—bringing warmth, dignity, and creative presence to any room.',
    strengths: 'Warm leadership, expressive generosity, steadfast heart.',
    balance: 'Let quiet self-respect anchor you even without outer applause.',
    glyph: 'M8 15a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Zm1.8-4.2C11.5 6.5 16.5 6 17 10.5c.4 3.5-2.5 7 1 8.5',
  },
  {
    id: 'virgo',
    name: 'Virgo',
    dates: 'August 23 – September 22',
    element: 'Earth',
    modality: 'Mutable',
    ruler: 'Mercury',
    summary: 'Thoughtful, observant, and devoted to refining everyday details until life runs with quiet grace.',
    strengths: 'Precision, practical care, discerning pattern recognition.',
    balance: 'Aim for living harmony rather than exhausting perfection.',
    glyph: 'M5 6v12M5 9c0-2.5 3-2.5 3 0v9M8 9c0-2.5 3-2.5 3 0v9M11 9c0-2.5 3-2.5 3 0v5c0 3 2.5 4.5 5 2M14 11c2.5-1 4 1 1 4.5',
  },
  {
    id: 'libra',
    name: 'Libra',
    dates: 'September 23 – October 22',
    element: 'Air',
    modality: 'Cardinal',
    ruler: 'Venus',
    summary: 'Guided by proportion, poise, and reciprocity—seeking spaces and agreements that feel fair.',
    strengths: 'Diplomatic clarity, refined aesthetic sense, balanced judgment.',
    balance: 'Do not defer a clear personal stance purely to keep surface peace.',
    glyph: 'M5 17h14M5 13h4a3 3 0 1 1 6 0h4',
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    dates: 'October 23 – November 21',
    element: 'Water',
    modality: 'Fixed',
    ruler: 'Mars · Pluto',
    summary: 'Concentrated, perceptive, and transformative—looking past polite surfaces to what endures.',
    strengths: 'Unflinching depth, quiet loyalty, emotional resilience.',
    balance: 'Allow trust to breathe without guarding every corner.',
    glyph: 'M5 6v12M5 9c0-2.5 3-2.5 3 0v9M8 9c0-2.5 3-2.5 3 0v9M11 9c0-2.5 3-2.5 3 0v7c0 2 2 2.5 4 1.5l1.5-2m0 0-2.2-.3m2.2.3-.2 2.2',
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    dates: 'November 22 – December 21',
    element: 'Fire',
    modality: 'Mutable',
    ruler: 'Jupiter',
    summary: 'Open-horizoned and philosophical—always asking how everyday choices fit into a larger meaning.',
    strengths: 'Candid optimism, broad synthesis, love of learning.',
    balance: 'Ground wide vision with patient follow-through at home.',
    glyph: 'M6 18 18 6m0 0h-6m6 0v6M9 11l4 4',
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    dates: 'December 22 – January 19',
    element: 'Earth',
    modality: 'Cardinal',
    ruler: 'Saturn',
    summary: 'Measured, patient, and far-seeing—valuing earned mastery, integrity, and things built to last.',
    strengths: 'Long-term stewardship, composure under weight, quiet wisdom.',
    balance: 'Make deliberate space for lightness alongside responsibility.',
    glyph: 'M5 7v10M5 10c0-2.5 3.5-2.5 3.5 0v7c0 2 2 3 4 1.5s2.5-4.5 1-6-3.5.5-2 3 4 4.5 6.5 2',
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    dates: 'January 20 – February 18',
    element: 'Air',
    modality: 'Fixed',
    ruler: 'Saturn · Uranus',
    summary: 'Independent-minded and inventive—stepping slightly outside convention to see the whole pattern.',
    strengths: 'Original perspective, humane fairness, calm objectivity.',
    balance: 'Stay rooted in tactile daily warmth alongside big ideas.',
    glyph: 'M4 10l2.5-2.5L9 10l2.5-2.5L14 10l2.5-2.5L19 10M4 15l2.5-2.5L9 15l2.5-2.5L14 15l2.5-2.5L19 15',
  },
  {
    id: 'pisces',
    name: 'Pisces',
    dates: 'February 19 – March 20',
    element: 'Water',
    modality: 'Mutable',
    ruler: 'Jupiter · Neptune',
    summary: 'Receptive, poetic, and compassionate—attuned to silence, symbolism, and subtle emotional weather.',
    strengths: 'Deep empathy, symbolic imagination, gentle adaptability.',
    balance: 'Keep clear daily rhythms and serene personal spaces to stay grounded.',
    glyph: 'M7 5c3 4 3 10 0 14M17 5c-3 4-3 10 0 14M5 12h14',
  },
];
