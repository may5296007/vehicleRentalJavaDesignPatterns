package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;

import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Example of a rule added after the system was built (the exam's "criminal record" scenario).
 * The record source is injected, so it could be swapped for a real API client later.
 */
public class CriminalRecordRule implements ValidationRule {

    private final Set<String> flaggedDrivers;

    public CriminalRecordRule(Set<String> flaggedDrivers) {
        this.flaggedDrivers = flaggedDrivers.stream()
                .map(n -> n.trim().toLowerCase(Locale.ROOT))
                .collect(Collectors.toUnmodifiableSet());
    }

    @Override
    public String name() {
        return "Criminal record";
    }

    @Override
    public ValidationResult validate(RentalRequest request) {
        boolean flagged = flaggedDrivers.contains(request.driverName().toLowerCase(Locale.ROOT));
        return flagged
                ? ValidationResult.fail(name(), "%s has a flagged driving record".formatted(request.driverName()))
                : ValidationResult.pass(name(), "No record found");
    }
}
