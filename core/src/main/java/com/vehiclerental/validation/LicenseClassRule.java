package com.vehiclerental.validation;

import com.vehiclerental.model.LicenseClass;
import com.vehiclerental.model.RentalRequest;

public class LicenseClassRule implements ValidationRule {

    @Override
    public String name() {
        return "Licence class";
    }

    @Override
    public ValidationResult validate(RentalRequest request) {
        LicenseClass required = request.vehicleType().requiredLicense();
        LicenseClass held = request.licenseClass();
        return held.covers(required)
                ? ValidationResult.pass(name(), "%s allows a %s".formatted(held, request.vehicleType().displayName()))
                : ValidationResult.fail(name(), "%s requires %s, driver holds %s"
                        .formatted(request.vehicleType().displayName(), required, held));
    }
}
