package com.vehiclerental.notification;

import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.state.RentalStatus;
import com.vehiclerental.validation.ValidationReport;
import com.vehiclerental.validation.ValidationResult;

import java.util.function.Consumer;
import java.util.stream.Collectors;

/** Tells the customer whether their request was approved, and why not if it was refused. */
public class ClientNotifier implements RentalObserver {

    private final Consumer<String> channel;

    /** @param channel where messages go: console, email gateway, SMS... */
    public ClientNotifier(Consumer<String> channel) {
        this.channel = channel;
    }

    @Override
    public void onDecision(RentalRequest request, ValidationReport report) {
        String vehicle = request.vehicleType().displayName();
        String message = request.status() == RentalStatus.APPROVED
                ? "Hi %s, your %s rental for %d day(s) is approved!"
                        .formatted(request.driverName(), vehicle, request.rentalDays())
                : "Hi %s, your %s rental was refused: %s"
                        .formatted(request.driverName(), vehicle, report.failures().stream()
                                .map(ValidationResult::message)
                                .collect(Collectors.joining("; ")));
        channel.accept(message);
    }
}
