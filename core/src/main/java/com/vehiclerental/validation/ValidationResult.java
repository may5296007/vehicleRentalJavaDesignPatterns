package com.vehiclerental.validation;

/** Outcome of a single {@link ValidationRule}. */
public record ValidationResult(String ruleName, boolean passed, String message) {

    public static ValidationResult pass(String ruleName, String message) {
        return new ValidationResult(ruleName, true, message);
    }

    public static ValidationResult fail(String ruleName, String message) {
        return new ValidationResult(ruleName, false, message);
    }
}
