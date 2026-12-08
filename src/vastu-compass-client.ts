import { VAASTU_ZONE_MAP, zoneForFacingDeg, type VaastuZoneId } from './vastu-compass-data';
import type { VaastuCompassController } from './vastu-compass-3d';

interface CompassOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface CompassPermissionConstructor {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

function readHardwareHeading(ev: CompassOrientationEvent): number | null {
  if (typeof ev.webkitCompassHeading === 'number' && !Number.isNaN(ev.webkitCompassHeading)) {
    return ((ev.webkitCompassHeading % 360) + 360) % 360;
  }
  if (typeof ev.alpha === 'number' && !Number.isNaN(ev.alpha)) {
    const screenAngle = window.screen?.orientation?.angle ?? 0;
    const raw = 360 - ev.alpha + screenAngle;
    return ((raw % 360) + 360) % 360;
  }
  return null;
}

export async function initVaastuCompass() {
  const roots = document.querySelectorAll<HTMLElement>('[data-vastu-compass]');
  if (!roots.length) return;

  let mountCompassModule: typeof import('./vastu-compass-3d') | undefined;
  try {
    mountCompassModule = await import('./vastu-compass-3d');
  } catch {
    mountCompassModule = undefined;
  }

  for (const root of roots) {
    const canvasMount = root.querySelector<HTMLElement>('[data-compass-canvas]');
    const dockWrap = root.querySelector<HTMLElement>('[data-compass-dock]');
    const dockToggle = root.querySelector<HTMLButtonElement>('[data-dock-toggle]');
    const dockBody = root.querySelector<HTMLElement>('[data-dock-body]');
    const zoneButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-zone-btn]')];
    const facingSlider = root.querySelector<HTMLInputElement>('[data-facing-slider]');
    const facingLabel = root.querySelector<HTMLElement>('[data-facing-label]');
    const liveBtn = root.querySelector<HTMLButtonElement>('[data-live-compass]');
    const flowToggle = root.querySelector<HTMLButtonElement>('[data-flow-toggle]');
    const resetBtn = root.querySelector<HTMLButtonElement>('[data-reset-view]');

    const outSwatch = root.querySelector<HTMLElement>('[data-out-swatch]');
    const outRange = root.querySelector<HTMLElement>('[data-out-range]');
    const outElement = root.querySelector<HTMLElement>('[data-out-element]');
    const outName = root.querySelector<HTMLElement>('[data-out-name]');
    const outSanskrit = root.querySelector<HTMLElement>('[data-out-sanskrit]');
    const outRole = root.querySelector<HTMLElement>('[data-out-role]');
    const outSummary = root.querySelector<HTMLElement>('[data-out-summary]');
    const outTip = root.querySelector<HTMLElement>('[data-out-tip]');
    const outUses = root.querySelector<HTMLElement>('[data-out-uses]');
    const outFacingNote = root.querySelector<HTMLElement>('[data-out-facing-note]');

    let activeZone: VaastuZoneId = 'NE';
    let currentDeg = Number(facingSlider?.value || 0);
    let controller: VaastuCompassController | undefined;

    let liveActive = false;
    let sawAbsolute = false;
    let sawAnyReading = false;
    let sensorTimeoutId = 0;

    const renderReadout = (zoneId: VaastuZoneId) => {
      activeZone = zoneId;
      const z = VAASTU_ZONE_MAP[zoneId];
      if (!z) return;

      for (const btn of zoneButtons) {
        btn.setAttribute('aria-pressed', String(btn.dataset.zoneBtn === zoneId));
      }

      if (outSwatch) outSwatch.style.backgroundColor = z.hex;
      if (outRange) outRange.textContent = z.rangeLabel;
      if (outElement) outElement.textContent = z.element;
      if (outName) outName.textContent = z.name;
      if (outSanskrit) outSanskrit.textContent = z.sanskrit;
      if (outRole) outRole.textContent = z.flowRole;
      if (outSummary) outSummary.textContent = z.energySummary;
      if (outTip) outTip.textContent = z.balanceTips;
      if (outUses) {
        outUses.replaceChildren(
          ...z.idealUses.map((text) => {
            const li = document.createElement('li');
            li.textContent = text;
            return li;
          }),
        );
      }
    };

    const updateFacingReadout = (deg: number, prefix = '') => {
      const norm = ((Math.round(deg) % 360) + 360) % 360;
      currentDeg = norm;
      const facingZone = zoneForFacingDeg(norm);
      if (facingLabel) {
        facingLabel.textContent = prefix
          ? `${prefix} · ${norm}° ${facingZone.shortLabel}`
          : `${norm}° ${facingZone.shortLabel}`;
      }
      if (facingSlider && Number(facingSlider.value) !== norm) {
        facingSlider.value = String(norm);
      }
      if (outFacingNote) {
        outFacingNote.textContent = '';
        const pre = document.createTextNode('Facing ');
        const strong = document.createElement('strong');
        strong.textContent = `${norm}° ${facingZone.name} (${facingZone.sanskrit})`;
        const post = document.createTextNode(
          `, keep the Northeast & center light while anchoring heavier furnishings toward South and Southwest.`,
        );
        outFacingNote.appendChild(pre);
        outFacingNote.appendChild(strong);
        outFacingNote.appendChild(post);
      }
    };

    const onOrientationEvent = (ev: Event, isAbsolute: boolean) => {
      if (!liveActive) return;
      if (isAbsolute) sawAbsolute = true;
      else if (sawAbsolute) return;

      const heading = readHardwareHeading(ev as CompassOrientationEvent);
      if (heading === null) return;
      sawAnyReading = true;
      if (sensorTimeoutId) {
        clearTimeout(sensorTimeoutId);
        sensorTimeoutId = 0;
      }

      const rounded = Math.round(heading) % 360;
      controller?.setHeading(rounded);
      updateFacingReadout(rounded, 'Live');

      const facingZone = zoneForFacingDeg(rounded);
      if (facingZone && facingZone.id !== activeZone && activeZone !== 'CENTER') {
        renderReadout(facingZone.id);
        controller?.selectZone(facingZone.id, false);
      }
    };

    const handleAbsolute = (ev: Event) => onOrientationEvent(ev, true);
    const handleRelative = (ev: Event) => onOrientationEvent(ev, false);

    const stopLiveCompass = (noteUnavailable = false) => {
      liveActive = false;
      sawAbsolute = false;
      if (sensorTimeoutId) {
        clearTimeout(sensorTimeoutId);
        sensorTimeoutId = 0;
      }
      window.removeEventListener('deviceorientationabsolute', handleAbsolute);
      window.removeEventListener('deviceorientation', handleRelative);
      liveBtn?.setAttribute('aria-pressed', 'false');
      if (noteUnavailable && facingLabel) {
        facingLabel.textContent = `No sensor · ${currentDeg}° ${zoneForFacingDeg(currentDeg).shortLabel}`;
        window.setTimeout(() => {
          if (!liveActive) updateFacingReadout(currentDeg);
        }, 2600);
      } else {
        updateFacingReadout(currentDeg);
      }
    };

    const startLiveCompass = async () => {
      if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
        stopLiveCompass(true);
        return;
      }

      const ctor = window.DeviceOrientationEvent as unknown as CompassPermissionConstructor;
      if (typeof ctor?.requestPermission === 'function') {
        try {
          const res = await ctor.requestPermission();
          if (res !== 'granted') {
            stopLiveCompass(true);
            return;
          }
        } catch {
          stopLiveCompass(true);
          return;
        }
      }

      liveActive = true;
      sawAbsolute = false;
      sawAnyReading = false;
      liveBtn?.setAttribute('aria-pressed', 'true');
      if (facingLabel) facingLabel.textContent = 'Listening to compass…';

      window.addEventListener('deviceorientationabsolute', handleAbsolute);
      window.addEventListener('deviceorientation', handleRelative);

      sensorTimeoutId = window.setTimeout(() => {
        if (liveActive && !sawAnyReading) {
          stopLiveCompass(true);
        }
      }, 1400);
    };

