export const SECTORS = {
  HOSPITAL: 'Medical',
  HOTEL: 'HoReCa',
  SUPERMARKET: 'Retail',
  CORPORATE: 'Corporate'
};

export const COLOR_MAP = {
  [SECTORS.HOSPITAL]: '#ef4444', // Red
  [SECTORS.HOTEL]: '#f59e0b',    // Amber
  [SECTORS.SUPERMARKET]: '#10b981', // Emerald
  [SECTORS.CORPORATE]: '#3b82f6'  // Blue
};

export const SALES_REPS = [
  { id: 'musa-01', name: 'Musa Kato' },
  { id: 'bob-02', name: 'Bob Nkunda' },
  { id: 'alice-03', name: 'Alice Namuli' },
  { id: 'john-04', name: 'John Doe' }
];

export const ZONES = [
  { id: 'core-urban', name: 'Core Urban (Kampala)' },
  { id: 'north', name: 'Northern Zone' },
  { id: 'south', name: 'Southern Zone' },
  { id: 'east', name: 'Eastern Periphery' },
  { id: 'west', name: 'Western Corridor' }
];

// Kampala District Boundary (approximate polygon)
export const KAMPALA_BOUNDARY = [
  [0.4247, 32.5247],
  [0.4247, 32.6747],
  [0.2247, 32.6747],
  [0.2247, 32.5247],
  [0.4247, 32.5247]
];

// Real client outlets
const REAL_CLIENTS = [
  {
    id: 'WAV-001',
    name: 'Uganda Airlines - Entebbe',
    gps: [0.0424, 32.4435], // Entebbe Airport coordinates
    sector: SECTORS.CORPORATE,
    monthlyTarget: 8000000,
    currentSales: 6500000,
    assignedRep: 'Musa Kato',
    zone: 'Southern Zone'
  },
  {
    id: 'WAV-002',
    name: 'CIPL Chemicals - Luzira',
    gps: [0.2967, 32.6394], // Luzira coordinates
    sector: SECTORS.CORPORATE,
    monthlyTarget: 5500000,
    currentSales: 4800000,
    assignedRep: 'Alice Namuli',
    zone: 'Eastern Periphery'
  }
];

// Helper to generate randomish points around Kampala
const generateOutlets = (count) => {
  const outlets = [];
  const sectors = Object.values(SECTORS);
  const kampalaLat = 0.3136;
  const kampalaLng = 32.5811;

  for (let i = 1; i <= count; i++) {
    const angle = Math.random() * Math.PI * 2;
    // Max radius ~0.4 degrees (~45km) for variety
    const radius = Math.random() * 0.4;
    const lat = kampalaLat + Math.cos(angle) * radius;
    const lng = kampalaLng + Math.sin(angle) * radius;

    const sector = sectors[Math.floor(Math.random() * sectors.length)];
    const monthlyTarget = Math.floor(Math.random() * 5000000) + 1000000;
    const currentSales = Math.floor(Math.random() * monthlyTarget * 1.2);
    const assignedRep = SALES_REPS[Math.floor(Math.random() * SALES_REPS.length)].name;

    outlets.push({
      id: `WAV-${String(i + 2).padStart(3, '0')}`,
      name: `${sector} Outlet #${i}`,
      gps: [lat, lng],
      sector,
      monthlyTarget,
      currentSales,
      assignedRep,
      zone: ZONES[Math.floor(Math.random() * ZONES.length)].name
    });
  }
  return outlets;
};

export const MOCK_OUTLETS = [...REAL_CLIENTS, ...generateOutlets(38)];
