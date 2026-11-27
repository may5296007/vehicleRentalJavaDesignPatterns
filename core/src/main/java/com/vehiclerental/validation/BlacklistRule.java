package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.notification.BlacklistLog;

/** Refuses drivers who already appear in the agency-wide {@link BlacklistLog}. */
public class BlacklistRule implements ValidationRule {

    private final BlacklistLog blacklist;

    public BlacklistRule(BlacklistLog blacklist) {
        this.blacklist = blacklist;
    }

    @Override
    public String name() {
        return "Blacklist";
    }

    @Override
    public ValidationResult validate(RentalRequest request) {
        return blacklist.isBlacklisted(request.driverName())
                ? ValidationResult.fail(name(), "%s was refused previously".formatted(request.driverName()))
                : ValidationResult.pass(name(), "Not on the blacklist");
    }
}
