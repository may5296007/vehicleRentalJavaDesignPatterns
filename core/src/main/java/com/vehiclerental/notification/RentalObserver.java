package com.vehiclerental.notification;

import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.validation.ValidationReport;

/**
 * <b>Observer pattern</b> - anything that wants to react to a rental decision
 * (email the customer, write an audit log, update analytics...) implements this interface
 * and subscribes to the {@link com.vehiclerental.RentalDesk}.
 */
@FunctionalInterface
public interface RentalObserver {

    void onDecision(RentalRequest request, ValidationReport report);
}
