package com.vehiclerental;

import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.notification.RentalObserver;
import com.vehiclerental.state.IllegalStateTransitionException;
import com.vehiclerental.state.RentalStatus;
import com.vehiclerental.validation.RentalValidator;
import com.vehiclerental.validation.ValidationReport;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Entry point of the domain - the agency's front desk.
 *
 * <p>It wires the three patterns together without knowing any concrete rule or observer:
 * <ol>
 *   <li>the {@link RentalValidator} runs every <i>strategy</i>,</li>
 *   <li>the request's <i>state</i> moves to APPROVED or REJECTED,</li>
 *   <li>every subscribed <i>observer</i> is notified.</li>
 * </ol>
 */
public class RentalDesk {

    private final RentalValidator validator;
    private final List<RentalObserver> observers = new CopyOnWriteArrayList<>();

    public RentalDesk(RentalValidator validator) {
        this.validator = validator;
    }

    public void subscribe(RentalObserver observer) {
        observers.add(observer);
    }

    public void unsubscribe(RentalObserver observer) {
        observers.remove(observer);
    }

    public ValidationReport submit(RentalRequest request) {
        if (request.status() != RentalStatus.PENDING) {
            throw new IllegalStateTransitionException(request.status(), RentalStatus.PENDING);
        }

        ValidationReport report = validator.validate(request);
        if (report.approved()) {
            request.approve();
        } else {
            request.reject();
        }

        observers.forEach(observer -> observer.onDecision(request, report));
        return report;
    }
}
