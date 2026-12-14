import React from "react";

const choices: Record<string, [string, string, string][]> = {
  "choosing-a-numerology-reading": [
    [
      "How do my name and birth date fit together?",
      "Full numerology",
      "numerology",
    ],
    ["Which spelling should I discuss?", "Name numerology", "name-numerology"],
    [
      "How do two candidate numbers compare?",
      "Mobile numerology",
      "mobile-numerology",
    ],
    [
      "How are Moolank and Bhagyank calculated?",
      "Vedic numerology",
      "vedic-numerology",
    ],
  ],
  "vastu-or-house-number-numerology": [
    [
      "Where is the entrance relative to the rooms?",
      "Vaastu consultation",
      "vastu",
    ],
    [
      "How is the flat number interpreted alongside the layout?",
      "Numero Vaastu",
      "numero-vastu",
    ],
  ],
  "name-or-mobile-number-numerology": [
    ["I have two spellings of my name.", "Name numerology", "name-numerology"],
    [
      "I have a shortlist of mobile numbers.",
      "Mobile numerology",
      "mobile-numerology",
    ],
  ],
};

function RoomPlan() {
  return (
    <figure className="guide-plate">
      <svg
        role="img"
        aria-label="Example room plan showing north, an entrance at the lower left, a fixed cupboard on the right, a desk and a window."
        viewBox="0 0 420 252"
      >
        <path
          d="M46 202V44H306V202H108 M46 202H63"
          fill="none"
          stroke="#543a47"
          strokeWidth="5"
        />
        <path
          d="M62 202V158Q106 158 106 202"
          fill="none"
          stroke="#9b765c"
          strokeWidth="2"
        />
        <path d="M116 44H194" stroke="#418085" strokeWidth="7" />
        <rect x="234" y="68" width="70" height="110" fill="#dfcfba" />
        <rect x="90" y="78" width="86" height="42" rx="3" fill="#e6d6c5" />
        <g textAnchor="middle" fill="#392a33" fontSize="15">
          <text x="156" y="28">
            Window
          </text>
          <text x="132" y="105">
            Desk
          </text>
          <text x="270" y="118">
            Fixed
          </text>
          <text x="270" y="138">
            cupboard
          </text>
          <text x="81" y="229">
            Entrance
          </text>
          <text x="360" y="47">
            N
          </text>
        </g>
        <path
          d="M360 61l-9 18 9-4 9 4z M360 75v37"
          fill="#754451"
          stroke="#754451"
          strokeWidth="2"
        />
      </svg>
      <figcaption>
        Example sketch. Mark north only if you have checked it. Show which
        furnishings can move.
      </figcaption>
    </figure>
  );
}

function BeadViews() {
  return (
    <figure className="guide-plate">
      <svg
        viewBox="0 0 420 157"
        role="img"
        aria-label="Three schematic views of one example five-faced bead. Five grooves meet near each pole and run along its sides."
      >
        {[76, 344].map((x) => (
          <g key={x} transform={"translate(" + x + " 70)"}>
            <circle r="43" fill="#ad7850" stroke="#583c33" strokeWidth="2" />
            {[0, 72, 144, 216, 288].map((a) => (
              <path
                key={a}
                transform={"rotate(" + a + ")"}
                d="M0 0Q-10 -20 0 -42"
                stroke="#512f29"
                strokeWidth="3"
                fill="none"
              />
            ))}
            <circle r="5" fill="#4d3430" />
          </g>
        ))}
        <g fill="none" stroke="#583c33" strokeWidth="3">
          <ellipse cx="210" cy="70" rx="44" ry="47" fill="#ad7850" />
          <path d="M210 24Q172 70 210 116 M210 24Q202 69 210 116 M210 24Q249 69 210 116" />
        </g>
        <g fill="#392a33" fontSize="16" textAnchor="middle">
          <text x="76" y="141">
            First end
          </text>
          <text x="210" y="141">
            Side
          </text>
          <text x="344" y="141">
            Other end
          </text>
        </g>
      </svg>
      <figcaption>
        Illustrated five-mukhi example. Trace a groove between both ends. Ask
        for these three views of the exact bead before choosing it.{" "}
        <a href="https://in.pinterest.com/pin/527554543865028538/">
          See an example of strung beads on Pinterest.
        </a>
      </figcaption>
    </figure>
  );
}

function CrystalScale() {
  return (
    <figure className="guide-plate">
      <svg
        role="img"
        aria-label="Illustrated crystal point extends from the 0 mark to the 5 centimetre mark on a ruler."
        viewBox="0 0 420 164"
      >
        <path
          d="M60 46L245 41 310 67 247 88 60 86Z"
          fill="#e4d7e4"
          stroke="#775f78"
          strokeWidth="2"
        />
        <path
          d="M60 62L245 60 310 67M245 60l2 28M245 60V41"
          fill="none"
          stroke="#927599"
          strokeWidth="2"
        />
        <path d="M60 105h300" stroke="#543a47" strokeWidth="2" />
        {Array.from({ length: 31 }, (_, i) => (
          <path
            key={i}
            d={"M" + (60 + i * 10) + " 105v" + (i % 5 === 0 ? 14 : 6)}
            stroke="#543a47"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <text
            key={i}
            x={60 + i * 50}
            y="141"
            fill="#392a33"
            fontSize="15"
            textAnchor="middle"
          >
            {i}
          </text>
        ))}
        <text x="382" y="141" fontSize="14">
          cm
        </text>
      </svg>
      <figcaption>
        Scale example. This point spans 5 cm on the illustrated ruler. Ask for
        the width and depth as well as the length.{" "}
        <a href="https://in.pinterest.com/barejiaanasir/types-of-quartz/">
          Browse quartz reference images on Pinterest.
        </a>
      </figcaption>
    </figure>
  );
}

export function JournalAid({ slug }: { slug: string }) {
  if (choices[slug])
    return (
      <table className="reading-choices">
        <caption>Which reading fits your question?</caption>
        <thead>
          <tr>
            <th scope="col">Your question</th>
            <th scope="col">Reading</th>
          </tr>
        </thead>
        <tbody>
          {choices[slug].map(([question, title, path]) => (
            <tr key={path}>
              <td>{question}</td>
              <td>
                <a href={"/services/" + path}>{title}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  switch (slug) {
    case "prepare-for-a-vastu-consultation":
      return <RoomPlan />;
    case "choosing-rudraksha-beads":
      return <BeadViews />;
    case "asking-about-a-crystal":
      return <CrystalScale />;
    case "first-tarot-reading":
      return (
        <section>
          <h2>Your first session in three steps</h2>
          <ol>
            <li>Agree on one question and the scope of the reading.</li>
            <li>
              Look at the spread together and discuss what the images bring to
              mind.
            </li>
            <li>
              Finish with one observation or next step you want to consider.
            </li>
          </ol>
        </section>
      );
    case "vastu-for-rented-flats":
      return (
        <section>
          <h2>A reversible change in a rented room</h2>
          <p>
            Suppose the bedroom door catches the desk chair. Mark the door swing
            and desk on your sketch. Try the desk against the adjoining wall,
            then check the door opens fully and the route to the bed stays
            clear. You can compare the layouts before changing any fittings.
          </p>
        </section>
      );
    default:
      return null;
  }
}
