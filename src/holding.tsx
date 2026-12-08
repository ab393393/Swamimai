import React from 'react';
import { photos, profile } from './profile';

export function HoldingPage({ themeColor, script }: { themeColor?: string; script?: string }) {
  const title = 'Coming soon | ' + profile.name;
  const description =
    'The new Swamimai Vaastu website is coming soon. Visit our Google listing for the Thane West practice.';
  const url = profile.origin + '/';
  const image = '/images/still-life-850.webp';
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="robots" content="noindex,nofollow" />
        {themeColor && <meta name="theme-color" content={themeColor} />}
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={profile.origin + image} />
        <meta property="og:image:alt" content={photos['still-life']} />
        <link rel="icon" href="/images/favicon.png" />
        <link rel="stylesheet" href="/coming-soon.css" />
        {script && <script type="module" src={script} />}
      </head>
      <body>
        <main className="holding">
          <div className="notice">
            <a className="logo" href="/" aria-label="Swamimai Vaastu home">
              <img src="/images/wordmark.webp" width="320" height="203" alt="Swamimai Vaastu" />
            </a>
            <h1>Coming soon</h1>
            <p>Our new website for numerology, Vaastu and personal readings is on its way.</p>
            <a className="maps" href={profile.map}>
              Find us in Thane West <span aria-hidden="true">↗</span>
            </a>
            <details data-choice-tools="" hidden>
              <summary>Analytics preferences</summary>
              <p id="privacy-state" role="status">
                Optional measurement is off by default.
              </p>
              <button type="button" data-consent="yes">
                Allow optional analytics
              </button>{' '}
              <button type="button" data-consent="no">
                Keep analytics off
              </button>
            </details>
          </div>
          <figure>
            <img
              className="object"
              src={image}
              srcSet="/images/still-life-520.webp 520w, /images/still-life-850.webp 850w"
              sizes="(max-width:680px) 90vw, 45vw"
              width="850"
              height="567"
              alt={photos['still-life']}
            />
          </figure>
        </main>
      </body>
    </html>
  );
}
