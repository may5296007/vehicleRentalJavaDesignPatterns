import type { VehicleType } from '../domain/model';

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'icon',
  'aria-hidden': true,
};

export const CarIcon = () => (
  <svg {...base}>
    <path d="M5 16.5V11l2-5h10l2 5v5.5M5 16.5h14M5 16.5v2M19 16.5v2M7.5 13.5h.01M16.5 13.5h.01M5 11h14" />
  </svg>
);

export const GitHubIcon = () => (
  <svg {...base} stroke="none" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);

const VEHICLE_PATHS: Record<VehicleType, string> = {
  SEDAN: 'M2 15.5v-3l2.5-.8 3-3.7h7l3.5 3.7 4 .8v3H2ZM7 15.5a2 2 0 1 0 0 .1M17 15.5a2 2 0 1 0 0 .1',
  SUV: 'M2 16v-4.5l2-.5 2-4h10l3 4 3 .5V16H2ZM2 11h20M7 16a2 2 0 1 0 0 .1M17 16a2 2 0 1 0 0 .1',
  VAN: 'M2 16V7h13l4 4 3 1v4H2ZM15 7v5h7M7 16a2 2 0 1 0 0 .1M17 16a2 2 0 1 0 0 .1',
  TRUCK: 'M1 16V5h13v11M14 9h4l4 4v3h-8M5 16a2 2 0 1 0 0 .1M18 16a2 2 0 1 0 0 .1M1 16h3M7 16h8',
};

export const VehicleIcon = ({ type }: { type: VehicleType }) => (
  <svg {...base} className="icon icon-lg">
    <path d={VEHICLE_PATHS[type]} />
  </svg>
);

export const CheckIcon = () => (
  <svg {...base} strokeWidth={2.4}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

export const CrossIcon = () => (
  <svg {...base} strokeWidth={2.4}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
