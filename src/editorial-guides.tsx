import React from 'react';
import { Button, EndNote, IllustrationCaption, Picture } from './components';
import { LIFE_PATHS, MAJOR_ARCANA, TAROT_SUITS, ZODIAC_SIGNS } from './editorial-data';

const PYTHAGOREAN_ROWS = [
  ['1', 'A', 'J', 'S'],
  ['2', 'B', 'K', 'T'],
  ['3', 'C', 'L', 'U'],
  ['4', 'D', 'M', 'V'],
  ['5', 'E', 'N', 'W'],
  ['6', 'F', 'O', 'X'],
  ['7', 'G', 'P', 'Y'],
  ['8', 'H', 'Q', 'Z'],
  ['9', 'I', 'R', '—'],
];

function SuitGlyph({ kind }: { kind: 'wand' | 'cup' | 'sword' | 'pentacle' }) {
  const paths = {
    wand: 'M12 3v18M9 7l3-4 3 4M8.5 13.5c2 0 5-1.5 7-3',
    cup: 'M7 5h10v4a5 5 0 0 1-10 0V5Zm5 9v5m-4 0h8',
    sword: 'M12 3v15m-4-4h8M10 18h4l-2 3-2-3Z',
    pentacle: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 2.5 2.4 7.3H21l-5.4 3.9 2.1 7.1-5.7-4.2-5.7 4.2 2.1-7.1L3 12.8h6.6L12 5.5Z',
  };
  return (
    <svg
      className="suit-glyph"
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[kind]} />
    </svg>
  );
}

