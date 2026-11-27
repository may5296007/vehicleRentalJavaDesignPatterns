package com.vehiclerental.state;

import com.vehiclerental.model.RentalRequest;

/** Terminal state: a rejected request can no longer change. */
public final class RejectedState implements RentalState {

    public static final RejectedState INSTANCE = new RejectedState();

    private RejectedState() {
    }

    @Override
    public void approve(RentalRequest request) {
        throw new IllegalStateTransitionException(status(), RentalStatus.APPROVED);
    }

    @Override
    public void reject(RentalRequest request) {
        throw new IllegalStateTransitionException(status(), RentalStatus.REJECTED);
    }

    @Override
    public RentalStatus status() {
        return RentalStatus.REJECTED;
    }
}
