import type { Photo } from './profile';
type Section = [string, string];
export type Article = {
  slug: string;
  name: string;
  seoTitle?: string;
  description: string;
  photo: Photo;
  category: string;
  sections: Section[];
  related: string;
  compare?: string;
};
export const articles: Article[] = [
  {
    slug: 'choosing-a-numerology-reading',
    name: 'Which numerology reading fits your question?',
    seoTitle: 'How to choose a numerology reading',
    description:
      'Compare a full reading with a name, mobile or Vedic numerology consultation before you enquire.',
    photo: 'numbers',
    category: 'Numerology',
    related: 'numerology',
    sections: [
      [
        'Start with one sentence',
        'Write down what you hope to discuss. “I want to compare two spellings of the same name” is a smaller question than “I would like an introduction to my numerology profile.” Your first sentence is often enough to decide which service to enquire about. You can refine it once you hear what the practitioner covers.',
      ],
      [
        'Choose the scope',
        'A full reading brings several parts of a profile together. Name numerology gives the conversation a particular spelling or a shortlist to work with. Mobile numerology focuses on a sequence of phone digits. Vedic numerology describes a traditional approach, so it is worth asking which parts of that approach your session would cover.',
      ],
      [
        'Bring a manageable shortlist',
        'For a name comparison, write each option exactly as you would use it in daily life. Note how you would say it aloud. For a mobile reading, keep your candidate numbers to hand for the private discussion. A list of twenty options leaves less room to understand the reasoning behind each one.',
      ],
      [
        'Leave with the reasoning',
        'One useful closing question is “Which part of the interpretation led you there?” Take a note of the explanation in your own words. Later, you can weigh it alongside pronunciation, personal preference and practical matters, such as the cost or inconvenience of making a change.',
      ],
    ],
  },
  {
    slug: 'prepare-for-a-vastu-consultation',
    name: 'A simple floor plan for your first Vaastu conversation',
    seoTitle: 'Preparing a floor plan for Vaastu',
    description:
      'Make a readable sketch of your room and identify the layout questions that matter in everyday use.',
    photo: 'space',
    category: 'Vaastu',
    related: 'vastu',
    sections: [
      [
        'Draw the room as you use it',
        'Start with the footprint of one room. Mark the entrance, windows and the furniture that takes up the most space. A legible sketch can give a first conversation more context than a folder of close-up photos. Label anything that is fixed in place, such as a kitchen counter or a built-in cupboard.',
      ],
      [
        'Mark what you know',
        'If you know the north direction, show it with an arrow and note how you checked it. Leave uncertain directions open for discussion. On a copied plan, remove the street address, flat number and any notes that identify the occupants before sharing it.',
      ],
      [
        'Describe a real moment',
        'Think of when the room works well and when it feels awkward. Perhaps a desk faces glare in the afternoon or a door blocks a walking route. Write one observation about that moment. This gives the practitioner something specific to discuss alongside traditional ideas about layout.',
      ],
      [
        'Separate movable and fixed choices',
        'If you rent, mark what you can rearrange without building work. If you own the home, consider which changes fit the time and budget you actually have. Structural or building-safety decisions belong with an appropriately qualified professional. Ask which drawings the practitioner needs before sending files privately.',
      ],
    ],
  },
  {
    slug: 'questions-for-a-tarot-reading',
    name: 'How to bring an open question to a tarot reading',
    seoTitle: 'Open questions for a tarot reading',
    description:
      'Turn a broad concern into a clear, personal question that leaves room for thought and choice.',
    photo: 'cards',
    category: 'Tarot',
    related: 'tarot-reading',
    sections: [
      [
        'Choose a subject you can act on',
        'A reading can start with something small. You might be preparing for a conversation or choosing how to spend your time. Bringing one subject makes it easier to follow the discussion from the first card to the last. Take a moment to name what you already know about the situation.',
      ],
      [
        'Change the shape of the question',
        'Try rewriting “Will this work?” as “What would help me understand my choices here?” The second question gives you more to talk about. You can discuss what a symbol brings to mind, where it seems relevant and where your own experience points elsewhere.',
      ],
      [
        'Keep the focus personal',
        'Frame questions around your choices and observations. A name, photograph or private story about someone else usually adds little to an initial enquiry. You can write “a relationship question” or “a change in routine” and save the details for the session.',
      ],
      [
        'Make a short note afterwards',
        'Write down one image that stayed with you and one question it raised. Come back to the note after a day or two. A reading is one form of reflection. You can keep a helpful observation, challenge an interpretation or set it aside.',
      ],
    ],
  },
  {
    slug: 'asking-about-a-crystal',
    name: 'What to ask before choosing a crystal',
    description:
      'A practical way to compare a crystal’s size, finish, photographs and current availability.',
    photo: 'still-life',
    category: 'Crystals',
    related: 'crystals',
    sections: [
      [
        'Decide where it will sit',
        'A piece for a narrow shelf, a desk or a small pouch will have different practical requirements. Measure the space first. Include the depth of the shelf and the clearance above it. If you are choosing a gift, ask how the recipient would like to display or carry it.',
      ],
      [
        'Ask to see the actual piece',
        'Photographs of a category show a general appearance. For a specific purchase, ask for recent pictures of the exact piece from two angles, with a ruler or familiar object for scale. Colour can look different under a bright lamp and beside a window. A daylight photograph helps you judge the shade.',
      ],
      [
        'Read the description closely',
        'Ask which surfaces are naturally textured, polished or cut. If material identity or treatment is important to your decision, ask for the basis of the description and any available documentation. A category photograph does not establish the origin or treatment of another piece.',
      ],
      [
        'Confirm the arrangement',
        'Before paying, confirm which piece has been set aside, its total price and how collection or delivery would work. Ask about care for that material and the applicable return conditions. An enquiry lets you collect these details before deciding.',
      ],
    ],
  },
  {
    slug: 'choosing-rudraksha-beads',
    name: 'How to check a Rudraksha bead’s mukhi',
    description:
      'Learn what mukhi means on a Rudraksha bead, how to follow its grooves in photos and what to ask about a specific piece before buying.',
    photo: 'beads',
    category: 'Rudraksha',
    related: 'rudraksha',
    sections: [
      [
        'Begin with its use',
        'A single bead for a personal practice asks different practical questions from a strung piece you intend to wear. Think about how often you will handle it and how much weight you find comfortable. Start your enquiry with that use, even if you do not know a particular variety.',
      ],
      [
        'Look at the details',
        'Ask for the bead’s diameter and a clear photograph from more than one side. Natural grooves can be difficult to see in a single image. If the description refers to a particular number of faces, ask the seller to identify the relevant markings on the specific bead.',
      ],
      [
        'What does mukhi mean on a Rudraksha bead?',
        'Mukhi refers to the number of faces described on the bead. The grooves that run between the ends separate those faces. A five-mukhi bead is described as having five faces. Ask for photographs of both ends and enough side views to follow each groove, especially when a line disappears into the texture.',
      ],
      [
        'What can a photograph tell you about a bead?',
        'Clear photographs can help you inspect the markings and check that the bead matches its description. Ask how the mukhi count was checked and what any available documentation refers to. For example, if a report describes a batch, ask how the seller connects it to the individual bead you would receive.',
      ],
      [
        'Check the string and finish',
        'For a strung piece, confirm the length, closure and material of the thread or fittings. Ask whether it can be adjusted and what care the piece needs. For a single bead, check whether it is already drilled and what its listed price includes.',
      ],
      [
        'Keep the purchase identifiable',
        'Save the description and photo you agreed on with the final price. Ask how availability is confirmed and what happens if the piece is damaged in transit. These are ordinary questions about an object you plan to keep. Its personal or traditional significance is a separate conversation.',
      ],
    ],
  },
  {
    slug: 'vastu-or-house-number-numerology',
    name: 'Vaastu or house number numerology for a Thane flat?',
    seoTitle: 'Vaastu vs house number numerology',
    description:
      'Decide whether to bring a floor plan, a house-number question or both when you enquire about Vaastu or Numero Vaastu in Thane.',
    photo: 'space',
    category: 'Vaastu',
    related: 'vastu',
    compare: 'numero-vastu',
    sections: [
      [
        'Start with the type of question',
        'If you want to talk about where rooms sit, how the entrance is oriented or how furniture affects daily use, start with Vaastu. If your question also concerns the traditional interpretation of your flat or house number, ask about Numero Vaastu. You can choose the scope before deciding whether to arrange a session.',
      ],
      [
        'Before committing to a flat',
        'If you are looking at several flats, label each plan with a neutral letter and note which direction is confirmed. Check that you are comparing plans on the same basis. A brochure and the layout you see at possession may differ. Ask your builder or architect about measurements, specifications and building approvals.',
      ],
      [
        'For a rented or occupied home',
        'Start with a room you use often and note what your lease or furniture layout lets you change. Put practical issues such as light, safety, storage and walking routes on the sketch alongside your traditional questions. Keep exact addresses and documents out of the online enquiry.',
      ],
    ],
  },
  {
    slug: 'name-or-mobile-number-numerology',
    name: 'Name numerology or mobile number numerology?',
    seoTitle: 'Name vs mobile number numerology',
    description:
      'Compare a reading about spellings with a reading about phone digits, and prepare a shortlist without sharing private data in your first enquiry.',
    photo: 'numbers',
    category: 'Numerology',
    related: 'name-numerology',
    compare: 'mobile-numerology',
    sections: [
      [
        'Use the question to choose the reading',
        'Name numerology focuses on spelling. It suits a comparison between versions of a personal name or the names on a small business shortlist. Mobile numerology focuses on phone digits. It suits a question about a current number or several candidates you are considering.',
      ],
      [
        'Ask what the method compares',
        'Ask how the practitioner arrives at an interpretation and whether they discuss a total, the patterns in a sequence or both. Methods can vary. If the answer depends on an exact spelling or on how a mobile number is written, ask how the practitioner handles those details before the session.',
      ],
      [
        'Think through a change before you make it',
        'Business names may already be in use. A new number may affect logins and contacts. List the practical steps first, confirm availability independently, and use the consultation to discuss the interpretation. Enter only your reply contact into the enquiry form. Keep candidate numbers and any identity details for private discussion.',
      ],
    ],
  },
  {
    slug: 'vastu-for-rented-flats',
    name: 'Vaastu for a rented flat in Thane',
    description:
      'Prepare for a Vaastu consultation in a rented flat. Learn what to mark on your plan and how to discuss changes without renovation.',
    photo: 'space',
    category: 'Vaastu',
    related: 'vastu',
    compare: 'numero-vastu',
    sections: [
      [
        'Can you discuss Vaastu without demolition?',
        'Yes. Tell the practitioner you rent and want to focus on changes you can reverse. A Vaastu discussion can cover the way you use a room and the placement of movable furniture. For example, bring the position of a freestanding desk and mark a built-in wardrobe as fixed.',
      ],
      [
        'What should go on the plan?',
        'Draw the flat entrance, relevant rooms and the windows or doors that affect the layout. Mark north if you know it and write how you checked it. If a brochure shows several flats, circle yours on a copy and remove the flat number and address before sharing it.',
      ],
      [
        'How do you describe a constraint?',
        'Name the specific thing you cannot change and what it means in practice. “The bed can move, but the socket and wardrobe are fixed” gives the practitioner a clearer starting point than “the bedroom feels wrong.” Identify space you need for a door to swing or for someone to pass.',
      ],
      [
        'What can you ask the practitioner to compare?',
        'Bring two arrangements that could work in the same room. For a living room desk, you might compare facing a window with sitting perpendicular to it. Ask how the practitioner interprets each arrangement and then check which one gives you usable light, adequate space and access to power.',
      ],
      [
        'When should you involve the landlord?',
        'Check the lease and contact the landlord before any permanent alteration. For example, a suggestion to shift a light fitting may require permission and a qualified electrician. You can ask for a discussion limited to room use and reversible changes when you send your Vaastu enquiry.',
      ],
    ],
  },
  {
    slug: 'moolank-and-bhagyank',
    name: 'Moolank vs Bhagyank in Vedic numerology',
    description:
      'Learn how to calculate Moolank and Bhagyank from your date of birth, follow a worked example and prepare for a Vedic numerology reading.',
    photo: 'numbers',
    category: 'Numerology',
    related: 'vedic-numerology',
    compare: 'numerology',
    sections: [
      [
        'What is the difference between Moolank and Bhagyank?',
        'In one common Vedic numerology method, Moolank is calculated from the day of birth and Bhagyank from the full date of birth. Both sums are reduced to a single digit in the examples below. Someone born on 24 March and someone born on 24 August share the same Moolank in this method.',
      ],
      [
        'How do you calculate Moolank?',
        'Add the digits of the day of the month. In the sample date 24 March 1996, the day is 24, so 2 + 4 = 6. The Moolank is 6. A day that already has one digit, such as 7 March, gives a Moolank of 7 directly.',
      ],
      [
        'How do you calculate Bhagyank?',
        'Add every digit in the day, month and year, then add the digits of that sum until one digit remains. For 24 March 1996, written 24/03/1996, the sum is 2 + 4 + 0 + 3 + 1 + 9 + 9 + 6 = 34. Adding 3 + 4 gives a Bhagyank of 7 in this method.',
      ],
      [
        'Why might another calculation look different?',
        'Some numerology systems retain values such as 33 or use different names for the numbers. Ask which convention your practitioner uses and whether they discuss an intermediate total. If an example uses a date such as 06/07, write the month in words to make the date unambiguous.',
      ],
      [
        'What can you ask in a Vedic numerology reading?',
        'Think of a question about the method, such as “How do you discuss the two numbers together?” Ask for an explanation of the interpretation as well as the calculation. You can describe the question in your enquiry and keep your full date of birth for a private conversation.',
      ],
    ],
  },
  {
    slug: 'first-tarot-reading',
    name: 'What to expect at a first tarot reading',
    description:
      'Find out what to ask before a first tarot card reading, how a card spread can guide the conversation, and how to set the scope of your session.',
    photo: 'cards',
    category: 'Tarot',
    related: 'tarot-reading',
    sections: [
      [
        'What happens during a tarot card reading?',
        'A tarot reading uses the images on a set of cards to discuss a question or situation. The practitioner may explain how a particular image relates to the question and invite your response. For example, a card can prompt you to talk through what has made a decision difficult.',
      ],
      [
        'What is a tarot spread?',
        'A spread is an arrangement in which card positions represent different parts of the discussion. Three positions could prompt a conversation about the situation, what is complicating it and what you want to consider next. Ask how the practitioner chooses a spread and whether they explain each position before starting.',
      ],
      [
        'How much personal detail should you share?',
        'Start with the context you are comfortable discussing. “I’m weighing a change to my routine” can be enough to begin. You can agree on a topic with the practitioner and say when you want to skip a line of discussion. Names and private details about other people can stay out of the enquiry.',
      ],
      [
        'What if an interpretation feels unclear?',
        'Ask what the practitioner sees in the specific card and how they connect it to your question. If a card is described as suggesting a change, ask which part of the situation the interpretation refers to. You can use the reading as a prompt for reflection and make decisions using your own judgement.',
      ],
      [
        'What should you confirm before requesting a session?',
        'Ask about the format, duration and fee. If you want to discuss one question in depth, say so in the enquiry and ask whether the session format fits. For a reading in Thane West, confirm the meeting time and location with Swamimai Vaastu before travelling.',
      ],
    ],
  },
];
