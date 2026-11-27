package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;

public class RentalDurationRule implements ValidationRule {

    private final int minDays;
    private final int maxDays;

    public RentalDurationRule(int minDays, int maxDays) {
        if (minDays < 1 || maxDays < minDays) {
            throw new IllegalArgumentException("Invalid duration range: %d-%d".formatted(minDays, maxDays));
        }
        this.minDays = minDays;
        this.maxDays = maxDays;
    }

    @Override
    public String name() {
        return "Rental duration";
    }

    @Override
    public ValidationResult validate(RentalRequest request) {
        int days = request.rentalDays();
        return days >= minDays && days <= maxDays
                ? ValidationResult.pass(name(), "%d day(s) is within %d-%d".formatted(days, minDays, maxDays))
                : ValidationResult.fail(name(), "%d day(s) is outside the allowed %d-%d".formatted(days, minDays, maxDays));
    }
}
