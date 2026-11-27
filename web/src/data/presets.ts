import type { LicenseClass, VehicleType } from '../domain/model';
import type { RuleId } from './rules';

export interface RequestForm {
  name: string;
  age: number;
  license: LicenseClass;
  vehicle: VehicleType;
  days: number;
}

export interface Preset {
  label: string;
  form: RequestForm;
  /** Rule to plug in automatically when this scenario is picked. */
  enables?: RuleId;
}

export const PRESETS: Preset[] = [
  { label: '✅ Happy path', form: { name: 'Alex Martin', age: 28, license: 'CLASS_5', vehicle: 'SUV', days: 7 } },
  { label: '⛔ Too young + wrong licence', form: { name: 'Sam Roy', age: 19, license: 'CLASS_5', vehicle: 'TRUCK', days: 40 } },
  { label: '🔁 Sam tries again', form: { name: 'Sam Roy', age: 25, license: 'CLASS_3', vehicle: 'TRUCK', days: 3 } },
  { label: '🕵️ Flagged record', form: { name: 'Jordan Blake', age: 35, license: 'CLASS_5', vehicle: 'SEDAN', days: 2 }, enables: 'criminal' },
];

export const DEFAULT_FORM = PRESETS[0].form;
