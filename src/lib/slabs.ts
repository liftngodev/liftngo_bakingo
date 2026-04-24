export interface Slab {
  from: number;
  to: number;
  rate: number;
}

export interface FarePart {
  label: string;
  km: number;
  rate: number;
  cost: number;
}

export const DEFAULT_SLABS_3W: Slab[] = [
  { from: 0,  to: 3,   rate: 100 },
  { from: 3,  to: 10,  rate: 66  },
  { from: 10, to: 15,  rate: 45  },
  { from: 15, to: 20,  rate: 35  },
  { from: 20, to: 25,  rate: 20  },
  { from: 25, to: 999, rate: 16  },
];

export const DEFAULT_SLABS_4W: Slab[] = [
  { from: 0,  to: 3,   rate: 130 },
  { from: 3,  to: 10,  rate: 90  },
  { from: 10, to: 15,  rate: 62  },
  { from: 15, to: 20,  rate: 48  },
  { from: 20, to: 25,  rate: 30  },
  { from: 25, to: 999, rate: 22  },
];

export const MIN_FARE_3W = 150;
export const MIN_FARE_4W = 250;

export const MARKET_3W = [
  { label: '0–3 km',   min: 80,  max: 120 },
  { label: '3–10 km',  min: 55,  max: 80  },
  { label: '10–15 km', min: 35,  max: 55  },
  { label: '15–20 km', min: 25,  max: 40  },
  { label: '20–25 km', min: 18,  max: 28  },
  { label: '25+ km',   min: 12,  max: 22  },
];

export const MARKET_4W = [
  { label: '0–3 km',   min: 110, max: 160 },
  { label: '3–10 km',  min: 75,  max: 110 },
  { label: '10–15 km', min: 50,  max: 75  },
  { label: '15–20 km', min: 35,  max: 55  },
  { label: '20–25 km', min: 25,  max: 38  },
  { label: '25+ km',   min: 18,  max: 30  },
];

export function calcFare(slabs: Slab[], km: number): FarePart[] {
  const parts: FarePart[] = [];
  let remaining = km;
  for (const s of slabs) {
    if (remaining <= 0) break;
    const segLen = s.to === 999 ? remaining : Math.min(remaining, s.to - s.from);
    if (segLen <= 0) continue;
    parts.push({
      label: s.to === 999 ? `${s.from}+ km` : `${s.from}–${s.to} km`,
      km: segLen,
      rate: s.rate,
      cost: segLen * s.rate,
    });
    remaining -= segLen;
  }
  return parts;
}

export function totalFare(slabs: Slab[], km: number, loadingCharge: number, minFare: number): number {
  const parts = calcFare(slabs, km);
  const sub = parts.reduce((a, b) => a + b.cost, 0) + loadingCharge;
  return Math.max(sub, minFare);
}

export const SLAB_COLORS = ['#3B82F6','#10B981','#84CC16','#F59E0B','#F97316','#8B5CF6'];
