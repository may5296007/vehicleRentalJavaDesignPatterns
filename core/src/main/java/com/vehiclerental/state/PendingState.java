package com.vehiclerental.state;

import com.vehiclerental.model.RentalRequest;

/** Initial state: the only state from which a request can be approved or rejected. */
public final class PendingState implements RentalState {

    /** States hold no data, so a single shared instance is enough. */
    public static final PendingState INSTANCE = new PendingState();

    private PendingState() {
    }

    @Override
    public void approve(RentalRequest request) {
        request.transitionTo(ApprovedState.INSTANCE);
    }

    @Override
    public void reject(RentalRequest request) {
        request.transitionTo(RejectedState.INSTANCE);
    }

    @Override
    public RentalStatus status() {
        return RentalStatus.PENDING;
    }
}
