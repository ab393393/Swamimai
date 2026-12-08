import type { Photo } from './profile';
export type Group = 'Numerology' | 'Vaastu' | 'Readings & practices' | 'Objects';
export type Offering = {
  slug: string;
  name: string;
  group: Group;
  photo: Photo;
  summary: string;
  audience: string;
  session: string;
  prepare: string;
  prompts: [string, string];
  faq: [string, string][];
  related: string[];
};
export const offerings: Offering[] = [
  {
    slug: 'numerology',
    name: 'Full numerology',
    group: 'Numerology',
    photo: 'numbers',
    summary: 'Explore your name and birth date together in a broad numerology reading.',
    audience: 'Choose a full reading when you have several questions or are new to numerology.',
    session:
      'The conversation looks at a name and birth date as a set. Ask which number system the practitioner uses and how the interpretations relate to the question you bring.',
    prepare:
      'Write down one question you would like time for. Keep your full name and date of birth for the private session.',
    prompts: ['The themes of a whole reading', 'How a name reading fits within it'],
    faq: [
      [
        'How does this differ from name numerology?',
        'A full reading considers several parts of your numerology profile. A name reading gives more time to one name or a small set of spellings.',
      ],
      [
        'Must I enter my birth date to enquire?',
        'Your preferred contact details and the topic are enough. Share a birth date privately if the session requires it.',
      ],
    ],
    related: ['name-numerology', 'vedic-numerology'],
  },
  {
    slug: 'name-numerology',
    name: 'Name numerology',
    group: 'Numerology',
    photo: 'numbers',
    summary: 'Look at the spelling and sound of a personal or business name through numerology.',
    audience:
      'This is a focused choice for someone weighing two spellings or exploring a name that already matters to them.',
    session:
      'Bring the exact spellings you use. The discussion can distinguish the number interpretation from practical considerations such as pronunciation, consistency and recognisability.',
    prepare:
      'Make a short list of candidate names and note how each is pronounced. Keep identity documents at home.',
    prompts: ['Comparing two spellings', 'Choosing a question for a business name'],
    faq: [
      [
        'Can I compare spellings?',
        'Yes, put that goal in the enquiry and ask how many options can be discussed in one session.',
      ],
      [
        'Do I have to change my name afterwards?',
        'You choose what to do with the reading. A consultation creates no obligation to change a name.',
      ],
    ],
    related: ['numerology', 'mobile-numerology'],
  },
  {
    slug: 'mobile-numerology',
    name: 'Mobile numerology',
    group: 'Numerology',
    photo: 'numbers',
    summary: 'Discuss the pattern of digits in an existing or proposed mobile number.',
    audience: 'This fits a question about a number you use, or a shortlist you are considering.',
    session:
      'The focus is the digit sequence and its interpretation within the practitioner’s chosen method. The availability of a number is a separate matter for your network provider.',
    prepare:
      'Note whether you want to discuss one number or compare options. Share candidate numbers privately during the reading.',
    prompts: ['Comparing digit patterns', 'Discussing a number you already use'],
    faq: [
      [
        'Should I put all the numbers in the form?',
        'Choose Mobile numerology and share only the number or email where you want a reply. Bring candidate numbers to the session.',
      ],
      [
        'Does this include activating a SIM?',
        'The consultation covers a reading. Your mobile provider handles availability and activation.',
      ],
    ],
    related: ['name-numerology', 'numerology'],
  },
  {
    slug: 'vedic-numerology',
    name: 'Vedic numerology',
    group: 'Numerology',
    photo: 'numbers',
    summary: 'Explore the traditional Indian framework for interpreting names, dates and numbers.',
    audience:
      'Choose this when you specifically want a reading grounded in Vedic numerology traditions.',
    session:
      'A useful starting question is how the practitioner derives a number and what that number represents within this tradition. You can ask how it differs from other numerology systems.',
    prepare:
      'Bring one theme you want to explore and ask privately which name or date details will be needed.',
    prompts: ['Understanding the method', 'Exploring a recurring number theme'],
    faq: [
      [
        'Is this the same as a horoscope?',
        'This offering focuses on numbers. For a birth chart or another service, ask what the practitioner offers before booking.',
      ],
      [
        'Can a beginner request this?',
        'Yes. Mention that you would like the terminology explained during the session.',
      ],
    ],
    related: ['numerology', 'numero-vastu'],
  },
  {
    slug: 'vastu',
    name: 'Vaastu consultation',
    group: 'Vaastu',
    photo: 'space',
    summary: 'Discuss the layout, orientation and everyday use of a home or workspace.',
    audience:
      'Vaastu may suit someone planning a move, arranging a room or considering how a space feels in daily use.',
    session:
      'Start with the room and its purpose. The practitioner can explain how Vaastu traditions read its layout, while you decide which suggestions fit your space and constraints.',
    prepare:
      'A simple sketch with the entrance, doors and windows is a useful starting point. Remove any exact address or private details from a plan.',
    prompts: ['A room with several uses', 'Preparing a simple floor plan'],
    faq: [
      [
        'Do I need a measured drawing?',
        'Describe the space when you enquire. The practitioner can confirm whether a rough layout or a measured drawing is useful.',
      ],
      [
        'Can I ask about a rented home?',
        'Yes. Mention rental restrictions so the discussion can focus on options within them.',
      ],
    ],
    related: ['numero-vastu', 'numerology'],
  },
  {
    slug: 'numero-vastu',
    name: 'Numero Vaastu',
    group: 'Vaastu',
    photo: 'space',
    summary: 'Bring a number-related question and a question about a space to one conversation.',
    audience:
      'This suits someone interested in both numerology and Vaastu, for example a number associated with a home and the way the home is arranged.',
    session:
      'Frame one question about the place and one about its numbering. Discuss how the practitioner combines the two approaches and what can reasonably be covered.',
    prepare:
      'Prepare a rough sketch and the number you want to discuss. Share identifying address details only if privately needed.',
    prompts: ['House numbers in context', 'Combining a layout and number question'],
    faq: [
      [
        'When would I choose Vaastu alone?',
        'Choose Vaastu when the layout is your main concern. Choose Numero Vaastu when you would like a number interpretation alongside it.',
      ],
      [
        'Can I start with a single room?',
        'Describe the room and the number question in your enquiry so the scope can be confirmed.',
      ],
    ],
    related: ['vastu', 'vedic-numerology'],
  },
  {
    slug: 'reiki',
    name: 'Reiki',
    group: 'Readings & practices',
    photo: 'still-life',
    summary: 'Enquire about Reiki as a quiet, personal spiritual practice.',
    audience:
      'This suits someone who wants to understand the practice, the setting and what participation involves.',
    session:
      'Before you agree to a session, ask the practitioner to explain the format and any proposed touch. Your preferences and comfort can guide the conversation.',
    prepare:
      'Write down questions about the setting or personal boundaries. Keep medical details out of the initial enquiry.',
    prompts: ['What happens in a Reiki session', 'Discussing comfort and preferences'],
    faq: [
      [
        'Can I ask about the format first?',
        'Yes. Ask about length, setting and what participation involves before agreeing to a session.',
      ],
      [
        'Is Reiki a medical treatment?',
        'Swamimai Vaastu offers Reiki as a spiritual practice. For health concerns, speak to a qualified healthcare professional.',
      ],
    ],
    related: ['healing-codes', 'switchwords'],
  },
  {
    slug: 'lal-kitab',
    name: 'Lal Kitab remedies',
    group: 'Readings & practices',
    photo: 'numbers',
    summary: 'Discuss traditional remedies, including practices associated with Lal Kitab.',
    audience:
      'Choose this to understand a traditional practice you have heard about or to discuss what it would involve.',
    session:
      'Ask about the background of a suggestion, its meaning and any materials or time involved. You can use the conversation to decide whether it fits your beliefs and circumstances.',
    prepare:
      'Bring the name or a brief description of the practice you want explained. Ask about any cost before deciding.',
    prompts: ['Understanding a traditional suggestion', 'Clarifying materials and time'],
    faq: [
      [
        'Can I ask about a remedy I heard about?',
        'Yes. Describe it briefly and ask whether it is within the practitioner’s scope.',
      ],
      [
        'Do I need to buy anything to enquire?',
        'The website enquiry is free to submit. Agree separately on session fees or materials before proceeding.',
      ],
    ],
    related: ['vedic-numerology', 'switchwords'],
  },
  {
    slug: 'tarot-reading',
    name: 'Tarot reading',
    group: 'Readings & practices',
    photo: 'cards',
    summary: 'Use card imagery as a starting point for a question and a conversation.',
    audience: 'Choose tarot if you would like to explore a situation from more than one perspective.',
    session:
      'Bring an open-ended question about your own choices. The symbolism on the cards gives the discussion structure while you decide which reflections are relevant.',
    prepare:
      'Try a question beginning with “What might I consider?” Keep names and details of other people private.',
    prompts: ['Reframing a question', 'Exploring the symbolism of a card'],
    faq: [
      [
        'Do I need my own deck?',
        'You can enquire without a deck. The practitioner can confirm what is needed for the session.',
      ],
      [
        'Can a session predict an exact result?',
        'Tarot is offered for reflection. Decisions and outcomes depend on circumstances beyond a reading.',
      ],
    ],
    related: ['face-reading', 'numerology'],
  },
  {
    slug: 'switchwords',
    name: 'Switchwords',
    group: 'Readings & practices',
    photo: 'numbers',
    summary: 'Explore words and short phrases used as prompts for personal reflection.',
    audience:
      'This suits someone curious about how language can form part of a personal spiritual routine.',
    session:
      'Discuss the meaning of a phrase and how the practitioner uses it. Bring your own wording so the conversation stays connected to something you recognise.',
    prepare:
      'Choose a theme in a sentence, such as attention or patience. You can ask how a phrase might be used and reviewed.',
    prompts: ['Choosing a phrase', 'Making a reflective routine'],
    faq: [
      [
        'Can I bring a phrase I already use?',
        'Yes. The practitioner can discuss it in the context of a Switchwords consultation.',
      ],
      [
        'How is this different from healing codes?',
        'Switchwords centre on words or phrases. Healing codes use symbolic sequences within a traditional practice.',
      ],
    ],
    related: ['healing-codes', 'reiki'],
  },
  {
    slug: 'healing-codes',
    name: 'Healing codes',
    group: 'Readings & practices',
    photo: 'numbers',
    summary: 'Learn how symbolic sequences are used in a personal spiritual practice.',
    audience:
      'Choose this for questions about the meaning of a code or how practitioners use sequences as a focus.',
    session:
      'Ask the practitioner to describe a sequence in plain language. The conversation concerns its symbolic use and your own interpretation.',
    prepare:
      'Bring a question about the practice. Keep prescriptions, diagnoses and treatment questions with a healthcare professional.',
    prompts: ['What a sequence represents', 'How a code is used for reflection'],
    faq: [
      [
        'What does “healing” mean here?',
        'It is the traditional name of this spiritual offering. The practice provides no diagnosis or clinical treatment.',
      ],
      [
        'Can I compare it with Switchwords?',
        'Yes. Ask about the different roles of words and symbolic sequences.',
      ],
    ],
    related: ['switchwords', 'reiki'],
  },
  {
    slug: 'face-reading',
    name: 'Face reading',
    group: 'Readings & practices',
    photo: 'practice',
    summary: 'Explore traditional interpretations of facial features in a personal reading.',
    audience: 'Choose this if you are curious about the tradition and want a reading about yourself.',
    session:
      'Ask how the practitioner approaches a reading and what information is needed. Interpretations are subjective, and the choice to participate rests with you.',
    prepare:
      'Request the format first. The website has no photo upload and does not require an image to enquire.',
    prompts: ['Understanding the tradition', 'Asking about image privacy'],
    faq: [
      [
        'Should I send a photograph here?',
        'No photo is needed for the enquiry. Discuss any later image request and how it will be handled directly.',
      ],
      [
        'Can I request a reading of someone else?',
        'Keep the enquiry about yourself. Another person should decide for themselves whether to take part.',
      ],
    ],
    related: ['tarot-reading', 'numerology'],
  },
  {
    slug: 'crystals',
    name: 'Crystals',
    group: 'Objects',
    photo: 'still-life',
    summary: 'Ask about a crystal’s colour, form, size and current availability.',
    audience:
      'For a personal collection, a gift or a piece you plan to handle often, start with how you intend to use it.',
    session:
      'Request a photograph of the specific piece, its dimensions and its price. Clarify any description of material, treatment or origin with the practitioner.',
    prepare:
      'Describe the kind of piece and size you have in mind. A product enquiry places no order and takes no payment.',
    prompts: ['A crystal for a desk', 'A gift in a particular size'],
    faq: [
      [
        'Is the pictured crystal available?',
        'Website images illustrate the collection categories. Ask for a current photograph and price for the particular piece.',
      ],
      [
        'How can I check its size?',
        'Ask for measurements and a photo with a scale reference before making a decision.',
      ],
    ],
    related: ['rudraksha', 'reiki'],
  },
  {
    slug: 'rudraksha',
    name: 'Rudraksha',
    group: 'Objects',
    photo: 'beads',
    summary: 'Enquire about individual Rudraksha beads and pieces for personal use or gifting.',
    audience:
      'This enquiry is for someone comparing bead sizes, a single bead and a strung piece, or selecting a gift.',
    session:
      'Ask for current photographs, measurements and the description of the particular bead. The practitioner can confirm which pieces are available and any care instructions.',
    prepare:
      'Note the preferred size and format. Ask about the exact piece, total price and applicable terms before placing an order.',
    prompts: ['Choosing a size', 'Comparing a single bead and a strung piece'],
    faq: [
      [
        'Can I ask about the bead’s markings?',
        'Yes. Request detailed photographs of the actual bead and ask what supporting information is available.',
      ],
      [
        'Does the website take payment?',
        'Product enquiries start a conversation. Availability and any order arrangements are confirmed directly.',
      ],
    ],
    related: ['crystals', 'vedic-numerology'],
  },
];
export const servicePath = (o: Offering) =>
  (o.group === 'Objects' ? '/products/' : '/services/') + o.slug;
export const findOffering = (slug: string) => offerings.find((x) => x.slug === slug);
