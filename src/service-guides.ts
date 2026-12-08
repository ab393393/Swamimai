type ServiceGuide = {
  title: string;
  description: string;
  question: string;
  answer: string;
  checklist: string[];
  faq: [string, string];
  guide: string;
  search: string;
  decision?: {
    question: string;
    answer: string;
    examples: { title: string; text: string; href?: string }[];
    faq: [string, string];
  };
};

export const serviceGuides: Record<string, ServiceGuide> = {
  numerology: {
    title: 'Full numerology reading in Thane West',
    description:
      'Explore how a full numerology reading brings your name and birth date together. Compare it with focused readings and request a session in Thane West.',
    question: 'What does a full numerology reading cover?',
    answer:
      'A full numerology reading considers your name and birth date together through a traditional number system. It fits a broad question about your numerology profile, especially when you want to understand how more than one number is interpreted.',
    checklist: [
      'Write down your main question in one sentence.',
      'Ask which calculations and interpretations the reading covers.',
      'Keep your full birth date for the private discussion.',
    ],
    faq: [
      'Can I ask about a life path or birth number?',
      'Yes. Mention the term you want explained. The practitioner can clarify how it is calculated and whether it is covered in your session.',
    ],
    guide: 'choosing-a-numerology-reading',
    search: 'life path birth date birth number moolank bhagyank full reading',
    decision: {
      question: 'Which numerology consultation fits your question?',
      answer:
        'Choose a full numerology reading if you want to discuss your name and birth date together. For one decision, such as comparing two spellings or choosing between available phone numbers, a focused reading gives that question more room.',
      examples: [
        {
          title: 'Name numerology for a spelling decision',
          text: 'Bring the exact spellings you are considering and ask how each one is interpreted.',
          href: '/services/name-numerology',
        },
        {
          title: 'Mobile number numerology for two candidate numbers',
          text: 'Choose this when the digits of your existing or proposed phone number are the main question.',
          href: '/services/mobile-numerology',
        },
        {
          title: 'Vedic numerology for a birth-number calculation',
          text: 'Choose this if you want to understand how Moolank or Bhagyank is calculated and discussed.',
          href: '/services/vedic-numerology',
        },
      ],
      faq: [
        'Can I enquire if I have never had a numerology reading?',
        'Yes. Start with what you want to understand, such as how the practitioner reads your name alongside your birth date. The practice can confirm the scope and fee before you choose a session.',
      ],
    },
  },
  'name-numerology': {
    title: 'Name numerology in Thane West',
    description:
      'Compare personal or business name spellings with Swamimai Vaastu in Thane West. See what to prepare for a name numerology consultation.',
    question: 'What can I compare in a name numerology session?',
    answer:
      'Name numerology compares exact spellings of a personal or business name using the practitioner’s number system. You can ask how each spelling changes the calculation, then consider the result alongside pronunciation, recognisability and where you use the name.',
    checklist: [
      'Write each candidate spelling exactly as it would appear in use.',
      'Note how it is pronounced and where you plan to use it.',
      'Ask how many personal or business names the session can cover.',
    ],
    faq: [
      'Can I use this for a shop or brand name?',
      'You can enquire about comparing candidate business names. Check availability, legal registration and trademark questions separately with the appropriate sources.',
    ],
    guide: 'name-or-mobile-number-numerology',
    search: 'name correction name spelling change brand shop company business name',
    decision: {
      question: 'How does a name numerology consultation compare different spellings?',
      answer:
        'Bring the exact spellings you would use and explain where the name appears. During a name numerology consultation, ask how a letter change affects the calculation and what that change means in the practitioner’s method.',
      examples: [
        {
          title: 'Personal name spelling',
          text: 'If you are comparing Nila and Neela, write both versions as you would use them and say whether you pronounce them the same way. Mention whether the choice is for everyday use, a social profile or a professional name.',
        },
        {
          title: 'Business name numerology',
          text: 'Bring the full name customers will see. For a shop, compare two shortlisted spellings and note whether words such as “Studio” are part of the name. Check usability and name availability separately.',
        },
      ],
      faq: [
        'Can I enquire about name correction numerology before settling on a spelling?',
        'Yes. Say whether it is for a personal name or a business and how many spellings you want to discuss. You can keep the exact spellings for the private conversation.',
      ],
    },
  },
  'mobile-numerology': {
    title: 'Mobile number numerology in Thane West',
    description:
      'Compare an existing phone number or a shortlist of new numbers with Swamimai Vaastu. Find out how to prepare for mobile number numerology in Thane West.',
    question: 'How does a mobile number numerology reading work?',
    answer:
      'A mobile number numerology reading looks at the digits of a phone number through a traditional number system. You can discuss a number you already use or compare a small shortlist before choosing one with your mobile provider.',
    checklist: [
      'Decide whether to review a current number or compare new options.',
      'Note practical questions such as the cost and effort of switching.',
      'Share candidate numbers privately during the session. Keep SIM, account and OTP details private.',
    ],
    faq: [
      'Do I need to get a new number before the consultation?',
      'You can request a reading with your current number or bring a shortlist for discussion. Check availability with your mobile provider before making a decision.',
    ],
    guide: 'name-or-mobile-number-numerology',
    search: 'mobile number analysis phone number numerology sim digit shortlist',
    decision: {
      question: 'How can you compare two mobile numbers before choosing one?',
      answer:
        'Tell the practice whether you want to review your current number or compare available replacements. Share the full candidate numbers privately if needed. The practitioner can explain how the digit sequences are read in the method used for your session.',
      examples: [
        {
          title: 'A number you already use',
          text: 'Explain how you use the number and ask what the reading can cover. Consider the effort of updating banking, work and account recovery details before deciding to switch.',
        },
        {
          title: 'A shortlist from your provider',
          text: 'Confirm which numbers are available and any extra cost. Bring the shortlist to the conversation and ask the practitioner to explain how the interpretation differs for each option.',
        },
      ],
      faq: [
        'Can I compare a personal number with a business number?',
        'You can ask about both. Mention that they serve different purposes and confirm how many numbers can be discussed in one session. Keep SIM, account and verification information private.',
      ],
    },
  },
  'vedic-numerology': {
    title: 'Vedic numerology in Thane West',
    description:
      'Learn what Vedic numerology says about birth numbers, dates and names. Prepare a question and request a traditional numbers consultation in Thane West.',
    question: 'What is Vedic numerology?',
    answer:
      'Vedic numerology is a traditional Indian approach to interpreting numbers associated with a date or name. A consultation can explain the calculation behind terms such as Moolank or Bhagyank and how the practitioner uses them in a reading.',
    checklist: [
      'Choose one term or calculation you would like explained.',
      'Ask which details the practitioner needs before the session.',
      'Keep birth details for private discussion.',
    ],
    faq: [
      'What is the difference between Moolank and Bhagyank?',
      'In common usage, Moolank is calculated from the day of the month and Bhagyank from the full date of birth. Ask the practitioner how these terms are used in the method they follow.',
    ],
    guide: 'choosing-a-numerology-reading',
    search: 'vedic indian numerology moolank mulank bhagyank destiny birth number',
    decision: {
      question: 'What is a useful question to bring about Moolank or Bhagyank?',
      answer:
        'Start with the calculation you want to understand. In one common method, a birth day of 24 gives a Moolank of 6 by adding 2 and 4. Bhagyank uses the full date, so it answers a different calculation question.',
      examples: [
        {
          title: 'Checking the calculation',
          text: 'Ask the practitioner to show which digits they use, when they reduce the total and how their method handles numbers you have seen described differently.',
          href: '/blog/moolank-and-bhagyank',
        },
        {
          title: 'Understanding the interpretation',
          text: 'Ask what each number is used to discuss in the practitioner’s tradition. You can bring the term you read about and keep your full birth date for the session.',
        },
      ],
      faq: [
        'Can I bring results from two online numerology calculators?',
        'Yes. Note the labels and results you got and ask which inputs and reduction steps each result uses. Share your full birth date privately if it is needed to check the calculation.',
      ],
    },
  },
  vastu: {
    title: 'Vaastu consultant in Thane West',
    description:
      'Request a Vaastu consultation in Thane West for a home, rented flat or office. Learn how to compare floor plans and discuss changes without demolition.',
    question: 'What should I bring to a Vaastu consultation for a flat?',
    answer:
      'Bring a sketch or copy of your floor plan showing the entrance, rooms, windows and any directions you can verify. Tell your Vaastu consultant whether you are renting, comparing flats or planning an office layout. If you cannot renovate, mark fixed fittings and bring two options for arranging movable furniture.',
    checklist: [
      'Mark the entrance, kitchen and rooms relevant to your question.',
      'Add a north arrow if you know the orientation. Flag uncertain directions.',
      'Describe what can move and what must stay in place, especially in a rented flat.',
    ],
    faq: [
      'Can I ask about a floor plan before buying a flat in Thane?',
      'Yes. Mention that you are comparing or considering a property and ask what sketches the practitioner needs. Use an architect or other qualified professional for structural and building-safety decisions.',
    ],
    guide: 'prepare-for-a-vastu-consultation',
    search: 'vaastu vastu shastra vastu consultant flat apartment home office floor plan rented home',
    decision: {
      question: 'How do you compare two flats before buying or renting in Thane?',
      answer:
        'Prepare one floor plan for each flat. Mark the main entrance, kitchen and rooms you use most. Add a north arrow when you can verify it. Tell Swamimai Vaastu what you need from the space so the practice can confirm the scope of the comparison.',
      examples: [
        {
          title: 'Two flats in the same building',
          text: 'Label the plans separately, even when the layouts look similar. Note which entrance belongs to each flat and flag any orientation you have not confirmed. A simple sketch is enough to start the enquiry.',
          href: '/blog/prepare-for-a-vastu-consultation',
        },
        {
          title: 'A rented flat where you cannot renovate',
          text: 'Mark fixed fittings and bring one or two ways to arrange movable furniture. Tell the practitioner what the lease allows so the conversation can focus on options without demolition.',
          href: '/blog/vastu-for-rented-flats',
        },
        {
          title: 'An office or shop layout',
          text: 'Show entrances, customer circulation and where people work. Mention whether this is a new fit-out or an occupied workspace and which areas need to stay in use.',
        },
      ],
      faq: [
        'How do I get a fee quote for a Vaastu consultation in Thane West?',
        'Tell the practice the property type, where it is, how many plans you want to discuss and whether you prefer an on-site or remote review. Swamimai Vaastu confirms the scope, available format and fee before you book.',
      ],
    },
  },
  'numero-vastu': {
    title: 'House number numerology in Thane West',
    description:
      'Ask about house or flat number numerology in Thane West. Learn when to choose Numero Vaastu and what details to keep for the private consultation.',
    question: 'How is Numero Vaastu different from a Vaastu consultation?',
    answer:
      'Numero Vaastu brings a traditional house-number interpretation into a discussion about the layout of a space. A Vaastu consultation is the better fit when your question is mainly about room layout, orientation or how you use the space.',
    checklist: [
      'Write your layout question and your house-number question separately.',
      'Bring a sketch of the relevant rooms with a known north direction if available.',
      'Keep the full property address for private discussion if needed.',
    ],
    faq: [
      'Can I ask about my flat number without sharing my address?',
      'Yes. You can describe your question without a complete address. Ask what the practitioner needs once you agree on the scope of the session.',
    ],
    guide: 'vastu-or-house-number-numerology',
    search: 'numero vaastu numerovastu house number flat number address numerology',
    decision: {
      question: 'When should you ask about house or flat number numerology?',
      answer:
        'Choose Numero Vaastu when the house or flat number is part of what you want to discuss. Bring a floor plan when your question also involves the entrance, direction or arrangement of rooms.',
      examples: [
        {
          title: 'Building number and flat number differ',
          text: 'Describe which identifier you mean, such as the flat number on the door versus the building number used for deliveries. Ask which part the practitioner considers and how letters or prefixes are handled.',
        },
        {
          title: 'Layout is the main question',
          text: 'If you are choosing between a flat with a usable work area and another with a different entrance or room layout, start with a floor-plan review.',
          href: '/services/vastu',
        },
      ],
      faq: [
        'Can a Numero Vaastu enquiry include both the flat number and the floor plan?',
        'Yes. Describe both questions when you enquire so the practice can confirm what fits in the session. Keep your full address and any private plans for a follow-up conversation.',
      ],
    },
  },
  reiki: {
    title: 'Reiki sessions in Thane West',
    description:
      'Ask how a Reiki spiritual session is arranged in Thane West, what participation involves and how to discuss comfort and personal boundaries before booking.',
    question: 'What can I ask before a Reiki session?',
    answer:
      'Ask the practitioner how the session is arranged, whether it involves touch and how to communicate your preferences. Swamimai Vaastu offers Reiki as a spiritual practice. Consult a qualified healthcare professional for treatment or medical advice.',
    checklist: [
      'Ask about length, setting and participation before agreeing to the session.',
      'Say which boundaries or preferences you would like respected.',
      'Confirm the format and fee directly with the practice.',
    ],
    faq: [
      'How do I bring up consent or comfort?',
      'Mention your preferences when you enquire and ask the practitioner to explain any proposed touch. You can clarify or change your boundaries during the session.',
    ],
    guide: '',
    search: 'reiki session spiritual practice consent session format',
    decision: {
      question: 'What can you agree on before your first Reiki session?',
      answer:
        'Ask how the setting is arranged, how long the session lasts and what participation involves. Tell the practice about comfort and consent preferences before agreeing to a Reiki session in Thane West.',
      examples: [
        {
          title: 'Comfort and consent',
          text: 'If you prefer to avoid touch or need to sit in a particular position, bring that up when you enquire. Confirm which arrangements are available and how to ask for a pause.',
        },
        {
          title: 'What the session covers',
          text: 'Ask the practitioner to explain how they approach Reiki as a spiritual practice and what happens at the start and end of the session. Use a healthcare professional for diagnosis or treatment.',
        },
      ],
      faq: [
        'What should I share when I request a first Reiki session?',
        'Choose Reiki on the enquiry form and say whether it is your first session. You can mention practical preferences and ask about format, duration and fee without sharing private health details.',
      ],
    },
  },
  'lal-kitab': {
    title: 'Lal Kitab remedies in Thane West',
    description:
      'Discuss the meaning, materials and cost of traditional Lal Kitab remedies in Thane West. Learn what to ask before deciding whether a practice suits you.',
    question: 'What happens in a Lal Kitab remedies consultation?',
    answer:
      'A consultation offers a chance to ask about the context and practical steps of a traditional Lal Kitab remedy. Discuss what it involves, the materials and cost, and whether you would be comfortable with it.',
    checklist: [
      'Name or describe the traditional remedy you want to discuss.',
      'Ask what materials, time and spending would be involved.',
      'Check which parts are within the scope of the session.',
    ],
    faq: [
      'Can I ask for an explanation before deciding?',
      'Yes. Ask what a suggested practice means and what it involves. You decide whether to follow it after you understand any materials, costs and commitments.',
    ],
    guide: '',
    search: 'lal kitab remedies laal kitaab upay traditional remedies',
    decision: {
      question: 'How should you prepare for a Lal Kitab remedies consultation?',
      answer:
        'Bring one traditional remedy you want explained and say what you want to learn about it. Ask about its meaning, any materials or recurring costs, and whether the practice fits your circumstances.',
      examples: [
        {
          title: 'A remedy you heard about',
          text: 'Describe where you heard about it and what it involves. Ask the practitioner to explain its traditional context and to clarify any steps you found confusing.',
        },
        {
          title: 'Time, materials and budget',
          text: 'If a suggestion involves purchases or repeated activities, ask how much it could cost and what commitment it assumes. Take time to consider it after you understand what is involved.',
        },
      ],
      faq: [
        'Can I book a Lal Kitab consultation just to understand a remedy?',
        'Yes. Say in your enquiry that you want an explanation of a particular practice. The session is a chance to ask questions before deciding what you want to do.',
      ],
    },
  },
  'tarot-reading': {
    title: 'Tarot card reading in Thane West',
    description:
      'Prepare one open question for a tarot card reading in Thane West. Learn how Swamimai Vaastu uses card imagery to reflect on a decision or situation.',
    question: 'What is a good question for a tarot card reading?',
    answer:
      'Start with an open-ended question about your own situation, such as what to consider before a decision. A tarot reading uses card imagery to structure the discussion and give you room to consider different perspectives.',
    checklist: [
      'Choose a situation you can personally act on.',
      'Try a question beginning with “What should I consider about…?”',
      'Keep other people’s contact information, photos and private details out of the form.',
    ],
    faq: [
      'Can I bring a work or relationship question?',
      'Yes. Frame it around your own choices or next conversation. You only need a short description of the topic to enquire.',
    ],
    guide: 'questions-for-a-tarot-reading',
    search: 'tarot cards tarot card reader reflective reading relationship career questions',
    decision: {
      question: 'What should you tell a tarot reader before a first session?',
      answer:
        'Choose one situation you want to reflect on and tell the reader how much context you are comfortable sharing. A useful tarot question gives you room to think about your options and what you can do next.',
      examples: [
        {
          title: 'A choice about work',
          text: 'If you are weighing two roles, you might ask, “What should I consider before deciding which role fits me?” Mention the choices you are weighing and the parts you can influence.',
          href: '/blog/first-tarot-reading',
        },
        {
          title: 'A conversation you want to prepare for',
          text: 'Ask what to think about before you speak and what you want the other person to understand. Keep the enquiry focused on what you can say, share or decide.',
        },
      ],
      faq: [
        'Do I need to know tarot card meanings before my first reading?',
        'No. Bring a question or theme you are comfortable discussing. You can ask the practitioner to explain the imagery and how it relates to the conversation as you go.',
      ],
    },
  },
  switchwords: {
    title: 'Switchwords consultation in Thane West',
    description:
      'Explore how Switchwords are used as prompts in a personal reflection practice. Bring a word, phrase or question to Swamimai Vaastu in Thane West.',
    question: 'What are Switchwords used for in a consultation?',
    answer:
      'A Switchwords consultation discusses short words or phrases used as symbolic prompts for personal reflection. You can bring a phrase you already use or ask how a phrase might fit a routine such as journaling.',
    checklist: [
      'Pick one theme you want to reflect on.',
      'Bring the exact phrase if you already have one in mind.',
      'Ask how the practitioner uses the phrase and how you might revisit it later.',
    ],
    faq: [
      'Can I ask how to use a phrase in a journal?',
      'Yes. Mention journaling when you enquire. You can discuss a simple way to try a phrase and decide whether it helps you reflect.',
    ],
    guide: '',
    search: 'switch words switchwords phrases personal journaling',
    decision: {
      question: 'When might a Switchwords consultation be a good fit?',
      answer:
        'Consider it if you want to discuss a short phrase as a symbolic prompt for a personal reflection habit. Bring a word you already use or describe the situation where you want a reminder to pause and think.',
      examples: [
        {
          title: 'Bringing a phrase you already use',
          text: 'Write down the words in order and note when you use them. Ask how the practitioner understands the phrase and how you could revisit it in a journal.',
        },
        {
          title: 'Beginning with a situation',
          text: 'If you are preparing for a difficult conversation, describe what you want to reflect on. Ask how someone might use a short prompt before writing out what they want to say.',
        },
      ],
      faq: [
        'How do I choose between Switchwords and Healing Codes?',
        'Start with Switchwords if your question is about a phrase or word. Choose Healing Codes if you want to ask how a symbolic number sequence is interpreted.',
      ],
    },
  },
  'healing-codes': {
    title: 'Healing Codes consultation in Thane West',
    description:
      'Ask what symbolic number sequences mean in a Healing Codes session in Thane West. Read how the practice differs from Switchwords and clinical care.',
    question: 'What are Healing Codes in this practice?',
    answer:
      'Healing Codes is the service name for a traditional spiritual practice that gives symbolic meaning to sequences. A session can explain how a sequence is used for reflection. For diagnoses or treatment, speak to a qualified healthcare professional.',
    checklist: [
      'Bring a question about the meaning or use of a sequence.',
      'Ask which traditional approach the session follows.',
      'Keep health records and prescriptions out of the enquiry.',
    ],
    faq: [
      'How do codes differ from a Switchwords phrase?',
      'This practice uses symbolic sequences. Switchwords centres on words or short phrases. The practitioner can explain how each is used during a session.',
    ],
    guide: '',
    search: 'healing codes numbers symbolic sequence spiritual practice',
    decision: {
      question: 'What can you ask about a symbolic number sequence?',
      answer:
        'Bring the exact sequence or describe where you encountered it. Ask how it is understood in the practitioner’s spiritual tradition, how people use it for reflection and how the session is arranged.',
      examples: [
        {
          title: 'A sequence you found in a book or post',
          text: 'Keep the digits in their original order and note the explanation that came with them. Ask what the practitioner recognises and which parts depend on the source or method.',
        },
        {
          title: 'Choosing a reflection practice',
          text: 'Describe the theme you want to think about and ask what a typical session covers. A word or phrase may be a better match if a number sequence is unrelated to your question.',
          href: '/services/switchwords',
        },
      ],
      faq: [
        'Can I ask about Healing Codes without sending personal health information?',
        'Yes. The enquiry needs only your topic and a way to reply. You can ask about a symbolic sequence or the session format without providing health records.',
      ],
    },
  },
  'face-reading': {
    title: 'Traditional face reading in Thane West',
    description:
      'Learn what to ask about format, consent and image privacy before requesting a traditional face reading at Swamimai Vaastu in Thane West.',
    question: 'What happens in a traditional face reading?',
    answer:
      'A traditional face reading discusses subjective interpretations of facial features. Ask the practitioner how they work and whether a live session or other format is available. You can enquire about your own reading without sending a photo.',
    checklist: [
      'Ask what the session format involves and what you are comfortable sharing.',
      'Discuss the handling of any photo before sending one privately.',
      'Leave out images and personal details belonging to someone else.',
    ],
    faq: [
      'Do I need to send a selfie before I can enquire?',
      'No. Choose Face reading in the form and ask how sessions are arranged. Discuss any later photo request directly with the practitioner.',
    ],
    guide: '',
    search: 'traditional face reading photograph privacy facial features',
    decision: {
      question: 'How can you enquire about a traditional face reading privately?',
      answer:
        'Request a session about yourself and ask which formats are available. A traditional face reading involves subjective interpretations. Confirm what the practitioner needs and how any image would be handled before sharing it.',
      examples: [
        {
          title: 'Discussing the format first',
          text: 'Ask whether the session can take place without sending an image beforehand and what the conversation would cover. Mention any boundaries you want the practitioner to respect.',
        },
        {
          title: 'If a photo is discussed',
          text: 'Ask why the picture would be needed, how it would be shared and how long it would be kept. Only discuss a photo you have chosen to share of yourself.',
        },
      ],
      faq: [
        'Which details can I leave out of a face reading enquiry?',
        'Leave out photographs, identity documents and details about other people. Specify that you want to ask about face reading and provide the contact details where you want the practice to reply.',
      ],
    },
  },
  crystals: {
    title: 'Crystals in Thane West',
    description:
      'Looking for crystals in Thane West? Ask Swamimai Vaastu for current photographs, dimensions, material details and prices for the actual pieces available.',
    question: 'How do I enquire about buying a crystal in Thane West?',
    answer:
      'Tell Swamimai Vaastu where you plan to keep the crystal, the size you want and whether you prefer a polished or rough finish. Ask which pieces are currently available in Thane West and request a photograph and price for the exact piece.',
    checklist: [
      'Measure the intended shelf, desk or display space.',
      'Ask for a daylight photo with a ruler or scale beside the piece.',
      'Confirm the material, finish, price and collection arrangements.',
    ],
    faq: [
      'Can I ask about a rough quartz piece or a polished stone?',
      'Yes. Include the material and preferred finish in your enquiry. The practice can check current availability and confirm the details of any specific piece.',
    ],
    guide: 'asking-about-a-crystal',
    search: 'buy crystals crystal shop quartz rough polished stone mineral',
  },
  rudraksha: {
    title: 'Rudraksha beads in Thane West',
    description:
      'Enquire about Rudraksha beads or strung pieces in Thane West. Ask for photographs of the exact bead, its mukhi markings, dimensions and price.',
    question: 'What should I check before buying a Rudraksha bead?',
    answer:
      'Ask for clear photographs of the exact bead from more than one angle, its dimensions and how its mukhi or grooves are described. Confirm whether the piece is loose or strung, which supporting information is available and the total price.',
    checklist: [
      'Say whether you want a loose bead, a strung piece or a gift.',
      'Ask for close-up images of the grooves and, if strung, the fitting and thread.',
      'Ask how the piece is described and what care and collection options apply.',
    ],
    faq: [
      'Can I request a specific mukhi count or a strung piece?',
      'Yes. Share the bead description or format you are looking for, then confirm the actual photographed piece and its availability with the practice.',
    ],
    guide: 'choosing-rudraksha-beads',
    search: 'buy rudraksha beads mukhi mala real bead groove strung',
  },
};