    if (canvasMount && mountCompassModule) {
      try {
        controller = mountCompassModule.mountVaastuCompass3D({
          mount: canvasMount,
          initialZone: activeZone,
          initialHeading: currentDeg,
          onSelectZone(zoneId) {
            renderReadout(zoneId);
          },
          onChangeHeading(deg) {
            if (liveActive) stopLiveCompass(false);
            updateFacingReadout(deg);
          },
        });
      } catch {
        canvasMount.innerHTML =
          '<p class="vastu-fallback-msg">Interactive 3D view is unavailable on this browser; use the directional controls below to explore every Vaastu zone.</p>';
      }
    }

    for (const btn of zoneButtons) {
      btn.addEventListener('click', () => {
        const id = btn.dataset.zoneBtn as VaastuZoneId | undefined;
        if (!id) return;
        if (liveActive) stopLiveCompass(false);
        renderReadout(id);
        controller?.selectZone(id, id !== 'CENTER');
        if (id !== 'CENTER') {
          const z = VAASTU_ZONE_MAP[id];
          if (z) updateFacingReadout(z.angleDeg);
        }
      });
    }

    facingSlider?.addEventListener('input', () => {
      if (liveActive) stopLiveCompass(false);
      const deg = Number(facingSlider.value) || 0;
      controller?.setHeading(deg);
      updateFacingReadout(deg);
      const facingZone = zoneForFacingDeg(deg);
      if (facingZone) {
        renderReadout(facingZone.id);
        controller?.selectZone(facingZone.id, false);
      }
    });

    liveBtn?.addEventListener('click', () => {
      if (liveActive) stopLiveCompass(false);
      else void startLiveCompass();
    });

    flowToggle?.addEventListener('click', () => {
      const next = flowToggle.getAttribute('aria-pressed') !== 'true';
      flowToggle.setAttribute('aria-pressed', String(next));
      controller?.setShowFlows(next);
    });

    resetBtn?.addEventListener('click', () => {
      if (liveActive) stopLiveCompass(false);
      controller?.resetView();
      updateFacingReadout(0);
      controller?.setHeading(0);
      renderReadout('NE');
      controller?.selectZone('NE', false);
    });

    dockToggle?.addEventListener('click', () => {
      const expanded = dockToggle.getAttribute('aria-expanded') !== 'false';
      const next = !expanded;
      dockToggle.setAttribute('aria-expanded', String(next));
      dockToggle.textContent = next ? '▾ Hide Controls' : '▴ Show Controls';
      dockWrap?.toggleAttribute('data-collapsed', !next);
      if (dockBody) dockBody.hidden = !next;
    });

    window.addEventListener(
      'pagehide',
      () => {
        stopLiveCompass(false);
        controller?.dispose();
      },
      { once: true },
    );
  }
}
