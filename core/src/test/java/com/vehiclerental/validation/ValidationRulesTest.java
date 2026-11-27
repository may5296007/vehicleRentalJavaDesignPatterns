package com.vehiclerental.validation;

import com.vehiclerental.model.LicenseClass;
import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.model.VehicleType;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ValidationRulesTest {

    private static RentalRequest request(String name, int age, LicenseClass license, VehicleType vehicle, int days) {
        return new RentalRequest(name, age, license, vehicle, days);
    }

    @ParameterizedTest
    @CsvSource({"20, false", "21, true", "65, true"})
    void minimumAge(int age, boolean expected) {
        var result = new MinimumAgeRule(21).validate(request("A", age, LicenseClass.CLASS_5, VehicleType.SEDAN, 3));
        assertEquals(expected, result.passed());
    }

    @ParameterizedTest
    @CsvSource({
            "CLASS_5, SEDAN, true",
            "CLASS_5, TRUCK, false",
            "CLASS_3, TRUCK, true",
            "CLASS_3, SUV,   true"
    })
    void licenseClass(LicenseClass license, VehicleType vehicle, boolean expected) {
        var result = new LicenseClassRule().validate(request("A", 30, license, vehicle, 3));
        assertEquals(expected, result.passed());
    }

    @ParameterizedTest
    @CsvSource({"0, false", "1, true", "30, true", "31, false"})
    void rentalDuration(int days, boolean expected) {
        var result = new RentalDurationRule(1, 30).validate(request("A", 30, LicenseClass.CLASS_5, VehicleType.SEDAN, days));
        assertEquals(expected, result.passed());
    }

    @Test
    void rentalDurationRejectsInvalidRange() {
        assertThrows(IllegalArgumentException.class, () -> new RentalDurationRule(10, 5));
    }

    @Test
    void criminalRecordIsCaseInsensitive() {
        var rule = new CriminalRecordRule(Set.of("Jordan Blake"));
        assertFalse(rule.validate(request("jordan BLAKE", 30, LicenseClass.CLASS_5, VehicleType.SEDAN, 3)).passed());
        assertTrue(rule.validate(request("Someone Else", 30, LicenseClass.CLASS_5, VehicleType.SEDAN, 3)).passed());
    }

    @Test
    void validatorRunsEveryRuleAndCanBeExtendedAtRuntime() {
        var validator = new RentalValidator()
                .addRule(new MinimumAgeRule(21))
                .addRule(new RentalDurationRule(1, 30));
        var young = request("Kid", 18, LicenseClass.CLASS_5, VehicleType.SEDAN, 60);

        ValidationReport report = validator.validate(young);
        assertFalse(report.approved());
        assertEquals(2, report.failures().size(), "every rule is evaluated, no short-circuit");

        ValidationRule alwaysFails = new ValidationRule() {
            public String name() { return "Custom"; }
            public ValidationResult validate(RentalRequest r) { return ValidationResult.fail(name(), "nope"); }
        };
        validator.addRule(alwaysFails);
        assertEquals(3, validator.validate(young).results().size());

        assertTrue(validator.removeRule(alwaysFails));
        assertEquals(2, validator.rules().size());
    }
}
