export type VaastuZoneId = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW' | 'CENTER';

export interface VaastuZone {
  id: VaastuZoneId;
  shortLabel: string;
  name: string;
  sanskrit: string;
  angleDeg: number;
  rangeLabel: string;
  element: string;
  quality: string;
  hex: string;
  accentHex: string;
  flowRole: string;
  energySummary: string;
  idealUses: string[];
  balanceTips: string;
}

export const VAASTU_ZONES: VaastuZone[] = [
  {
    id: 'NE',
    shortLabel: 'NE',
    name: 'Northeast',
    sanskrit: 'Ishanya',
    angleDeg: 45,
    rangeLabel: '22.5° – 67.5°',
    element: 'Water & Ether (Jal + Akasha)',
    quality: 'Clarity · Pranic Entry',
    hex: '#4f9a94',
    accentHex: '#7ad0c8',
    flowRole: 'Primary cosmic & morning solar intake',
    energySummary:
      'Vaastu treats Ishanya as the quiet intake threshold where cool morning sunlight and uplifting Pranic energy enter the property before flowing inward toward the Brahmasthan.',
    idealUses: [
      'Meditation or prayer corner',
      'Quiet reading study',
      'Main entrance or open porch',
      'Clean drinking-water vessel',
    ],
    balanceTips:
      'Keep this corner uncluttered, bright, and visually light. Pale ivory, soft cream, or gentle aqua tones help preserve an open, restorative feel.',
  },
  {
    id: 'E',
    shortLabel: 'E',
    name: 'East',
    sanskrit: 'Indra',
    angleDeg: 90,
    rangeLabel: '67.5° – 112.5°',
    element: 'Air & Solar Light (Vayu + Surya)',
    quality: 'Vitality · Fresh Starts',
    hex: '#d99a38',
    accentHex: '#f2c166',
    flowRole: 'Morning warmth & social openness',
    energySummary:
      'Governed by the rising sun, the East corridor channels gentle morning warmth and fresh airflow into active daytime living areas without harsh afternoon heat.',
    idealUses: [
      'Morning living room or veranda',
      'Study desk facing East',
      'Main door or balcony',
      'Indoor leafy plants',
    ],
    balanceTips:
      'Allow natural daylight through sheer curtains in the morning and avoid blocking windows with tall, heavy storage cabinets.',
  },
  {
    id: 'SE',
    shortLabel: 'SE',
    name: 'Southeast',
    sanskrit: 'Agni',
    angleDeg: 135,
    rangeLabel: '112.5° – 157.5°',
    element: 'Fire (Agni)',
    quality: 'Transformation · Warmth',
    hex: '#c8532f',
    accentHex: '#ef7b56',
    flowRole: 'Active metabolic & thermal zone',
    energySummary:
      'The Agni kon anchors heat, nourishment, and decisive momentum. Aligning cooking and electrical appliances here harmonizes fire energy rather than scattering it across cool water zones.',
    idealUses: [
      'Kitchen & cooking hob (facing East)',
      'Electrical panels & inverter',
      'Warm dining nook',
      'Warm terracotta or copper accents',
    ],
    balanceTips:
      'Keep fire and water separated where possible—avoid placing large open water storage right beside the stove, and maintain crisp ventilation.',
  },
  {
    id: 'S',
    shortLabel: 'S',
    name: 'South',
    sanskrit: 'Yama',
    angleDeg: 180,
    rangeLabel: '157.5° – 202.5°',
    element: 'Earth & Heat (Prithvi)',
    quality: 'Grounding · Discipline',
    hex: '#a54a30',
    accentHex: '#d46b4b',
    flowRole: 'Contained momentum & steady boundaries',
    energySummary:
      'The South receives sustained midday and afternoon solar load. In Vaastu, enclosing or grounding this edge with heavier furnishings retains warmth and prevents gathered energy from draining out.',
    idealUses: [
      'Bedrooms (headboard facing South)',
      'Heavy storage & bookshelves',
      'Structured study or archive',
      'Grounded earth-toned decor',
    ],
    balanceTips:
      'Use breathable blackout or linen drapes to soften harsh afternoon glare, and keep major weight anchored cleanly along the southern wall.',
  },
  {
    id: 'SW',
    shortLabel: 'SW',
    name: 'Southwest',
    sanskrit: 'Nairutya',
    angleDeg: 225,
    rangeLabel: '202.5° – 247.5°',
    element: 'Earth (Prithvi)',
    quality: 'Stability · Anchor',
    hex: '#8e6b3e',
    accentHex: '#c49b63',
    flowRole: 'Energy retention & structural anchor',
    energySummary:
      'The Pranic current flowing from Northeast settles and grounds in Nairutya. Keeping this quadrant settled, dense, and steady helps foster emotional security and long-term continuity.',
    idealUses: [
      'Primary bedroom',
      'Wardrobes, safe, or family records',
      'Senior decision-maker desk',
      'Solid timber or brass pieces',
    ],
    balanceTips:
      'This is the ideal place for your heaviest wardrobes or grounded wooden furniture. Avoid wide, permanently open water features in this corner.',
  },
  {
    id: 'W',
    shortLabel: 'W',
    name: 'West',
    sanskrit: 'Varuna',
    angleDeg: 270,
    rangeLabel: '247.5° – 292.5°',
    element: 'Space & Water (Varuna)',
    quality: 'Reflection · Harvest',
    hex: '#506482',
    accentHex: '#7d97bd',
    flowRole: 'Evening settling & productive balance',
    energySummary:
      'Associated with dusk and consolidation, the West balances daytime output with calm evening reflection, making it supportive for unhurried dining, study, and steady routines.',
    idealUses: [
      'Dining area or family room',
      'Children’s study room',
      'Evening lounge seating',
      'Slate, ivory, or soft blue accents',
    ],
    balanceTips:
      'Balance afternoon western sunlight with warm timber tones or indoor greenery so rooms stay comfortable toward evening.',
  },
  {
    id: 'NW',
    shortLabel: 'NW',
    name: 'Northwest',
    sanskrit: 'Vayu',
    angleDeg: 315,
    rangeLabel: '292.5° – 337.5°',
    element: 'Air (Vayu)',
    quality: 'Movement · Circulation',
    hex: '#6f877d',
    accentHex: '#9bb8ac',
    flowRole: 'Dynamic airflow & transitions',
    energySummary:
      'Ruled by Vayu (wind), the Northwest keeps energy in gentle motion—supporting hospitality, short stays, ventilation, and smooth transitions without stagnation.',
    idealUses: [
      'Guest bedroom',
      'Living seating for visitors',
      'Cross-ventilation windows',
      'Finished goods or travel gear',
    ],
    balanceTips:
      'Keep air circulating regularly here. If used as a guest room or transit hallway, light neutral colors keep the atmosphere welcoming.',
  },
  {
    id: 'N',
    shortLabel: 'N',
    name: 'North',
    sanskrit: 'Kubera',
    angleDeg: 0,
    rangeLabel: '337.5° – 22.5°',
    element: 'Water (Jal)',
    quality: 'Prosperity · Flow',
    hex: '#2f7285',
    accentHex: '#5ca9bf',
    flowRole: 'Cool geomagnetic & opportunity current',
    energySummary:
      'Aligned with Earth’s magnetic north pole and diffuse shadow-free light, the North governs steady opportunity, financial clarity, and calm intellectual focus.',
    idealUses: [
      'Work desk or studio facing North',
      'Main entrance or foyer',
      'Accounts, ledger, or treasury drawer',
      'Open, well-lit window bay',
    ],
    balanceTips:
      'Keep the northern perimeter clear of heavy clutter so cool indirect light and circulation move smoothly toward the center.',
  },
  {
    id: 'CENTER',
    shortLabel: 'Center',
    name: 'Brahmasthan',
    sanskrit: 'Akasha (Core)',
    angleDeg: 0,
    rangeLabel: 'Central 3×3 Core',
    element: 'Ether / Space (Akasha)',
    quality: 'Openness · Synthesis',
    hex: '#d2a648',
    accentHex: '#f0cf7b',
    flowRole: 'Convergence & distribution hub',
    energySummary:
      'The Brahmasthan is the quiet architectural heart of the Vaastu Purusha Mandala where currents from all eight directions meet and circulate seamlessly across every room.',
    idealUses: [
      'Open courtyard or clear hallway',
      'Uncluttered living floor space',
      'Natural overhead skylight or soft lamp',
      'Calm circulation path',
    ],
    balanceTips:
      'Protect openness at the center of your home or flat—even moving a heavy central coffee table aside restores visual breath and natural flow.',
  },
];

export const VAASTU_ZONE_MAP: Record<VaastuZoneId, VaastuZone> = Object.fromEntries(
  VAASTU_ZONES.map((z) => [z.id, z]),
) as Record<VaastuZoneId, VaastuZone>;

/** Given a floor-plan facing rotation (degrees clockwise from True North), identify which Vaastu zone sits at the entrance side (bottom/front of plan). */
export function zoneForFacingDeg(deg: number): VaastuZone {
  const norm = ((deg % 360) + 360) % 360;
  const dirs: VaastuZoneId[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(norm / 45) % 8;
  return VAASTU_ZONE_MAP[dirs[idx]];
}
