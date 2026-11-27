package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Runs every registered {@link ValidationRule} against a request.
 *
 * <p>Rules can be added or removed at runtime, so the agency owner can change the policy
 * without touching this class. Every rule is evaluated (no short-circuit) so the customer
 * receives the complete list of reasons when a request is refused.
 */
public class RentalValidator {

    private final List<ValidationRule> rules = new CopyOnWriteArrayList<>();

    public RentalValidator addRule(ValidationRule rule) {
        rules.add(rule);
        return this;
    }

    public boolean removeRule(ValidationRule rule) {
        return rules.remove(rule);
    }

    public List<ValidationRule> rules() {
        return List.copyOf(rules);
    }

    public ValidationReport validate(RentalRequest request) {
        return new ValidationReport(rules.stream().map(rule -> rule.validate(request)).toList());
    }
}
