package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;

/**
 * <b>Strategy pattern</b> - one interchangeable business rule used to validate a rental request.
 *
 * <p>New rules (criminal record check, insurance check, ...) are added by writing a new class
 * and registering it with {@link RentalValidator#addRule(ValidationRule)}. No existing code
 * changes, which is the Open/Closed principle in practice.
 */
public interface ValidationRule {

    /** Short human-readable rule name, e.g. "Minimum age". */
    String name();

    ValidationResult validate(RentalRequest request);
}
