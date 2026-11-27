package com.vehiclerental.validation;

import java.util.List;

/** Aggregated outcome of every rule applied to a request. */
public record ValidationReport(List<ValidationResult> results) {

    public ValidationReport {
        results = List.copyOf(results);
    }

    public boolean approved() {
        return results.stream().allMatch(ValidationResult::passed);
    }

    public List<ValidationResult> failures() {
        return results.stream().filter(r -> !r.passed()).toList();
    }
}
