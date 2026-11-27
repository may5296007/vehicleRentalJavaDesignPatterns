package com.vehiclerental.validation;

import com.vehiclerental.model.RentalRequest;

public class MinimumAgeRule implements ValidationRule {

    private final int minimumAge;

    public MinimumAgeRule(int minimumAge) {
        this.minimumAge = minimumAge;
    }

    @Override
    public String name() {
        return "Minimum age";
    }

    @Override
    public ValidationResult validate(RentalRequest request) {
        int age = request.driverAge();
        return age >= minimumAge
                ? ValidationResult.pass(name(), "Driver is %d (minimum %d)".formatted(age, minimumAge))
                : ValidationResult.fail(name(), "Driver is %d, must be at least %d".formatted(age, minimumAge));
    }
}