export function NumerologyGuidePage() {
  return (
    <>
      <section className="detail-hero-band guide-hero-band">
        <div className="wrap detail-hero">
          <div>
            <p className="guide-eyebrow">Numerology Guide · Swamimai Vaastu</p>
            <h1>Numerology: Core Numbers, Charts &amp; Meanings</h1>
            <p>
              Numerology translates names and birth dates into single-digit and Master Number
              patterns—offering a structured language for temperament, timing, and personal choices.
            </p>
            <div className="actions">
              <Button href="#numerology-calculator">Calculate your numbers</Button>
              <Button secondary href="/services/numerology">
                Book a private reading
              </Button>
            </div>
          </div>
          <figure>
            <Picture name="numbers" priority />
            <IllustrationCaption name="numbers" />
          </figure>
        </div>
      </section>

      <section className="wrap guide-section" id="numerology-calculator" aria-labelledby="calc-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Interactive Tool</p>
            <h2 id="calc-heading">Pythagorean Numerology Calculator</h2>
            <p>
              Use your birth name for Expression, Soul Urge and Personality. Use your birth date for Life Path and Personal Year. Enter either or both, then select Reveal numbers.
            </p>
          </div>
        </div>
        <div className="guide-tool-panel" data-numerology-calc="">
          <form className="guide-calc-form" noValidate>
            <div>
              <label htmlFor="num-calc-name">Full birth name in English letters</label>
              <input
                aria-describedby="num-calc-status"
                id="num-calc-name"
                name="fullName"
                type="text"
                placeholder="e.g. Aarav Sharma"
                maxLength={120}
                autoComplete="off"
              />
            </div>
            <div>
              <label htmlFor="num-calc-dob">Date of birth</label>
              <input id="num-calc-dob" name="dob" type="date" max="2099-12-31" />
            </div>
            <button className="button" type="submit">
              Reveal numbers
            </button>
          </form>
          <p className="guide-tool-status" id="num-calc-status" data-calc-status="" role="status">
            Enter a name or birth date above to see your core numbers calculated locally in your browser.
          </p>
          <div className="calc-results-grid" data-calc-results="" hidden>
            <article className="calc-result-card">
              <span className="calc-card-kicker">Life Path</span>
              <strong className="calc-card-value" data-out="lifePath">
                —
              </strong>
              <p className="calc-card-title" data-out-title="lifePath"></p>
              <p className="calc-card-desc" data-out-desc="lifePath"></p>
            </article>
            <article className="calc-result-card">
              <span className="calc-card-kicker">Expression · Destiny</span>
              <strong className="calc-card-value" data-out="expression">
                —
              </strong>
              <p className="calc-card-title" data-out-title="expression"></p>
              <p className="calc-card-desc" data-out-desc="expression"></p>
            </article>
            <article className="calc-result-card">
              <span className="calc-card-kicker">Soul Urge</span>
              <strong className="calc-card-value" data-out="soulUrge">
                —
              </strong>
              <p className="calc-card-title" data-out-title="soulUrge"></p>
              <p className="calc-card-desc" data-out-desc="soulUrge"></p>
            </article>
            <article className="calc-result-card">
              <span className="calc-card-kicker">Personality</span>
              <strong className="calc-card-value" data-out="personality">
                —
              </strong>
              <p className="calc-card-title" data-out-title="personality"></p>
              <p className="calc-card-desc" data-out-desc="personality"></p>
            </article>
            <article className="calc-result-card">
              <span className="calc-card-kicker">Personal Year <span data-personal-year-label="" /></span>
              <strong className="calc-card-value" data-out="personalYear">
                —
              </strong>
              <p className="calc-card-title" data-out-title="personalYear"></p>
              <p className="calc-card-desc" data-out-desc="personalYear"></p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="core-numbers-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">The Five Pillars</p>
            <h2 id="core-numbers-heading">Core Numbers in a Reading</h2>
            <p>
              Every full reading weighs how your birth date interacts with the vibration of your
              spoken and written name.
            </p>
          </div>
          <Button secondary href="/life-path-number">
            Full Life Path Guide
          </Button>
        </div>
        <div className="editorial-card-grid editorial-card-grid-3">
          <article className="editorial-card">
            <span className="editorial-card-index">01</span>
            <h3>Life Path Number</h3>
            <p>
              Derived from your complete date of birth. It outlines the central curriculum, natural
              leanings, and recurring lessons across adulthood.
            </p>
          </article>
          <article className="editorial-card">
            <span className="editorial-card-index">02</span>
            <h3>Expression &amp; Destiny</h3>
            <p>
              Calculated from every letter of your full birth name. It describes how your abilities
              take visible shape in work and everyday life.
            </p>
          </article>
          <article className="editorial-card">
            <span className="editorial-card-index">03</span>
            <h3>Soul Urge Number</h3>
            <p>
              Summed exclusively from the vowels in your name, reflecting quiet inner motivations,
              emotional values, and what genuinely restores you.
            </p>
          </article>
          <article className="editorial-card">
            <span className="editorial-card-index">04</span>
            <h3>Personality Number</h3>
            <p>
              Summed from consonants alone, highlighting the first impression you project and the
              boundaries you naturally set in new rooms.
            </p>
          </article>
          <article className="editorial-card">
            <span className="editorial-card-index">05</span>
            <h3>Personal Year Cycle</h3>
            <p>
              Pairs your birth month and day with the current calendar year (1 through 9) to frame
              seasons for starting, consolidating, or releasing.
            </p>
          </article>
          <article className="editorial-card">
            <span className="editorial-card-index">06</span>
            <h3>Vedic &amp; Name Spelling</h3>
            <p>
              At Swamimai Vaastu, Pythagorean charts are considered alongside Vedic Moolank,
              Bhagyank, and practical name-spelling reviews.
            </p>
          </article>
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="pythagorean-heading">
        <div className="split-reference">
          <div>
            <p className="guide-eyebrow">Letter-to-Number Key</p>
            <h2 id="pythagorean-heading">How Name Numerology Converts Letters</h2>
            <p>
              In the Western Pythagorean method, each letter from A to Z maps sequentially to the
              digits 1 through 9. Sums are reduced until reaching a single digit—unless the sum
              arrives cleanly at a Master Number (11, 22, or 33).
            </p>
            <div className="actions">
              <Button secondary href="/services/name-numerology">
                Compare name spellings
              </Button>
              <Button secondary href="/services/vedic-numerology">
                Explore Vedic numerology
              </Button>
            </div>
          </div>
          <div className="pythagorean-table-wrap">
            <table className="pythagorean-table">
              <thead>
                <tr>
                  <th scope="col">Value</th>
                  <th scope="col" colSpan={3}>
                    Letters
                  </th>
                </tr>
              </thead>
              <tbody>
                {PYTHAGOREAN_ROWS.map(([val, a, b, c]) => (
                  <tr key={val}>
                    <th scope="row">{val}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="all-numbers-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Meanings 1–9 &amp; Master Numbers</p>
            <h2 id="all-numbers-heading">Numerology Number Index</h2>
          </div>
          <Button secondary href="/life-path-number">
            Detailed path breakdowns
          </Button>
        </div>
        <div className="editorial-card-grid editorial-card-grid-3">
          {LIFE_PATHS.map((item) => (
            <article className="editorial-card" key={item.num}>
              <span className="editorial-card-index">{String(item.num).padStart(2, '0')}</span>
              <h3>
                <a href={`/life-path-number#path-${item.num}`}>
                  {item.num} · {item.title}
                </a>
              </h3>
              <p className="editorial-meta-line">{item.keywords}</p>
              <p>{item.overview}</p>
            </article>
          ))}
        </div>
      </section>

      <EndNote
        heading="Explore your numbers in a private session"
        copy="Bring questions about a name spelling, birth chart digits, or mobile number to Swamimai Vaastu."
        href="/appointment?topic=numerology"
        label="Request a numerology session"
      />
    </>
  );
}

export function LifePathGuidePage() {
  return (
    <>
      <section className="detail-hero-band guide-hero-band">
        <div className="wrap detail-hero">
          <div>
            <p className="guide-eyebrow">Birth Date Blueprint · Swamimai Vaastu</p>
            <h1>Life Path Number: Calculator &amp; Complete Meanings</h1>
            <p>
              Your Life Path Number is the central axis of a numerology chart—calculated directly
              from your birth month, day, and year to illuminate innate strengths and recurring
              turning points.
            </p>
            <div className="actions">
              <Button href="#life-path-calculator">Find your Life Path</Button>
              <Button secondary href="/numerology">
                Full Numerology Guide
              </Button>
            </div>
          </div>
          <figure className="celestial-diagram-frame">
            <svg
              viewBox="0 0 360 280"
              role="img"
              aria-label="Sacred geometric enneagram diagram connecting numbers one through nine"
              className="celestial-diagram-svg"
            >
              <circle cx="180" cy="140" r="102" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
              <circle cx="180" cy="140" r="68" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.25" strokeDasharray="3 4" />
              <polygon
                points="180,38 268,191 92,191"
                fill="none"
                stroke="#98732f"
                strokeWidth="1.2"
              />
              <polygon
                points="180,242 268,89 92,89"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.4"
              />
              <text x="180" y="28" textAnchor="middle" className="diagram-label">
                9
              </text>
              <text x="249" y="56" textAnchor="middle" className="diagram-label">
                1
              </text>
              <text x="294" y="122" textAnchor="middle" className="diagram-label">
                2
              </text>
              <text x="282" y="198" textAnchor="middle" className="diagram-label">
                3
              </text>
              <text x="218" y="255" textAnchor="middle" className="diagram-label">
                4
              </text>
              <text x="142" y="255" textAnchor="middle" className="diagram-label">
                5
              </text>
              <text x="78" y="198" textAnchor="middle" className="diagram-label">
                6
              </text>
              <text x="66" y="122" textAnchor="middle" className="diagram-label">
                7
              </text>
              <text x="111" y="56" textAnchor="middle" className="diagram-label">
                8
              </text>
              <text x="180" y="146" textAnchor="middle" className="diagram-center-label">
                11 · 22 · 33
              </text>
            </svg>
            <figcaption>Pythagorean reduction wheel &amp; Master Numbers</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap guide-section" id="life-path-calculator" aria-labelledby="lp-calc-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Birth Date Reduction</p>
            <h2 id="lp-calc-heading">Life Path Number Calculator</h2>
            <p>
              Each component—month, day, and year—reduces independently before combining, so Master
              Numbers 11, 22, and 33 remain intact.
            </p>
          </div>
        </div>
        <div className="guide-tool-panel" data-lifepath-calc="">
          <form className="guide-calc-form guide-calc-form-compact">
            <div>
              <label htmlFor="lp-dob">Date of birth</label>
              <input id="lp-dob" name="dob" type="date" max="2099-12-31" required />
            </div>
            <button className="button" type="submit">
              Calculate Life Path
            </button>
          </form>
          <div className="lp-result-spotlight" data-lp-output="" tabIndex={-1} aria-labelledby="lp-result-heading" hidden>
            <div className="lp-result-badge">
              <span>Your Life Path</span>
              <strong data-lp-num="">—</strong>
            </div>
            <div>
              <h3 id="lp-result-heading" data-lp-title=""></h3>
              <p className="editorial-meta-line" data-lp-steps=""></p>
              <p data-lp-overview=""></p>
              <p className="lp-subdetail">
                <strong>Strengths:</strong> <span data-lp-strengths=""></span>
              </p>
              <p className="lp-subdetail">
                <strong>Growth edge:</strong> <span data-lp-challenges=""></span>
              </p><a data-lp-link="">Read my number’s meaning</a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="lp-index-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Paths 1–9 &amp; Master Numbers</p>
            <h2 id="lp-index-heading">Every Life Path Explained</h2>
          </div>
        </div>

        <nav className="path-jump-strip" aria-label="Jump to Life Path number">
          {LIFE_PATHS.map((p) => (
            <a key={p.num} href={`#path-${p.num}`}>
              {p.num}
            </a>
          ))}
        </nav>

        <div className="lifepath-list">
          {LIFE_PATHS.map((p) => (
            <article className="lifepath-entry" id={`path-${p.num}`} key={p.num}>
              <div className="lifepath-entry-head">
                <span className="lifepath-num">{p.num}</span>
                <div>
                  <h3>
                    Life Path {p.num}: {p.title}
                  </h3>
                  <p className="editorial-meta-line">{p.keywords}</p>
                </div>
              </div>
              <p>{p.overview}</p>
              <dl className="lifepath-details">
                <div>
                  <dt>Natural Strengths</dt>
                  <dd>{p.strengths}</dd>
                </div>
                <div>
                  <dt>Balance &amp; Lessons</dt>
                  <dd>{p.challenges}</dd>
                </div>
                <div>
                  <dt>Affinity</dt>
                  <dd>{p.affinity}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <EndNote
        heading="Explore Life Path alongside Vedic Numerology"
        copy="Discuss how your Western Life Path aligns with Moolank, Bhagyank, and your residential space."
        href="/appointment?topic=vedic-numerology"
        label="Book a Vedic numerology consultation"
      />
    </>
  );
}

export function TarotGuidePage() {
  return (
    <>
      <section className="detail-hero-band guide-hero-band">
        <div className="wrap detail-hero">
          <div>
            <p className="guide-eyebrow">Symbolic Reflection · Swamimai Vaastu</p>
            <h1>Tarot Card Meanings: Major Arcana, Suits &amp; Spreads</h1>
            <p>
              Tarot uses 78 illustrated cards as a structured mirror for open questions—clarifying
              decisions, hidden assumptions, and calm next steps rather than fixed predictions.
            </p>
            <div className="actions">
              <Button href="#tarot-draw">Draw a reflection spread</Button>
              <Button secondary href="#major-arcana-heading">Find a card</Button>
              <Button secondary href="/services/tarot-reading">
                Book a Tarot reading
              </Button>
            </div>
          </div>
          <figure>
            <Picture name="cards" priority />
            <IllustrationCaption name="cards" />
          </figure>
        </div>
      </section>

      <section className="wrap guide-section" id="tarot-draw" aria-labelledby="tarot-draw-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Interactive Spread</p>
            <h2 id="tarot-draw-heading">Draw a Daily Card or 3-Card Reflection</h2>
            <p>
              Frame an open-ended question such as “What should I consider right now?” and draw from
              the Major Arcana deck below.
            </p>
          </div>
        </div>
        <div className="guide-tool-panel" data-tarot-deck="">
          <div className="tarot-controls">
            <div className="actions">
              <button className="button" type="button" data-draw-one="">
                Draw 1 card
              </button>
              <button className="outline" type="button" data-draw-three="">
                Draw 3-card spread
              </button>
              <button className="outline" type="button" data-draw-reset="" hidden>
                Clear spread
              </button>
            </div>
            <label className="tarot-reverse-toggle">
              <input type="checkbox" data-allow-reversals="" defaultChecked />
              <span>Include reversed meanings</span>
            </label>
          </div>
          <p className="guide-tool-status" data-tarot-status="" role="status">
            Select “Draw 1 card” for a single daily focus or “Draw 3-card spread” for Situation ·
            Tension · Guidance.
          </p>
          <div className="tarot-spread-grid" data-tarot-spread="" hidden />
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="suits-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Minor Arcana &amp; Elements</p>
            <h2 id="suits-heading">The Four Tarot Suits &amp; Court Cards</h2>
            <p>
              While the 22 Major Arcana represent deeper turning points, the 56 Minor Arcana trace
              everyday experience across four elemental suits and four court stages (Page, Knight,
              Queen, King).
            </p>
          </div>
        </div>
        <div className="editorial-card-grid editorial-card-grid-2">
          {TAROT_SUITS.map((suit) => (
            <article className="editorial-card suit-card" key={suit.name}>
              <div className="suit-card-top">
                <SuitGlyph kind={suit.icon} />
                <span className="editorial-meta-line">{suit.element}</span>
              </div>
              <h3>{suit.name}</h3>
              <p className="suit-theme">{suit.theme}</p>
              <p>{suit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="major-arcana-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">0 The Fool – XXI The World</p>
            <h2 id="major-arcana-heading">Major Arcana Card Index</h2>
          </div>
          <div className="arcana-filter-box" data-arcana-search-wrap="" hidden>
            <label className="sr-only" htmlFor="arcana-filter">
              Filter Major Arcana cards
            </label>
            <input
              id="arcana-filter"
              type="search"
              placeholder="Filter cards by name or theme…"
              data-arcana-filter=""
            /><button type="button" className="outline" data-arcana-clear="" hidden>Clear filter</button><p role="status" data-arcana-empty=""></p>
          </div>
        </div>
        <div className="editorial-card-grid editorial-card-grid-3" data-arcana-grid="">
          {MAJOR_ARCANA.map((card) => (
            <article
              className="editorial-card arcana-card"
              key={card.numeral}
              data-arcana-card=""
              data-search={`${card.numeral} ${card.name} ${card.element} ${card.upright} ${card.reversed}`.toLowerCase()}
            >
              <div className="arcana-card-head">
                <span className="arcana-numeral">{card.numeral}</span>
                <span className="editorial-meta-line">{card.element}</span>
              </div>
              <h3>{card.name}</h3>
              <p>
                <strong>Upright:</strong> {card.upright}
              </p>
              <p className="arcana-reversed">
                <strong>Reversed:</strong> {card.reversed}
              </p>
            </article>
          ))}
        </div>
      </section>

      <EndNote
        heading="Bring a question to a guided Tarot reading"
        copy="Sit with a focused 1-on-1 reading in Thane West or online to unpack a personal decision or crossroads."
        href="/appointment?topic=tarot-reading"
        label="Book a Tarot reading"
      />
    </>
  );
}

export function ZodiacSignsPage() {
  return (
    <>
      <section className="detail-hero-band guide-hero-band" data-zodiac-hero="">
        <div className="wrap detail-hero zodiac-hero-layout">
          <div>
            <p className="guide-eyebrow" data-zodiac-eyebrow="">
              Astrological Almanac · Swamimai Vaastu
            </p>
            <h1 data-zodiac-title="" aria-label="Zodiac Signs: Dates, Elements & Core Traits">
              Zodiac Signs: Dates, Elements &amp; Core Traits
            </h1>
            <p data-zodiac-lead="">
              Explore all twelve zodiac signs by element and modality—how Fire, Earth, Air, and
              Water temperaments express initiative, steadiness, curiosity, and inner reflection.
            </p>
            <div className="actions" data-zodiac-actions="">
              <Button href="#zodiac-directory">Browse all 12 signs</Button>
              <Button secondary href="/numerology">
                Pair with Numerology
              </Button>
            </div>
          </div>

          <figure className="zodiac-wheel-stage">
            <svg
              id="zodiac-wheel-svg"
              className="zodiac-wheel-svg"
              viewBox="0 0 496 496"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Concentric celestial zodiac wheel with twelve signs and planetary rings"
            >
              {/* Ring 5: Outermost degree ring & 72 graduation ticks */}
              <g id="zodiac-ring-5">
                <circle cx="248" cy="248" r="245" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
                <circle cx="248" cy="248" r="234" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" />
                <circle cx="248" cy="248" r="222" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
                {Array.from({ length: 72 }, (_, idx) => {
                  const deg = idx * 5;
                  const rad = (deg * Math.PI) / 180;
                  const isMajor = deg % 30 === 0;
                  const rIn = isMajor ? 222 : 228;
                  const rOut = 234;
                  const x1 = +(248 + Math.cos(rad) * rIn).toFixed(2);
                  const y1 = +(248 + Math.sin(rad) * rIn).toFixed(2);
                  const x2 = +(248 + Math.cos(rad) * rOut).toFixed(2);
                  const y2 = +(248 + Math.sin(rad) * rOut).toFixed(2);
                  return (
                    <line
                      key={deg}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      strokeOpacity={isMajor ? '0.85' : '0.4'}
                      strokeWidth={isMajor ? '1.6' : '0.9'}
                    />
                  );
                })}
              </g>

              {/* Ring 4: Twelve astrological house spokes & 12 zodiac vector glyphs */}
              <g id="zodiac-ring-4">
                <circle cx="248" cy="248" r="214" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1.2" />
                <circle cx="248" cy="248" r="180" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.35" />
                {ZODIAC_SIGNS.map((sign, idx) => {
                  const spokeRad = (idx * 30 * Math.PI) / 180;
                  const sx1 = +(248 + Math.cos(spokeRad) * 180).toFixed(2);
                  const sy1 = +(248 + Math.sin(spokeRad) * 180).toFixed(2);
                  const sx2 = +(248 + Math.cos(spokeRad) * 214).toFixed(2);
                  const sy2 = +(248 + Math.sin(spokeRad) * 214).toFixed(2);
                  const glyphAngleDeg = idx * 30 - 75;
                  const glyphRad = (glyphAngleDeg * Math.PI) / 180;
                  const gx = +(248 + Math.cos(glyphRad) * 197 - 9).toFixed(2);
                  const gy = +(248 + Math.sin(glyphRad) * 197 - 9).toFixed(2);
                  return (
                    <g key={sign.id}>
                      <line
                        x1={sx1}
                        y1={sy1}
                        x2={sx2}
                        y2={sy2}
                        stroke="currentColor"
                        strokeOpacity="0.48"
                        strokeWidth="1.15"
                      />
                      <g transform={`translate(${gx} ${gy}) scale(0.75)`}>
                        <path
                          d={sign.glyph}
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </g>
                    </g>
                  );
                })}
              </g>

              {/* Ring 3: Dotted ecliptic ring & solstice/equinox cardinal points */}
              <g id="zodiac-ring-3">
                <circle
                  cx="248"
                  cy="248"
                  r="164"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="3 6"
                />
                <circle cx="248" cy="248" r="148" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1.15" />
                {[0, 90, 180, 270].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const cx = +(248 + Math.cos(rad) * 164).toFixed(2);
                  const cy = +(248 + Math.sin(rad) * 164).toFixed(2);
                  return (
                    <circle
                      key={deg}
                      cx={cx}
                      cy={cy}
                      r="4.2"
                      fill="#f7f3eb"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  );
                })}
              </g>

              {/* Ring 2: Octagram celestial geometry filigree */}
              <g id="zodiac-ring-2">
                <circle cx="248" cy="248" r="132" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
                <polygon
                  points="248,116 341.3,154.7 380,248 341.3,341.3 248,380 154.7,341.3 116,248 154.7,154.7"
                  stroke="currentColor"
                  strokeOpacity="0.48"
                  strokeWidth="1.2"
                  fill="none"
                />
                <rect
                  x="155"
                  y="155"
                  width="186"
                  height="186"
                  stroke="currentColor"
                  strokeOpacity="0.34"
                  strokeWidth="1.05"
                  transform="rotate(22.5 248 248)"
                />
                <circle cx="248" cy="248" r="102" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
              </g>

              {/* Ring 1: Inner orbital collar & planetary nodes */}
              <g id="zodiac-ring-1">
                <circle cx="248" cy="248" r="84" stroke="currentColor" strokeOpacity="0.62" strokeWidth="1.35" />
                <circle
                  cx="248"
                  cy="248"
                  r="66"
                  stroke="currentColor"
                  strokeOpacity="0.38"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                />
                {[45, 135, 225, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const nx = +(248 + Math.cos(rad) * 84).toFixed(2);
                  const ny = +(248 + Math.sin(rad) * 84).toFixed(2);
                  return (
                    <circle
                      key={deg}
                      cx={nx}
                      cy={ny}
                      r="3.2"
                      fill="currentColor"
                      fillOpacity="0.82"
                    />
                  );
                })}
              </g>

              {/* Center Starburst Crest */}
              <g data-zodiac-center="">
                <circle cx="248" cy="248" r="44" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.25" />
                <path
                  d="M248 206C250.6 232.8 263.2 245.4 290 248C263.2 250.6 250.6 263.2 248 290C245.4 263.2 232.8 250.6 206 248C232.8 245.4 245.4 232.8 248 206Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  fill="#b68d3a"
                  fillOpacity="0.16"
                />
                <circle cx="248" cy="248" r="4.5" fill="currentColor" />
              </g>
            </svg>
            <button type="button" className="zodiac-wheel-replay" data-zodiac-replay="" hidden>
              Replay Celestial Wheel
            </button>
          </figure>
        </div>
      </section>

      <section className="wrap guide-section" id="zodiac-directory" aria-labelledby="zodiac-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Twelve Archetypes</p>
            <h2 id="zodiac-heading">Explore by Element</h2>
          </div>
          <div className="zodiac-filters" role="group" aria-label="Filter zodiac signs by element" data-zodiac-filter="">
            {(['All', 'Fire', 'Earth', 'Air', 'Water'] as const).map((el) => (
              <button
                key={el}
                type="button"
                className={el === 'All' ? 'filter-tab is-active' : 'filter-tab'}
                data-element-filter={el}
                aria-pressed={el === 'All'}
              >
                {el}
              </button>
            ))}
          </div>
        </div>
        <p className="guide-tool-status" data-zodiac-status="" role="status">
          Showing all 12 signs across Fire, Earth, Air, and Water.
        </p>

        <div className="editorial-card-grid editorial-card-grid-3" data-zodiac-grid="">
          {ZODIAC_SIGNS.map((sign) => (
            <article className="editorial-card zodiac-card" key={sign.id} data-element={sign.element}>
              <div className="zodiac-card-top">
                <svg
                  className="zodiac-glyph"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={sign.glyph} />
                </svg>
                <span className="editorial-meta-line">
                  {sign.element} · {sign.modality}
                </span>
              </div>
              <h3>{sign.name}</h3>
              <p className="zodiac-dates">
                {sign.dates} · Ruler: {sign.ruler}
              </p>
              <p>{sign.summary}</p>
              <p className="zodiac-note">
                <strong>Strengths:</strong> {sign.strengths}
              </p>
              <p className="zodiac-note">
                <strong>Balance:</strong> {sign.balance}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap guide-section" aria-labelledby="elements-heading">
        <div className="guide-section-head">
          <div>
            <p className="guide-eyebrow">Four Elements &amp; Space</p>
            <h2 id="elements-heading">How Elements Relate to Vaastu &amp; Daily Rhythm</h2>
          </div>
          <Button secondary href="/services/vastu">
            Explore Vaastu consultations
          </Button>
        </div>
        <div className="editorial-card-grid editorial-card-grid-2">
          <article className="editorial-card">
            <h3>Fire · Aries, Leo, Sagittarius</h3>
            <p>
              Directed, warm, and catalytic. In a home or workspace, balanced daylight and clear
              focal zones mirror Fire’s natural clarity without restlessness.
            </p>
          </article>
          <article className="editorial-card">
            <h3>Earth · Taurus, Virgo, Capricorn</h3>
            <p>
              Grounded, patient, and tactile. Natural timber, limestone textures, and uncluttered
              circulation reinforce Earth’s calm dependability.
            </p>
          </article>
          <article className="editorial-card">
            <h3>Air · Gemini, Libra, Aquarius</h3>
            <p>
              Communicative, perceptive, and proportion-minded. Open sightlines, ventilation, and
              clear study desks support airy focus.
            </p>
          </article>
          <article className="editorial-card">
            <h3>Water · Cancer, Scorpio, Pisces</h3>
            <p>
              Intuitive, reflective, and emotionally responsive. Quiet sanctuaries with soft
              thresholds help Water temperaments decompress cleanly.
            </p>
          </article>
        </div>
      </section>

      <EndNote
        heading="Discuss your chart, numbers, or space"
        copy="Request a private numerology, Tarot, or Vaastu consultation with Swamimai Vaastu."
        href="/appointment"
        label="Request a consultation"
      />
    </>
  );
}
