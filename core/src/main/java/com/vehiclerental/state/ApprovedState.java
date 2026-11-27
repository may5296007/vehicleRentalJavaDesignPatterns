package com.vehiclerental.state;

import com.vehiclerental.model.RentalRequest;

/** Terminal state: an approved request can no longer change. */
public final class ApprovedState implements RentalState {

    public static final ApprovedState INSTANCE = new ApprovedState();

    private ApprovedState() {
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
        return RentalStatus.APPROVED;
    }
}
