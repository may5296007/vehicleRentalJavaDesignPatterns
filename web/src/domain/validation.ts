// Mirror of com.vehiclerental.validation (Strategy pattern)
import { covers, VEHICLES, type RentalRequest } from './model';
import type { BlacklistLog } from './notification';

export interface ValidationResult {
  ruleName: string;
  passed: boolean;
  message: string;
}

export interface ValidationRule {
  name(): string;
  validate(request: RentalRequest): ValidationResult;
}

export class ValidationReport {
  constructor(readonly results: readonly ValidationResult[]) {}
  approved() { return this.results.every((r) => r.passed); }
  failures() { return this.results.filter((r) => !r.passed); }
}

export class RentalValidator {
  private rules: ValidationRule[] = [];

  addRule(rule: ValidationRule) { this.rules.push(rule); return this; }
  removeRule(rule: ValidationRule) {
    const before = this.rules.length;
    this.rules = this.rules.filter((r) => r !== rule);
    return this.rules.length < before;
  }
  getRules(): readonly ValidationRule[] { return [...this.rules]; }
  validate(request: RentalRequest) {
    return new ValidationReport(this.rules.map((rule) => rule.validate(request)));
  }
}

const result = (ruleName: string, passed: boolean, message: string): ValidationResult => ({ ruleName, passed, message });

export class MinimumAgeRule implements ValidationRule {
  constructor(readonly minimumAge: number) {}
  name() { return 'Minimum age'; }
  validate(r: RentalRequest) {
    return r.driverAge >= this.minimumAge
      ? result(this.name(), true, `Driver is ${r.driverAge} (minimum ${this.minimumAge})`)
      : result(this.name(), false, `Driver is ${r.driverAge}, must be at least ${this.minimumAge}`);
  }
}

export class LicenseClassRule implements ValidationRule {
  name() { return 'Licence class'; }
  validate(r: RentalRequest) {
    const vehicle = VEHICLES[r.vehicleType];
    return covers(r.licenseClass, vehicle.requiredLicense)
      ? result(this.name(), true, `${r.licenseClass} allows a ${vehicle.displayName}`)
      : result(this.name(), false, `${vehicle.displayName} requires ${vehicle.requiredLicense}, driver holds ${r.licenseClass}`);
  }
}

export class RentalDurationRule implements ValidationRule {
  constructor(readonly minDays: number, readonly maxDays: number) {}
  name() { return 'Rental duration'; }
  validate(r: RentalRequest) {
    const ok = r.rentalDays >= this.minDays && r.rentalDays <= this.maxDays;
    return ok
      ? result(this.name(), true, `${r.rentalDays} day(s) is within ${this.minDays}-${this.maxDays}`)
      : result(this.name(), false, `${r.rentalDays} day(s) is outside the allowed ${this.minDays}-${this.maxDays}`);
  }
}

export class BlacklistRule implements ValidationRule {
  constructor(private readonly blacklist: BlacklistLog) {}
  name() { return 'Blacklist'; }
  validate(r: RentalRequest) {
    return this.blacklist.isBlacklisted(r.driverName)
      ? result(this.name(), false, `${r.driverName} was refused previously`)
      : result(this.name(), true, 'Not on the blacklist');
  }
}

export class CriminalRecordRule implements ValidationRule {
  private readonly flagged: Set<string>;
  constructor(flaggedDrivers: string[]) {
    this.flagged = new Set(flaggedDrivers.map((n) => n.trim().toLowerCase()));
  }
  name() { return 'Criminal record'; }
  validate(r: RentalRequest) {
    return this.flagged.has(r.driverName.toLowerCase())
      ? result(this.name(), false, `${r.driverName} has a flagged driving record`)
      : result(this.name(), true, 'No record found');
  }
}
