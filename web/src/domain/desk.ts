// Mirror of com.vehiclerental.RentalDesk
import type { RentalRequest } from './model';
import type { RentalObserver } from './notification';
import { IllegalStateTransitionException } from './state';
import type { RentalValidator, ValidationReport } from './validation';

export class RentalDesk {
  private readonly observers: RentalObserver[] = [];

  constructor(private readonly validator: RentalValidator) {}

  subscribe(observer: RentalObserver) { this.observers.push(observer); }

  submit(request: RentalRequest): ValidationReport {
    if (request.status() !== 'PENDING') {
      throw new IllegalStateTransitionException(request.status(), 'PENDING');
    }
    const report = this.validator.validate(request);
    if (report.approved()) request.approve();
    else request.reject();

    this.observers.forEach((observer) => observer(request, report));
    return report;
  }
}
