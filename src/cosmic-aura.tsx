import React from 'react';

export function CosmicAura() {
  return (
    <>
      <div className="cosmic-aura hero-3d-stage" aria-hidden="true">
        <picture className="hero-photo">
          <source
            media="(max-width: 760px)"
            srcSet="/images/calm-interior-mobile-384.webp 384w, /images/calm-interior-mobile-576.webp 576w"
            sizes="100vw"
          />
          <img
            src="/images/calm-interior-1536.webp"
            srcSet="/images/calm-interior-768.webp 768w, /images/calm-interior-1152.webp 1152w, /images/calm-interior-1536.webp 1536w"
            sizes="100vw"
            width="1536"
            height="1024"
            fetchPriority="high"
            alt="Sunlit limestone interior with linen curtains, wooden bench, and arched courtyard view"
          />
        </picture>
        <canvas />
      </div>
      <button
        hidden
        type="button"
        className="aura-toggle"
        aria-label="Pause background motion"
        title="Pause background motion"
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path className="aura-pause" d="M3 2h2v10H3zm6 0h2v10H9z" />
          <path className="aura-play" d="m3 1 9 6-9 6z" />
        </svg>
      </button>
    </>
  );
}
