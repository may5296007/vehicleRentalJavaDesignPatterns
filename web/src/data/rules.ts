import { BlacklistLog } from '../domain/notification';
import {
  BlacklistRule,
  CriminalRecordRule,
  LicenseClassRule,
  MinimumAgeRule,
  RentalDurationRule,
  type ValidationRule,
} from '../domain/validation';

export type RuleId = 'age' | 'license' | 'duration' | 'blacklist' | 'criminal';

export interface RuleDefinition {
  id: RuleId;
  className: string;
  description: string;
  rule: ValidationRule;
  enabledByDefault: boolean;
  /** Rules that were not part of the original exam and show how the system extends. */
  addedLater?: boolean;
}

export const FLAGGED_DRIVERS = ['Jordan Blake'];

export const RULES: RuleDefinition[] = [
  { id: 'age', className: 'MinimumAgeRule', description: 'Driver must be 21 or older', rule: new MinimumAgeRule(21), enabledByDefault: true },
  { id: 'license', className: 'LicenseClassRule', description: "Licence must cover the vehicle's class", rule: new LicenseClassRule(), enabledByDefault: true },
  { id: 'duration', className: 'RentalDurationRule', description: 'Between 1 and 30 days', rule: new RentalDurationRule(1, 30), enabledByDefault: true },
  { id: 'blacklist', className: 'BlacklistRule', description: 'Driver was never refused before', rule: new BlacklistRule(BlacklistLog.getInstance()), enabledByDefault: true },
  { id: 'criminal', className: 'CriminalRecordRule', description: `Checks records (flagged: ${FLAGGED_DRIVERS.join(', ')})`, rule: new CriminalRecordRule(FLAGGED_DRIVERS), enabledByDefault: false, addedLater: true },
];
