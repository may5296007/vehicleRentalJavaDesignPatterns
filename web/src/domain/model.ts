// Mirror of com.vehiclerental.model
import { PendingState, type RentalState, type RentalStatus } from './state';

export type LicenseClass = 'CLASS_5' | 'CLASS_3';

export const LICENSES: Record<LicenseClass, string> = {
  CLASS_5: 'Class 5 - Passenger vehicles',
  CLASS_3: 'Class 3 - Heavy trucks',
};

export function covers(held: LicenseClass, required: LicenseClass): boolean {
  return held === required || (held === 'CLASS_3' && required === 'CLASS_5');
}

export type VehicleType = 'SEDAN' | 'SUV' | 'VAN' | 'TRUCK';

export const VEHICLES: Record<VehicleType, { displayName: string; requiredLicense: LicenseClass }> = {
  SEDAN: { displayName: 'Sedan', requiredLicense: 'CLASS_5' },
  SUV: { displayName: 'SUV', requiredLicense: 'CLASS_5' },
  VAN: { displayName: 'Cargo van', requiredLicense: 'CLASS_5' },
  TRUCK: { displayName: 'Moving truck', requiredLicense: 'CLASS_3' },
};

export class RentalRequest {
  readonly id = crypto.randomUUID().slice(0, 8);
  private state: RentalState = PendingState.INSTANCE;

  constructor(
    readonly driverName: string,
    readonly driverAge: number,
    readonly licenseClass: LicenseClass,
    readonly vehicleType: VehicleType,
    readonly rentalDays: number,
  ) {
    if (!driverName.trim()) throw new Error('Driver name is required');
    this.driverName = driverName.trim();
  }

  approve() { this.state.approve(this); }
  reject() { this.state.reject(this); }
  transitionTo(next: RentalState) { this.state = next; }
  status(): RentalStatus { return this.state.status(); }
}
