import React from 'react';
import { VAASTU_ZONES, VAASTU_ZONE_MAP } from './vastu-compass-data';
import { Button } from './components';

export function VaastuCompassSection({
  id = 'vastu-compass',
  compact = false,
}: {
  id?: string;
  compact?: boolean;
}) {
  const initial = VAASTU_ZONE_MAP.NE;

  return (
    <section
      className={compact ? 'section wrap vastu-compass-section' : 'wrap vastu-compass-section'}
      id={id}
      aria-labelledby="vastu-compass-heading"
    >
      <div className="section-head">
        <div>
          <p className="guide-eyebrow">Vaastu Purusha Mandala · Spatial Tool</p>
          <h2 id="vastu-compass-heading">Interactive 3D Vaastu compass</h2>
          <p className="vastu-compass-lead">
            Orbit the 3D brass mandala compass, click any directional sector, or rotate your home
            entrance angle to see how Pranic light, thermal warmth, and Pancha Bhuta elements flow
            across a living space.
          </p>
        </div>
        <Button secondary href={compact ? '/vastu-compass' : '/services/vastu'}>
          {compact ? 'Explore the full Vaastu compass' : 'Vaastu consultation guide'}
        </Button>
      </div>

      <div className="vastu-compass-tool" data-vastu-compass="">
        <div className="vastu-stage">
          <div className="vastu-stage-badge">
            <strong>8-Direction Energy Mandala</strong>
            <span>Click a wedge, slide your bearing, or use Live Compass</span>
          </div>

          <div className="vastu-canvas-mount" data-compass-canvas="" />

          <div className="vastu-dock-wrap" data-compass-dock="">
            <button
              type="button"
              className="vastu-dock-toggle"
              data-dock-toggle=""
              aria-expanded="true"
            >
              ▾ Hide Controls
            </button>
            <div className="vastu-dock" data-dock-body="">
              <div className="vastu-dir-pills" role="group" aria-label="Select Vaastu direction">
                {VAASTU_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className="vastu-dir-btn"
                    data-zone-btn={z.id}
                    aria-pressed={z.id === initial.id ? 'true' : 'false'}
                  >
                    {z.shortLabel}
                  </button>
                ))}
              </div>
              <div className="vastu-dock-controls">
                <label className="vastu-facing-control">
                  <span>
                    Your Direction <strong data-facing-label="">0° N</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={359}
                    step={1}
                    defaultValue={0}
                    data-facing-slider=""
                    aria-label="Rotate compass to your facing direction in degrees"
                  />
                </label>
                <div className="vastu-dock-actions">
                  <button
                    type="button"
                    className="vastu-action-btn"
                    data-live-compass=""
                    aria-pressed="false"
                  >
                    Live Compass
                  </button>
                  <button
                    type="button"
                    className="vastu-action-btn"
                    data-flow-toggle=""
                    aria-pressed="true"
                  >
                    Energy Flows
                  </button>
                  <button type="button" className="vastu-action-btn" data-reset-view="">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <article className="vastu-readout" aria-live="polite">
          <div className="vastu-readout-head">
            <div>
              <p className="vastu-readout-kicker">
                <span
                  className="vastu-swatch"
                  data-out-swatch=""
                  style={{ backgroundColor: initial.hex }}
                  aria-hidden="true"
                />
                <span data-out-range="">{initial.rangeLabel}</span> ·{' '}
                <span data-out-element="">{initial.element}</span>
              </p>
              <h3>
                <span data-out-name="">{initial.name}</span> —{' '}
                <em data-out-sanskrit="">{initial.sanskrit}</em>
              </h3>
            </div>
            <p className="vastu-readout-role" data-out-role="">
              {initial.flowRole}
            </p>
          </div>

          <div className="vastu-readout-grid">
            <div>
              <h4>Directional Energy Flow</h4>
              <p data-out-summary="">{initial.energySummary}</p>
              <h4 className="vastu-subhead">Practical Non-Structural Tip</h4>
              <p data-out-tip="">{initial.balanceTips}</p>
            </div>
            <div>
              <h4>Supportive Space Uses</h4>
              <ul className="vastu-uses-list" data-out-uses="">
                {initial.idealUses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="vastu-facing-summary" data-out-facing-note="">
                With your main entrance facing <strong>North (Kubera)</strong>, cool indirect light
                leads smoothly inward while heavier rooms belong along South &amp; Southwest.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
