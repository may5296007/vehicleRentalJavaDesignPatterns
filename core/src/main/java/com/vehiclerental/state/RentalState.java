package com.vehiclerental.state;

import com.vehiclerental.model.RentalRequest;

/**
 * <b>State pattern</b> - each lifecycle stage of a {@link RentalRequest} is its own class.
 *
 * <p>Allowed transitions:
 * <pre>
 *   PENDING --approve()--> APPROVED
 *   PENDING --reject()---> REJECTED
 * </pre>
 * Any other transition throws {@link IllegalStateTransitionException}.
 */
public interface RentalState {

    void approve(RentalRequest request);

    void reject(RentalRequest request);

    RentalStatus status();
}
