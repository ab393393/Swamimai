import React from 'react';
import { photos, profile, type Photo } from './profile';
import { offerings, servicePath, findOffering, type Offering } from './offerings';
import { JournalAid } from './journal-aids';
import { articles, type Article } from './journal';
import { generalFaq, policies } from './information';
import { Home } from './home';
import {
  LifePathGuidePage,
  NumerologyGuidePage,
  TarotGuidePage,
  ZodiacSignsPage,
} from './editorial-guides';
import { serviceGuides } from './service-guides';
import { Booking } from './booking';
import { CompassPreview, VaastuCompassSection } from './vastu-compass-section';
import {
  Arrow,
  Button,
  WhatsAppLink,
  Crumbs,
  EndNote,
  Faq,
  Footer,
  Header,
  Icon,
  IllustrationCaption,
  OfferingList,
  PageTop,
  Picture,
  requestPath,
} from './components';
export type Page = {
  path: string;
  title: string;
  desc: string;
  photo?: Photo;
  label: string;
  body: React.ReactNode;
  parents?: [string, string][];
  schema?: Record<string, unknown>;
  collection?: boolean;
  faq?: [string, string][];
  noindex?: boolean;
};
const bizId = profile.origin + '/#practice';
export const org = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': bizId,
  name: profile.name,
  url: profile.origin,
  logo: profile.origin + '/images/Logo.webp',
  image: profile.origin + '/images/social.jpg',
  description: 'Numerology, Vaastu and traditional consultations, crystals and Rudraksha in Thane West.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thane West',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: profile.openingTime,
    closes: profile.closingTime,
  },
  hasMap: profile.map,
  sameAs: [profile.map],
  ...(profile.phone ? { telephone: profile.phone } : {}),
  ...(profile.email ? { email: profile.email } : {}),
};
const finderGroups = [
  ['Numerology', 'numerology'],
  ['Vaastu', 'vastu'],
  ['Readings & practices', 'practices'],
];
function Services() {
  return (
    <>
      <PageTop
        title="Consultations in Thane West"
        intro="Compare full, name, mobile and Vedic numerology, Vaastu Shastra for your space, and personal readings including tarot and Reiki. Choose the page that answers your question."
      />
      <div className="wrap finder practice-directory" data-finder="">
        <nav className="topic-nav" aria-label="Browse consultations">
          {finderGroups.map(([g, k]) => (
            <a key={k} href={'#' + k}>
              {g}
            </a>
          ))}
        </nav>
        <div className="question-routes"><h2>What brings you here?</h2><a href="/services/name-numerology">I’m comparing two spellings</a><a href="/services/vastu">I’m planning a room or renting a flat</a><a href="/services/tarot-reading">I have a decision to reflect on</a></div>
        <div className="search-box directory-search" hidden data-search-box="">
          <label htmlFor="search-services">Find a consultation</label>
          <input type="search" id="search-services" autoComplete="off" />
        </div>
        <p role="status" data-result="" className="small"></p>
        {finderGroups.map(([g, k]) => (
          <section data-group="" id={k} className="directory-group" key={k}>
            <h2>{g}</h2>
            <OfferingList items={offerings.filter((o) => o.group === g)} />
          </section>
        ))}
      </div>
      <section className="wrap prose">
        <h2>How to choose a consultation in Thane West</h2>
        <p>
          Bring the decision or question you want to discuss. For a leased flat, read our{' '}
          <a href="/blog/vastu-for-rented-flats">Vaastu guide for renters</a> and note what your landlord
          lets you change. For a question about a flat number as well as its layout, explore{' '}
          <a href="/services/numero-vastu">Numero Vaastu</a>.
        </p>
        <p>
          Choose a <a href="/services/numerology">full numerology reading</a> if you want to discuss your
          name and birth date together. If you already have two spellings in mind, start with{' '}
          <a href="/services/name-numerology">name numerology</a>. For a shortlist of phone numbers, see{' '}
          <a href="/services/mobile-numerology">mobile number numerology</a>. To understand birth-number
          calculations such as Moolank and Bhagyank, see{' '}
          <a href="/services/vedic-numerology">Vedic numerology</a>.
        </p>
        <p>
          For a question about what to expect in a tarot session, see the{' '}
          <a href="/blog/first-tarot-reading">first tarot reading guide</a>.
        </p>
        <h2>What to confirm before you book</h2>
        <p>
          Tell the practice which service you are considering, what you want to discuss and when you
          would prefer to meet. Swamimai Vaastu confirms the fee, available format and date directly.
          Keep birth dates, floor plans and photographs for a private follow-up when requested.
        </p>
      </section>
      <EndNote />
    </>
  );
}
function Products() {
  return (
    <>
      <PageTop
        title="Crystals & Rudraksha in Thane West"
        intro="Ask Swamimai Vaastu about current crystal and Rudraksha availability. Compare a crystal’s size and finish, or request clear photographs of a bead’s mukhi markings before you decide."
      />
      <div className="wrap collection-grid">
        {offerings
          .filter((o) => o.group === 'Objects')
          .map((o) => (
            <a className="service-tile" href={servicePath(o)} key={o.slug}>
              <div className="tile-img">
                <Picture name={o.photo} />
              </div>
              <div className="tile-caption">
                <h2>{o.name}</h2>
                <Arrow diagonal />
              </div>
              <p>{o.summary}</p>
            </a>
          ))}
      </div>
      <p className="wrap image-note">
        The images are illustrations. Ask for current photos of available pieces.
      </p>
      <EndNote
        consultation={false}
        heading="Looking for a particular piece?"
        copy="Describe the material, size or use you have in mind."
        label="Enquire about a piece"
      />
    </>
  );
}
function offeringFaq(o: Offering): [string, string][] {
  const existing = ['face-reading', 'healing-codes'].includes(o.slug) ? o.faq.slice(0, 1) : o.faq;
  const { faq, decision } = serviceGuides[o.slug];
  if (o.slug === 'face-reading' && decision) return [faq, decision.faq];
  return decision ? [...existing, faq, decision.faq] : [...existing, faq];
}
const sessionOpenings: Record<string, string> = {
  numerology: 'Bring one question about your name and birth date together. A full reading gives you room to discuss how the two calculations relate.',
  'name-numerology': 'Comparing “Riya” with “Ria”? Bring both spellings as you would actually use them and discuss how each is interpreted.',
  'mobile-numerology': 'Comparing two candidates ending in ••27 and ••42? Keep the complete numbers for the private session.',
  'vedic-numerology': 'For a birth day of 24, adding 2 and 4 gives a Moolank of 6. Explore how the practitioner reads that alongside the full birth date.',
  'numero-vastu': 'If you are choosing a flat, bring two questions: one about the flat number and one about how the entrance and rooms fit your routine.',
  'tarot-reading': 'Bring one choice you can act on. A private reading gives you time to discuss the cards with Vandana and follow up on an image that matters to you.',
  reiki: 'Start by discussing your intention, what participation involves and whether the session format feels comfortable to you.',
  'lal-kitab': 'Bring one traditional suggestion you would like explained. Ask about its purpose, what it involves and how it fits your circumstances.',
  switchwords: 'Bring a theme such as patience before a difficult conversation. Explore a short phrase you can use as a reminder.',
  'healing-codes': 'Bring a sequence you have encountered and ask how it is used as a symbolic prompt in the practice.',
  'face-reading': 'Ask about the reading format first. You can enquire about your own session without sending a photo.',
};
function Detail({ o }: { o: Offering }) {
  const product = o.group === 'Objects';
  const guide = serviceGuides[o.slug];
  const relatedArticles = articles.filter((a) => a.slug === guide.guide || a.related === o.slug);
  const title = product ? o.name + ' in Thane West' : o.name;
  return (
    <>
      <section className="detail-hero-band">
        <div className="wrap detail-hero">
          <div>
            <p className="meta">
              <a href={product ? '/products' : '/services'}>
                {product ? 'Crystals & Rudraksha' : o.group}
              </a>
            </p>
            <h1>{title}</h1>
            <p>{sessionOpenings[o.slug] || o.summary}</p>
            {!product && (
              <a className="detail-location" href="/contact">
                <Icon kind="pin" /> Thane West, Maharashtra
              </a>
            )}
            <Button href={requestPath(o)} consultation={!product}>
              {product ? 'Ask about ' + o.name : 'Request this consultation'}
            </Button>
            {!product && (
              <p className="detail-booking-note">
                We’ll confirm the fee, format and availability with you.
              </p>
            )}
          </div>
          <figure>
            <Picture name={o.photo} priority />
            <IllustrationCaption name={o.photo} />
          </figure>
        </div>
      </section>
      {product && <aside className="wrap offering-overview" aria-label="At a glance">
        <h2>At a glance</h2>
        <dl>
          <div>
            <dt>{product ? 'What to ask about' : 'What we’ll discuss'}</dt>
            <dd>{o.prompts[0]}</dd>
          </div>
          <div>
            <dt>Before you enquire</dt>
            <dd>{guide.checklist[0]}</dd>
          </div>
          <div>
            <dt>What we confirm</dt>
            <dd>
              {product
                ? 'Availability, current photos and the price for the piece.'
                : 'Availability, format and fee for your consultation.'}
            </dd>
          </div>
        </dl>
      </aside>}
      <div className="wrap editorial">
        <nav className="editorial-index" aria-label="On this page">
          <h2>On this page</h2>
          <a href="#quick-answer">Quick answer</a>
          {o.slug === 'vastu' && <a href="#compass">Interactive 3D compass</a>}
          <a href="#fit">{product ? 'Choosing a piece' : 'Who it suits'}</a>
          <a href="#expect">{product ? 'What to ask' : 'What to expect'}</a>
          {guide.decision && <a href="#examples">Practical examples</a>}
          <a href="#prepare">Before you enquire</a>
          <a href="#questions">Questions</a>
          {product ? (
            <a className="editorial-request" href={requestPath(o)}>
              Ask about this item
            </a>
          ) : (
            <Button className="editorial-request" href={requestPath(o)} secondary consultation>
              Request this consultation
            </Button>
          )}
        </nav>
        <div>
          <section className="answer-panel" id="quick-answer">
            <h2>{guide.question}</h2>
            <p>{guide.answer}</p>
            {o.slug === 'vastu' && <Button href={requestPath(o)} consultation>Discuss your property</Button>}
          </section>
          {o.slug === 'vastu' && (
            <section aria-labelledby="scope-heading" className="detail-scopes">
              <h2 id="scope-heading">Vaastu for different spaces</h2>
              <div id="residential">
                <h3>Residential Vaastu</h3>
                <p>
                  Bring a plan showing the entrance and rooms you use most. Describe what your household
                  needs from the space and which fittings need to stay.
                </p>
              </div>
              <div id="commercial">
                <h3>Commercial and office Vaastu</h3>
                <p>
                  Mark customer entrances, work areas and circulation routes. Note the operating hours
                  and which parts of the layout can change.
                </p>
              </div>
              <div id="plans">
                <h3>Plot selection and floor plan review</h3>
                <p>
                  Bring the plans you want to compare, with north marked where known. Check dimensions,
                  approvals and structural details separately with a qualified professional.
                </p>
              </div>
              <div id="remedies">
                <h3>Remedial Vaastu without demolition</h3>
                <p>
                  Tell the practice which changes your lease or budget allows. Bring alternatives for
                  movable furniture and describe the everyday problem you want to solve.
                </p>
              </div>
              <CompassPreview id="compass" />
            </section>
          )}
          {product && <JournalAid slug={o.slug === 'crystals' ? 'asking-about-a-crystal' : 'choosing-rudraksha-beads'} />}
          <section id="fit">
            <h2>{product ? 'Choosing a piece' : 'Who it suits'}</h2>
            <p>{o.audience}</p>
          </section>
          <section id="expect">
            <h2>{product ? 'What to ask' : 'What to expect'}</h2>
            <p>{o.session}</p>
            {product && <ul>
              {o.prompts.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>}
          </section>
          {guide.decision && (
            <section id="examples">
              <h2>{guide.decision.question}</h2>
              <p>{guide.decision.answer}</p>
              <dl className="decision-examples">
                {guide.decision.examples.map(({ title, text, href }) => (
                  <div key={title}>
                    <dt>{href ? <a href={href}>{title}</a> : title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <section id="prepare">
            <h2>Before you enquire</h2>
            {product && <p>{o.prepare}</p>}
            <ul className="prep-list">
              {guide.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {relatedArticles.map((article) => (
              <p className="guide-link" key={article.slug}>
                <a href={'/blog/' + article.slug}>{article.name}</a>
              </p>
            ))}
          </section>
          <section id="questions">
            <h2>Common questions</h2>
            <Faq entries={offeringFaq(o)} />
          </section>
          <section>
            <h2>Explore related offerings</h2>
            <OfferingList items={o.related.map((s) => findOffering(s)!)} />
          </section>
        </div>
      </div>
      <EndNote
        consultation={!product}
        href={requestPath(o)}
        heading={product ? 'Ask about ' + o.name : 'Request a consultation'}
        copy={
          product
            ? 'Ask for current photographs and the details of the piece you are considering.'
            : 'Choose a preferred date and the best way for the practice to reply.'
        }
      />
    </>
  );
}
function Journal() {
  const topics = [...new Set(articles.map(a => a.category))];
  return (
    <>
      <PageTop
        title="Vaastu, numerology and tarot guides"
        intro="Practical reading for your first consultation, your space and the objects you choose to keep."
      />
      <nav className="wrap topic-nav" aria-label="Journal topics">{topics.map(t => <a key={t} href={'#topic-'+t.toLowerCase()}>{t}</a>)}</nav>
      {topics.map(t => <section key={t} id={'topic-'+t.toLowerCase()} className="wrap journal-topic"><h2>{t}</h2><div className="article-grid">
        {articles.filter(a => a.category === t).map((a) => (
          <a key={a.slug} className="service-tile" href={'/blog/' + a.slug}>
            <div className="tile-img">
              <Picture name={a.photo} />
            </div>
            <p className="meta">{a.category}</p>
            <div className="tile-caption">
              <h3>{a.name}</h3>
              <Arrow diagonal />
            </div>
            <p>{a.description}</p>
          </a>
        ))}
      </div></section>)}
    </>
  );
}
function Story({ a }: { a: Article }) {
  const related = findOffering(a.related)!;
  const compare = a.compare ? findOffering(a.compare) : undefined;
  return (
    <article className="wrap story">
      <header>
        <p className="meta">{a.category}</p>
        <h1>{a.name}</h1>
        <p>{a.description}</p>
        <p className="byline">
          Swamimai Vaastu / <time dateTime="2026-12-02">2 December 2026</time>
        </p>
      </header>
      <figure>
        <Picture
          name={a.photo}
          priority
          sizes="(min-width: 1440px) 500px, (min-width: 1041px) 39vw, 89vw"
        />
        <IllustrationCaption name={a.photo} />
      </figure>
      <div className="prose">
        <JournalAid slug={a.slug} />
        {a.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
        <div className="actions">
          <Button href={servicePath(related)}>Explore {related.name}</Button>
          {compare && (
            <Button secondary href={servicePath(compare)}>
              {compare.name}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
const galleryItems: [Photo, string, string][] = [
  ['still-life', 'Quartz and Rudraksha', 'A study of translucent facets and textured seeds.'],
  ['numbers', 'A numerology journal', 'A number square takes shape on a handwritten page.'],
  ['space', 'Reading a space', 'A compass, a model house and a floor plan.'],
  ['cards', 'Tarot imagery', 'Three illustrated cards as a starting point for conversation.'],
  ['beads', 'Rudraksha beads', 'Natural ridges and the rhythm of a strung piece.'],
];
function Gallery() {
  return (
    <>
      <PageTop
        title="Gallery"
        intro="An illustrated introduction to the materials and practices at Swamimai Vaastu. Ask for current photographs when enquiring about a particular piece."
      />
      <div className="gallery wrap" data-gallery="">
        <div className="gallery-tools" hidden>
          <button className="outline" data-prev="" type="button">
            Previous
          </button>
          <p role="status" aria-live="polite" data-count=""></p>
          <button className="outline" data-next="" type="button">
            Next
          </button>
        </div>
        <div
          className="gallery-track"
          tabIndex={0}
          role="region"
          aria-label="Illustrated gallery. Use the arrow keys to change image."
        >
          {galleryItems.map(([img, n, d], i) => (
            <figure key={img} id={'study-' + (i + 1)}>
              <Picture name={img} priority={i === 0} />
              <figcaption>
                <strong>{n}</strong>
                <span>{d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="thumbs" hidden>
          {galleryItems.map(([img, n], i) => (
            <button type="button" key={img} data-pick={i} aria-label={'View ' + n}>
              <Picture name={img} sizes="54px" decorative />
            </button>
          ))}
        </div>
      </div>
      <section className="wrap shape-study">
        <div>
          <h2>Explore a crystal shape</h2>
          <p>
            Rotate a simplified crystal model to see how its faces meet. The illustration above is always
            available.
          </p>
          <button className="outline" id="start-model" hidden>
            View the 3D study
          </button>
          <p id="model-status" className="small" role="status"></p>
        </div>
        <div id="model-view"></div>
      </section>
    </>
  );
}
function About() {
  return (
    <>
      <section className="wrap detail-hero">
        <div>
          <h1>Meet Vandana Surti</h1>
          <p>
            Vandana Surti offers <a href="/services#numerology">numerology consultations</a>, Vaastu
            and traditional readings together in Thane West. The practice also welcomes enquiries about
            crystals and Rudraksha.
          </p>
          <Button href="/services">Find a consultation</Button>
        </div>
        <figure>
          <Picture name="space" priority />
          <IllustrationCaption name="space" />
        </figure>
      </section>
      <div className="wrap prose">
        <section>
          <h2>A conversation with the practitioner</h2>
          <p>
            You can begin with one practical question. A name, a room or a choice in front of you gives
            the conversation a place to start. The service pages help you decide which kind of reading
            fits and what information to save for your session.
          </p>
        </section>
        <section>
          <h2>Before you commit</h2>
          <p>
            Ask the practitioner about their approach, relevant experience, the session format and its
            fee. For a product, ask to see the specific piece. The practice confirms availability and
            terms directly with you.
          </p>
        </section>
        <section>
          <h2>Find Swamimai Vaastu</h2>
          <p>
            Our Google Business Profile lists the practice in {profile.locality}, {profile.region}.
            Published hours are {profile.hours.toLowerCase()}. Arrange your visit in advance.
          </p>
          <Button secondary href="/contact">
            Contact the practice
          </Button>
        </section>
      </div>
    </>
  );
}
function Contact() {
  return (
    <>
      <PageTop
        title="Contact Swamimai Vaastu"
        intro="Get in touch about a reading, your space, or a crystal or Rudraksha piece."
      />
      <section className="wrap contact-grid">
        <div>
          <h2>Send a request</h2>
          <p>
            Choose a topic and one way for the practitioner to reply. A preferred date helps start the
            conversation.
          </p>
          <div className="actions"><Button href="/appointment" consultation>
            Open the enquiry form
          </Button><WhatsAppLink /></div>
        </div>
        <div>
          <h2>Visit the practice</h2>
          <p>
            <Icon kind="pin" /> Thane West, Maharashtra
          </p>
          <p>
            <Icon kind="clock" /> {profile.hours}
          </p>
          <p>Confirm the appointment and meeting details before travelling.</p>
          <a href={profile.map}>View the practice on Google Maps <Arrow diagonal /></a>
        </div>
      </section>
    </>
  );
}
function Reviews() {
  return (
    <>
      <PageTop
        title="Visitor reviews"
        intro="Read feedback on Swamimai Vaastu’s Google Business Profile. If you have visited, you can also share your own experience."
      />
      <div className="wrap review-panel">
        <h2>Swamimai Vaastu on Google</h2>
        <p>Thane West, Maharashtra</p>
        <div className="actions">
          <Button href={profile.map}>Read Google reviews</Button>
          <Button secondary href={profile.review}>
            Write a review
          </Button>
        </div>
        <p className="small">
          When posting publicly, keep the details of your reading and other people’s information private.
        </p>
      </div>
    </>
  );
}
function Policy({ id }: { id: string }) {
  const p = policies[id];
  return (
    <>
      <PageTop title={p.title} intro={p.intro} />
      <div className="wrap prose">
        {p.sections.map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </section>
        ))}
        {id === 'privacy' && (
          <section>
            <h2>Visit measurement</h2>
            <p id="privacy-state" role="status">
              Optional measurement is off by default.
            </p>
            <div className="actions" data-choice-tools="" hidden>
              <button className="outline" data-consent="yes">
                Allow optional analytics
              </button>
              <button className="outline" data-consent="no">
                Keep analytics off
              </button>
            </div>
          </section>
        )}
        <Button secondary href="/contact">
          Contact the practice
        </Button>
      </div>
    </>
  );
}
const sp: Page[] = offerings.map((o) => ({
  path: servicePath(o),
  title: serviceGuides[o.slug].title,
  desc: serviceGuides[o.slug].description,
  photo: o.photo,
  label: o.name,
  parents: [
    o.group === 'Objects' ? ['Crystals & Rudraksha', '/products'] : ['Consultations', '/services'],
  ],
  body: <Detail o={o} />,
  faq: offeringFaq(o),
  collection: o.group === 'Objects',
  schema:
    o.group === 'Objects'
      ? undefined
      : {
          '@type': 'Service',
          name: o.name,
          serviceType: o.name,
          description: serviceGuides[o.slug].description,
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: profile.origin + requestPath(o),
          },
          provider: { '@id': bizId },
        },
}));
export const pages: Page[] = [
  {
    path: '/',
    title: 'Numerology & Vaastu in Thane West',
    label: 'Home',
    photo: 'architecture',
    desc: 'Explore full, name, mobile and Vedic numerology in Thane West. Enquire about a reading or a residential or commercial Vaastu consultation.',
    body: <Home />,
  },
  {
    path: '/zodiac-signs',
    title: 'Zodiac Signs: Dates, Elements & Traits',
    label: 'Zodiac Signs',
    photo: 'still-life',
    desc: 'Explore all twelve zodiac signs across Fire, Earth, Air and Water elements, modalities, ruling planets and balanced daily rhythms.',
    body: <ZodiacSignsPage />,
  },
  {
    path: '/tarot',
    title: 'Tarot Card Meanings: Major Arcana, Suits & Spreads',
    label: 'Tarot',
    photo: 'cards',
    desc: 'Draw a reflection spread and explore all 22 Major Arcana cards, four Minor Arcana suits, upright and reversed themes and spread guidance.',
    body: <TarotGuidePage />,
  },
  {
    path: '/numerology',
    title: 'Numerology: Core Numbers, Calculator & Meanings',
    label: 'Numerology',
    photo: 'numbers',
    desc: 'Calculate your Life Path, Expression, Soul Urge, Personality and Personal Year numbers with the Pythagorean chart and number meanings 1 through 33.',
    body: <NumerologyGuidePage />,
  },
  {
    path: '/life-path-number',
    title: 'Life Path Number: Calculator & Complete Meanings',
    label: 'Life Path Number',
    photo: 'numbers',
    desc: 'Calculate your Life Path Number from your full birth date and explore detailed profiles for paths 1 through 9 alongside Master Numbers 11, 22 and 33.',
    body: <LifePathGuidePage />,
  },
  {
    path: '/vastu-compass',
    title: 'Interactive 3D Vaastu Compass & Directional Energy Guide',
    label: '3D Vaastu Compass',
    photo: 'space',
    desc: 'Explore the 8 Vaastu directions and Brahmasthan in interactive 3D to understand Pancha Bhuta elements, Pranic light currents, and balanced room placement.',
    body: (
      <>
        <PageTop
          title="3D Vaastu Directional Compass"
          intro="Set your entrance bearing manually or use a supported phone sensor. Select a sector to explore its traditional Vaastu interpretation."
        />
        <VaastuCompassSection id="compass" />
        <EndNote
          consultation
          href="/appointment?topic=vastu"
          heading="Questions about your floor plan?"
          copy="Share a rough sketch or property facing direction with Swamimai Vaastu in Thane West."
        />
      </>
    ),
  },
  {
    path: '/services',
    title: 'Consultation services in Thane West',
    label: 'Consultations',
    desc: 'Compare twelve consultations in Thane West, including full, name, mobile and Vedic numerology, Vaastu, Reiki and tarot. Choose a session and enquire.',
    body: <Services />,
  },
  {
    path: '/products',
    collection: true,
    title: 'Crystals & Rudraksha in Thane West',
    label: 'Crystals & Rudraksha',
    desc: 'Browse crystal and Rudraksha categories, see what to ask about and request current availability directly from Swamimai Vaastu.',
    body: <Products />,
  },
  ...sp,
  {
    path: '/gallery',
    title: 'Gallery of readings, spaces and objects',
    label: 'Gallery',
    desc: 'Explore illustrative studies of numerology, Vaastu, tarot, crystals and Rudraksha with an optional interactive crystal model.',
    body: <Gallery />,
  },
  {
    path: '/about',
    title: 'About the Swamimai Vaastu practice',
    label: 'About',
    desc: 'Learn how Swamimai Vaastu approaches numerology, Vaastu and traditional readings, and what to ask before arranging a visit in Thane West.',
    body: <About />,
  },
  {
    path: '/contact',
    title: 'Contact and directions in Thane West',
    label: 'Contact',
    desc: 'Find the Thane West practice, check published hours and contact Swamimai Vaastu about a consultation, crystal or Rudraksha bead.',
    body: <Contact />,
  },
  {
    path: '/reviews',
    title: 'Visitor reviews and Google profile',
    label: 'Reviews',
    desc: 'Read feedback on the Swamimai Vaastu Google Business Profile or leave an honest review of your own visit.',
    body: <Reviews />,
  },
  {
    path: '/faq',
    title: 'Consultation and enquiry FAQs',
    label: 'Common questions',
    desc: 'Find answers about choosing a consultation, requesting an appointment and asking about crystals or Rudraksha.',
    faq: generalFaq,
    body: (
      <>
        <PageTop
          title="Common questions"
          intro="Answers about consultations, preferred dates and product enquiries."
        />
        <div className="wrap prose">
          <Faq entries={generalFaq} />
        </div>
        <EndNote />
      </>
    ),
  },
  {
    path: '/appointment',
    title: 'Request a consultation or product enquiry',
    label: 'Request a session',
    noindex: true,
    desc: 'Send a private enquiry about a consultation or piece, share your preferred time and choose how Swamimai Vaastu can reply.',
    body: <Booking />,
  },
  {
    path: '/blog',
    title: 'Journal and consultation guides',
    label: 'Journal',
    desc: 'Read practical guides to Vaastu for flats, Vedic numerology calculations, first tarot readings, crystals and Rudraksha beads.',
    body: <Journal />,
  },
  ...articles.map((a) => ({
    path: '/blog/' + a.slug,
    title: a.seoTitle ?? a.name,
    label: a.name,
    desc: a.description,
    photo: a.photo,
    parents: [['Journal', '/blog']] as [string, string][],
    body: <Story a={a} />,
    schema: {
      '@type': 'BlogPosting',
      headline: a.name,
      description: a.description,
      datePublished: '2026-12-02',
      author: { '@id': bizId },
      image: socialImage(a.photo).url,
    },
  })),
  ...Object.entries(policies).map(([id, p]) => ({
    path: '/' + id,
    title: p.title,
    label: p.title,
    desc: p.intro,
    body: <Policy id={id} />,
  })),
  {
    path: '/thank-you',
    title: 'Your enquiry receipt',
    label: 'Enquiry receipt',
    desc: 'View the confirmation for an accepted Swamimai Vaastu enquiry.',
    noindex: true,
    body: (
      <div className="wrap receipt">
        <h1>Enquiry receipt</h1>
        <p id="receipt-copy">Your receipt appears here after a successful submission.</p>
        <p id="receipt-ref"></p>
        <Button href="/services">Explore consultations</Button>
      </div>
    ),
  },
  {
    path: '/404',
    title: 'Page not found',
    label: 'Page not found',
    desc: 'Find your way back to consultations, the collection and Swamimai Vaastu’s journal.',
    noindex: true,
    body: (
      <div className="wrap receipt">
        <h1>Page not found</h1>
        <p>This address does not lead to a page in the practice’s directory.</p>
        <Button href="/">Return home</Button>
      </div>
    ),
  },
];
function breadcrumbItems(p: Page): [string, string][] {
  return [['Home', '/'], ...(p.parents || []), [p.label, p.path]];
}

export function content(p: Page, override?: React.ReactNode) {
  return (
    <>
      <Header path={p.path} />
      <main id="main" tabIndex={-1}>
        {p.path !== '/' && <Crumbs items={breadcrumbItems(p)} />} {override ?? p.body}
      </main>
      <Footer />
    </>
  );
}
export function graph(p: Page) {
  const url = profile.origin + p.path;
  const list: Record<string, unknown>[] = [
    org,
    {
      '@type': 'WebSite',
      '@id': profile.origin + '/#website',
      url: profile.origin,
      name: profile.name,
      publisher: { '@id': bizId },
    },
    {
      '@type': p.collection ? 'CollectionPage' : 'WebPage',
      '@id': url + '#page',
      url,
      name: p.title,
      description: p.desc,
      inLanguage: 'en-IN',
      isPartOf: { '@id': profile.origin + '/#website' },
      ...(p.path === '/' ? {} : { breadcrumb: { '@id': url + '#breadcrumb' } }),
      ...(p.schema ? { mainEntity: { '@id': url + '#content' } } : {}),
    },
  ];
  if (p.path !== '/')
    list.push({
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: breadcrumbItems(p).map(([n, h], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: n,
        item: profile.origin + h,
      })),
    });
  if (p.schema)
    list.push({ ...p.schema, '@id': url + '#content', url, mainEntityOfPage: { '@id': url + '#page' } });
  if (p.faq)
    list.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  return { '@context': 'https://schema.org', '@graph': list };
}

export function socialImage(photo?: Photo) {
  if (photo === 'architecture')
    return {
      url: profile.origin + '/images/architecture-social.webp',
      type: 'image/webp',
      width: 1200,
      height: 630,
      alt: photos.architecture,
    };

  if (photo && photo !== 'still-life') {
    const [width, height] = photo === 'practice' ? [850, 567] : [760, 506];
    return {
      url: profile.origin + '/images/' + photo + '-' + width + '.webp',
      type: 'image/webp',
      width,
      height,
      alt: photos[photo],
    };
  }
  return {
    url: profile.origin + '/images/social.jpg',
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: photos['still-life'],
  };
}
