import React from 'react';

export function Brand({ lazy = false }: { lazy?: boolean }) {
  return (
    <a className="brand" href="/" aria-label="Swamimai Vaastu home — Vastu, Numerology, Tarot Consultant and Reiki Healer">
      <img className="brand-logo" src="/images/swamimai-badge-192.webp" width="192" height="192" loading={lazy ? 'lazy' : 'eager'} alt="Swamimai Vaastu" />
      <span className="brand-tagline">Vastu, Numerology, Tarot Consultant and Reiki Healer</span>
    </a>
  );
}
