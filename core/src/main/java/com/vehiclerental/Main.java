package com.vehiclerental;

import com.vehiclerental.model.LicenseClass;
import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.model.VehicleType;
import com.vehiclerental.notification.BlacklistLog;
import com.vehiclerental.notification.ClientNotifier;
import com.vehiclerental.state.IllegalStateTransitionException;
import com.vehiclerental.validation.BlacklistRule;
import com.vehiclerental.validation.CriminalRecordRule;
import com.vehiclerental.validation.LicenseClassRule;
import com.vehiclerental.validation.MinimumAgeRule;
import com.vehiclerental.validation.RentalDurationRule;
import com.vehiclerental.validation.RentalValidator;
import com.vehiclerental.validation.ValidationReport;
import com.vehiclerental.validation.ValidationResult;

import java.util.Set;

/** Console walkthrough of the four design patterns. Run with {@code mvn -q compile exec:java}. */
public class Main {

    public static void main(String[] args) {
        BlacklistLog blacklist = BlacklistLog.INSTANCE;

        RentalValidator validator = new RentalValidator()
                .addRule(new MinimumAgeRule(21))
                .addRule(new LicenseClassRule())
                .addRule(new RentalDurationRule(1, 30))
                .addRule(new BlacklistRule(blacklist));

        RentalDesk desk = new RentalDesk(validator);
        desk.subscribe(Main::printReport);
        desk.subscribe(new ClientNotifier(msg -> System.out.println("  [client]    " + msg)));
        desk.subscribe(blacklist);

        section("1. Valid request");
        desk.submit(new RentalRequest("Alex Martin", 28, LicenseClass.CLASS_5, VehicleType.SUV, 7));

        section("2. Several rules fail");
        desk.submit(new RentalRequest("Sam Roy", 19, LicenseClass.CLASS_5, VehicleType.TRUCK, 45));

        section("3. Refused driver tries again -> blacklisted");
        desk.submit(new RentalRequest("Sam Roy", 25, LicenseClass.CLASS_3, VehicleType.TRUCK, 3));

        section("4. New rule plugged in at runtime (Open/Closed)");
        validator.addRule(new CriminalRecordRule(Set.of("Jordan Blake")));
        desk.submit(new RentalRequest("Jordan Blake", 35, LicenseClass.CLASS_5, VehicleType.SEDAN, 2));

        section("5. Illegal state transition");
        RentalRequest approved = new RentalRequest("Lee Tremblay", 40, LicenseClass.CLASS_3, VehicleType.VAN, 5);
        desk.submit(approved);
        try {
            approved.reject();
        } catch (IllegalStateTransitionException e) {
            System.out.println("  [state]     " + e.getMessage());
        }

        section("Blacklist log (Singleton)");
        blacklist.entries().forEach(e ->
                System.out.printf("  %-14s request %s  reasons=%s%n", e.driverName(), e.requestId(), e.reasons()));
    }

    /** Observers can also be plain methods or lambdas. */
    private static void printReport(RentalRequest request, ValidationReport report) {
        for (ValidationResult r : report.results()) {
            System.out.printf("  %s %-16s %s%n", r.passed() ? "PASS" : "FAIL", r.ruleName(), r.message());
        }
        System.out.println("  => " + request.status());
    }

    private static void section(String title) {
        System.out.println();
        System.out.println("== " + title + " " + "=".repeat(Math.max(0, 60 - title.length())));
    }
}
