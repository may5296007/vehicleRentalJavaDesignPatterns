// Mirror of com.vehiclerental.state (State pattern)
import type { RentalRequest } from './model';

export type RentalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export class IllegalStateTransitionException extends Error {
  constructor(readonly from: RentalStatus, readonly to: RentalStatus) {
    super(`Cannot move a rental request from ${from} to ${to}`);
    this.name = 'IllegalStateTransitionException';
  }
}

export interface RentalState {
  approve(request: RentalRequest): void;
  reject(request: RentalRequest): void;
  status(): RentalStatus;
}

export class PendingState implements RentalState {
  static readonly INSTANCE = new PendingState();
  private constructor() {}
  approve(request: RentalRequest) { request.transitionTo(ApprovedState.INSTANCE); }
  reject(request: RentalRequest) { request.transitionTo(RejectedState.INSTANCE); }
  status(): RentalStatus { return 'PENDING'; }
}

export class ApprovedState implements RentalState {
  static readonly INSTANCE = new ApprovedState();
  private constructor() {}
  approve(): void { throw new IllegalStateTransitionException(this.status(), 'APPROVED'); }
  reject(): void { throw new IllegalStateTransitionException(this.status(), 'REJECTED'); }
  status(): RentalStatus { return 'APPROVED'; }
}

export class RejectedState implements RentalState {
  static readonly INSTANCE = new RejectedState();
  private constructor() {}
  approve(): void { throw new IllegalStateTransitionException(this.status(), 'APPROVED'); }
  reject(): void { throw new IllegalStateTransitionException(this.status(), 'REJECTED'); }
  status(): RentalStatus { return 'REJECTED'; }
}
