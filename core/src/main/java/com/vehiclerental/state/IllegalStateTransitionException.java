package com.vehiclerental.state;

/** Thrown when a request is asked to move to a state that its current state does not allow. */
public class IllegalStateTransitionException extends IllegalStateException {

    private final RentalStatus from;
    private final RentalStatus to;

    public IllegalStateTransitionException(RentalStatus from, RentalStatus to) {
        super("Cannot move a rental request from %s to %s".formatted(from, to));
        this.from = from;
        this.to = to;
    }

    public RentalStatus from() {
        return from;
    }

    public RentalStatus to() {
        return to;
    }
}
