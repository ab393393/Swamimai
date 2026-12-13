import React from 'react';
import {
  Arrow,
  Button,
  Picture,
  Faq,
  Icon,
  IllustrationCaption,
  WhatsAppLink,
  EnquirySubmit,
} from './components';
import { generalFaq } from './information';
import { articles } from './journal';
import { phonePattern, phoneValidationMessage, propertyTypes } from './enquiry';
import { profile } from './profile';
import { offerings, servicePath } from './offerings';
import { VaastuCompassSection } from './vastu-compass-section';

export function HomeHero() {
  return (
    <section className="studio-hero" aria-labelledby="consultation-title">
      <div className="studio-hero-intro">
        <h1 id="consultation-title">
          <span>Vaastu for the spaces</span>{' '}
          <em>you live and work in.</em>
        </h1>
        <p className="studio-hero-description">
          Explore <a href="/services">consultations and readings</a> for your home, workspace or personal questions.
          You can also try our <a href="/numerology#numerology-calculator">numerology calculator</a>.
        </p>
        <div className="studio-hero-actions">
          <a className="studio-hero-book" href="/appointment">Request a consultation <Arrow /></a>
          <WhatsAppLink />
        </div>
        <p className="studio-hero-details">Thane West &amp; remote · Non-structural remedies · Daily, 11 AM–10 PM IST</p>
      </div>
      <div className="studio-hero-gallery" aria-hidden="true">
        <div><Picture name="numbers" decorative sizes="28vw" /></div>
        <div><Picture name="practice" decorative priority sizes="(max-width: 640px) 62vw, 43vw" /></div>
        <div><Picture name="cards" decorative sizes="28vw" /></div>
      </div>
    </section>
  );
}

const featuredConsultations = [
  ['numerology', 'Numerology'],
  ['vastu', 'Vaastu'],
  ['tarot-reading', 'Tarot reading'],
  ['reiki', 'Reiki'],
] as const;

