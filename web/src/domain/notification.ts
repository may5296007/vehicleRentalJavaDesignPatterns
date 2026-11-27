// Mirror of com.vehiclerental.notification (Observer + Singleton patterns)
import { VEHICLES, type RentalRequest } from './model';
import type { ValidationReport } from './validation';

export type RentalObserver = (request: RentalRequest, report: ValidationReport) => void;

export interface BlacklistEntry {
  driverName: string;
  requestId: string;
  reasons: string[];
  at: Date;
}

export class BlacklistLog {
  private static instance: BlacklistLog | undefined;
  private readonly entries: BlacklistEntry[] = [];

  private constructor() {}

  static getInstance(): BlacklistLog {
    return (BlacklistLog.instance ??= new BlacklistLog());
  }

  readonly onDecision: RentalObserver = (request, report) => {
    if (request.status() !== 'REJECTED') return;
    this.entries.push({
      driverName: request.driverName,
      requestId: request.id,
      reasons: report.failures().map((f) => f.ruleName),
      at: new Date(),
    });
  };

  isBlacklisted(driverName: string) {
    const key = driverName.trim().toLowerCase();
    return this.entries.some((e) => e.driverName.toLowerCase() === key);
  }

  getEntries(): readonly BlacklistEntry[] {
    return [...this.entries];
  }
}

export function clientNotifier(channel: (message: string) => void): RentalObserver {
  return (request, report) => {
    const vehicle = VEHICLES[request.vehicleType].displayName;
    channel(
      request.status() === 'APPROVED'
        ? `Hi ${request.driverName}, your ${vehicle} rental for ${request.rentalDays} day(s) is approved!`
        : `Hi ${request.driverName}, your ${vehicle} rental was refused: ${report.failures().map((f) => f.message).join('; ')}`,
    );
  };
}