function ConsultationChoices() {
  return (
    <section
      className="section consultation-choices"
      id="choose-a-consultation"
      aria-labelledby="consultations-title"
    >
      <div className="wrap consultation-index">
        <div className="consultation-index-heading consultation-gallery-heading">
          <h2 id="consultations-title">Choose a consultation</h2>
          <div className="consultation-gallery-actions">
            <Button secondary href="/services">
              All services
            </Button>
            <div className="consultation-gallery-controls" hidden>
              <button
                type="button"
                aria-label="Previous consultation"
                aria-controls="consultation-cards"
              >
                <Arrow />
              </button>
              <button type="button" aria-label="Next consultation" aria-controls="consultation-cards">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
        <div className="consultation-gallery" id="consultation-cards" data-lenis-prevent-horizontal="">
          <ul className="consultation-grid" role="list">
            {featuredConsultations.map(([slug, title]) => {
              const offering = offerings.find((item) => item.slug === slug)!;
              return (
                <li className="consultation-choice" key={slug}>
                  <div className="consultation-media">
                    <Picture
                      name={offering.photo}
                      className="consultation-image"
                      sizes="(max-width: 540px) 84vw, (max-width: 1040px) 420px, (min-width: 1440px) 480px, 38vw"
                    />
                  </div>
                  <div className="consultation-card-copy">
                    <h3>
                      <a className="consultation-link" href={servicePath(offering)}>
                        {title}
                      </a>
                    </h3>
                    <Arrow />
                    <p>{offering.summary}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="consultation-photo-note">Service images are illustrations.</p>
      </div>
    </section>
  );
}

function PracticeIntroduction() {
  return (
    <section className="practice-principles section" aria-labelledby="practice-title">
      <div className="wrap practice-introduction">
        <figure>
          <Picture
            name="architecture"
            sizes="(max-width: 760px) 90vw, (min-width: 1450px) 590px, 45vw"
          />
          <IllustrationCaption name="architecture" />
        </figure>
        <div>
          <h2 id="practice-title">Advice grounded in how you live and work</h2>
          <p>
            Swamimai Vaastu brings Vaastu, numerology and traditional readings together in Thane West.
            Start with one practical question about a space, a name or a decision.
          </p>
          <ul>
            <li>We consider daily routines and the constraints of rented and occupied properties.</li>
            <li>We explain the reasoning behind suggestions so you can decide what fits.</li>
            <li>You can confirm scope, format and fee before you agree to a session.</li>
          </ul>
          <Button secondary href="/about">
            About the practice
          </Button>
        </div>
      </div>
    </section>
  );
}

const vastuScopes = [
  [
    'Residential Vaastu',
    'Homes and flats',
    'Review the entrance, room layout and how your household uses the space.',
    'home',
    'residential',
  ],
  [
    'Commercial & office Vaastu',
    'Shops and workplaces',
    'Discuss circulation, work zones and layout choices around your day-to-day operations.',
    'office',
    'commercial',
  ],
  [
    'Plot selection & floor plan review',
    'Before buying or building',
    'Compare plans and discuss what the orientation and layout mean for your intended use.',
    'plan',
    'plans',
  ],
  [
    'Remedial Vaastu without demolition',
    'Occupied or rented spaces',
    'Consider furniture placement and other reversible changes within the limits of your property.',
    'adjust',
    'remedies',
  ],
] as const;

const numerologyReadings = [
  [
    '/services/numerology',
    'Full numerology reading',
    'Discuss your name and date of birth together and ask how the practitioner interprets them.',
  ],
  [
    '/services/name-numerology',
    'Name numerology',
    'Compare exact spellings of a personal or business name before deciding which one to use.',
  ],
  [
    '/services/mobile-numerology',
    'Mobile number numerology',
    'Ask about the digits in your current number or compare a shortlist from your provider.',
  ],
  [
    '/services/vedic-numerology',
    'Vedic numerology',
    'Ask how Moolank and Bhagyank are calculated and what each number means in the practitioner’s method.',
  ],
] as const;

function PropertyEnquiry() {
  return (
    <section className="property-enquiry" id="enquire">
      <div className="wrap property-layout">
        <div>
          <h2>Tell us about your property</h2>
          <p>
            Share the type of space and where it is. We’ll follow up to discuss the scope, format and
            fee.
          </p>
          <WhatsAppLink />
          <p className="floor-plan-note">
            Have a floor plan? Keep a copy ready. We’ll let you know how to share it privately after we
            reply.
          </p>
        </div>
        <form
          id="property-enquiry"
          className="enquiry-form property-form"
          action="/api/enquiries"
          method="post"
        >
          <h3>Request a Vaastu consultation</h3>
          <div className="property-fields">
            <div>
              <label htmlFor="property-name">Your name</label>
              <input id="property-name" name="name" autoComplete="name" maxLength={80} required />
            </div>
            <div>
              <label htmlFor="property-contact">Phone or WhatsApp number</label>
              <input
                id="property-contact"
                name="contact"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={22}
                pattern={phonePattern}
                title={phoneValidationMessage}
                aria-describedby="property-contact-help"
                required
              />
              <p className="field-help" id="property-contact-help">
                For numbers outside India, include the country code.
              </p>
            </div>
            <div>
              <label htmlFor="property-type">Property type</label>
              <select id="property-type" name="propertyType" defaultValue="" required>
                <option value="" disabled>
                  Select a property type
                </option>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="property-locality">City or locality</label>
              <input
                id="property-locality"
                name="locality"
                autoComplete="address-level2"
                maxLength={100}
                required
              />
            </div>
          </div>
          <input type="hidden" name="source" value="property" />
          <input type="hidden" name="topic" value="vastu" />
          <input type="hidden" name="method" value="phone" />
          <input type="hidden" name="requestId" defaultValue="" />
          <div hidden aria-hidden="true">
            <label htmlFor="property-website">Website</label>
            <input id="property-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div id="turnstile" data-turnstile="" />
          <p className="small">
            We use these details to reply. <a href="/privacy">Read our privacy policy</a>.
          </p>
          <EnquirySubmit />
          <p id="property-enquiry-status" className="form-status" role="status" tabIndex={-1} />
        </form>
      </div>
    </section>
  );
}

const propertyReviewSteps = [
  {
    title: 'Floor plan and direction analysis',
    description: 'Mark the entrance, main rooms and north direction if you know it.',
    photo: 'space',
  },
  {
    title: 'On-site or remote review',
    description:
      'Discuss the property, daily use and constraints. The practice confirms which consultation format is available.',
    photo: 'practice',
  },
  {
    title: 'Practical, non-destructive options',
    description:
      'Consider changes to the use and arrangement of the space that you can make within your budget and permissions.',
    photo: 'architecture',
  },
] as const;

function PropertyReview() {
  return (
    <section className="section practice-process" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="process-intro">
          <h2 id="approach-title">How we review your space</h2>
          <p>We start with a plan and the way you use the property.</p>
          <p>
            For any consultation, select a service and share a question and your preferred way to be
            contacted. The practice will reply to confirm availability, format and fee.
          </p>
        </div>
        <div className="process-steps">
          <svg
            className="process-rail"
            viewBox="0 0 72 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M36 0V100" vectorEffect="non-scaling-stroke" />
            <path
              className="process-rail-progress"
              d="M36 0V100"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="process-timeline" role="list">
            {propertyReviewSteps.map(({ title, description, photo }, index) => (
              <li key={title}>
                <div className="process-step-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="process-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <figure>
                  <Picture
                    name={photo}
                    sizes="(max-width: 760px) min(75vw, 380px), (min-width: 1440px) 430px, 35vw"
                  />
                  <IllustrationCaption name={photo} />
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ConsultationGuides() {
  return (
    <section className="section wrap journal-home" id="guides" aria-labelledby="guides-title">
      <div className="consultation-index-heading">
        <h2 id="guides-title">Consultation guides</h2>
        <Button secondary href="/blog">
          All guides
        </Button>
      </div>
      <div className="journal-grid">
        {articles.slice(0, 3).map(({ slug, category, name, photo }) => (
          <article className="journal-card" key={slug}>
            <div className="journal-card-media">
              <Picture name={photo} sizes="(max-width: 680px) 90vw, (min-width: 1440px) 410px, 30vw" />
            </div>
            <div className="journal-card-caption">
              <p>{category}</p>
              <h3>
                <a href={'/blog/' + slug}>{name}</a>
              </h3>
              <Arrow diagonal />
            </div>
          </article>
        ))}
      </div>
      <p className="consultation-photo-note">Guide images are illustrations.</p>
    </section>
  );
}

function ConsultationClose() {
  return (
    <section className="consultation-close" aria-labelledby="consultation-close-title">
      <div className="wrap consultation-close-copy">
        <h2 id="consultation-close-title">Start with a question</h2>
        <p>Bring a question about your space, a name, or a decision you’re weighing.</p>
        <Button href="/appointment" consultation>
          Request a consultation
        </Button>
      </div>
      <figure>
        <Picture name="architecture" sizes="100vw" />
        <IllustrationCaption name="architecture" />
      </figure>
    </section>
  );
}

function BrandTicker() {
  return (
    <div className="brand-ticker">
      <div className="ticker-window" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              {[0, 1, 2].map((item) => (
                <span key={item}>{profile.name}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        className="ticker-toggle"
        type="button"
        aria-label="Pause banner motion"
        aria-pressed={false}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path className="ticker-pause" d="M6 4h2v12H6zm6 0h2v12h-2z" />
          <path className="ticker-play" d="M7 4l9 6-9 6z" />
        </svg>
      </button>
    </div>
  );
}

export function Home() {
  return (
    <>
      <HomeHero />
      <ConsultationChoices />
      <PracticeIntroduction />
      <section id="offerings" className="section wrap" aria-labelledby="vastu-title">
        <div className="section-head">
          <h2 id="vastu-title">
            <span className="keyword-underline">Vaastu</span> consultations
          </h2>
          <Button secondary consultation href="/appointment?topic=vastu">
            Request a Vaastu consultation
          </Button>
        </div>
        <div className="scope-grid">
          {vastuScopes.map(([title, scope, description, icon, id]) => {
            const featured = id === 'residential';
            return (
              <article className={featured ? 'scope-entry scope-feature' : 'scope-entry'} key={id}>
                {featured && (
                  <figure className="scope-photo">
                    <Picture
                      name="space"
                      sizes="(max-width: 900px) 90vw, (max-width: 1460px) 44vw, 610px"
                    />
                    <IllustrationCaption name="space" />
                  </figure>
                )}
                <div className="scope-content">
                  {!featured && <Icon kind={icon} />}
                  <div>
                    <h3>
                      <a className="scope-link" href={'/services/vastu#' + id}>
                        {title}
                      </a>
                    </h3>
                    <p className="scope-label">{scope}</p>
                    <p>{description}</p>
                  </div>
                  <span className="scope-arrow">
                    <Arrow />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <VaastuCompassSection compact />
      <section className="section numerology-home" id="numerology" aria-labelledby="numerology-title">
        <div className="wrap principles-layout">
          <div>
            <h2 id="numerology-title">
              <span className="keyword-underline">Numerology</span> consultations in Thane West
            </h2>
            <p>
              Talk to a numerologist in Thane West about your name, birth date or mobile number. Choose
              the reading that fits your question and keep personal details for the private conversation.
            </p>
            <Button secondary href="/services#numerology">
              Compare numerology services
            </Button>
          </div>
          <ul>
            {numerologyReadings.map(([href, name, text]) => (
              <li key={href}>
                <h3>
                  <a href={href}>{name}</a>
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PropertyReview />
      <PropertyEnquiry />
      <section className="objects-band">
        <div className="wrap band-content">
          <figure>
            <Picture name="beads" sizes="(max-width: 700px) 92vw, 43vw" />
            <IllustrationCaption name="beads" />
          </figure>
          <div>
            <h2>
              Crystals <span className="product-phrase">&amp; Rudraksha</span>
            </h2>
            <p>
              Ask about a piece for your desk, a bead for your practice, or a gift. We’ll confirm the
              actual item, its size and its price with you.
            </p>
            <Button href="/products">Explore the collection</Button>
          </div>
        </div>
      </section>
      <section className="section home-faq" id="enquiry-questions" aria-labelledby="faq-title">
        <div className="wrap home-faq-layout">
          <div className="consultation-index-heading">
            <h2 id="faq-title">Before you enquire</h2>
            <p>Questions about choosing a service, requesting a date or asking about a piece.</p>
            <Button secondary href="/faq">
              More questions
            </Button>
          </div>
          <Faq entries={generalFaq.slice(0, 3)} />
        </div>
      </section>
      <ConsultationGuides />
      <ConsultationClose />
      <BrandTicker />
    </>
  );
}
