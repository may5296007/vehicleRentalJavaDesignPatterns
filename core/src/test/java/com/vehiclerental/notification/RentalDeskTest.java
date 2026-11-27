package com.vehiclerental.notification;

import com.vehiclerental.RentalDesk;
import com.vehiclerental.model.LicenseClass;
import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.model.VehicleType;
import com.vehiclerental.state.IllegalStateTransitionException;
import com.vehiclerental.state.RentalStatus;
import com.vehiclerental.validation.BlacklistRule;
import com.vehiclerental.validation.LicenseClassRule;
import com.vehiclerental.validation.MinimumAgeRule;
import com.vehiclerental.validation.RentalValidator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** End-to-end: Strategy -> State -> Observer -> Singleton. */
class RentalDeskTest {

    private final List<String> inbox = new ArrayList<>();
    private RentalDesk desk;

    @BeforeEach
    void setUp() {
        BlacklistLog.INSTANCE.clear();
        inbox.clear();

        desk = new RentalDesk(new RentalValidator()
                .addRule(new MinimumAgeRule(21))
                .addRule(new LicenseClassRule())
                .addRule(new BlacklistRule(BlacklistLog.INSTANCE)));
        desk.subscribe(new ClientNotifier(inbox::add));
        desk.subscribe(BlacklistLog.INSTANCE);
    }

    @Test
    void approvedRequestNotifiesClientButIsNotBlacklisted() {
        var request = new RentalRequest("Alex", 30, LicenseClass.CLASS_5, VehicleType.SUV, 4);

        assertTrue(desk.submit(request).approved());
        assertEquals(RentalStatus.APPROVED, request.status());
        assertEquals(1, inbox.size());
        assertTrue(inbox.get(0).contains("approved"));
        assertTrue(BlacklistLog.INSTANCE.entries().isEmpty());
    }

    @Test
    void rejectedRequestIsBlacklistedWithReasons() {
        var request = new RentalRequest("Sam", 19, LicenseClass.CLASS_5, VehicleType.TRUCK, 4);

        assertFalse(desk.submit(request).approved());
        assertEquals(RentalStatus.REJECTED, request.status());
        assertTrue(inbox.get(0).contains("refused"));

        var entry = BlacklistLog.INSTANCE.entries().get(0);
        assertEquals("Sam", entry.driverName());
        assertEquals(List.of("Minimum age", "Licence class"), entry.reasons());
    }

    @Test
    void blacklistedDriverIsRefusedNextTime() {
        desk.submit(new RentalRequest("Sam", 19, LicenseClass.CLASS_5, VehicleType.SEDAN, 4));

        var retry = new RentalRequest("sam", 40, LicenseClass.CLASS_5, VehicleType.SEDAN, 4);
        var report = desk.submit(retry);

        assertFalse(report.approved());
        assertEquals("Blacklist", report.failures().get(0).ruleName());
    }

    @Test
    void requestCannotBeSubmittedTwice() {
        var request = new RentalRequest("Alex", 30, LicenseClass.CLASS_5, VehicleType.SUV, 4);
        desk.submit(request);
        assertThrows(IllegalStateTransitionException.class, () -> desk.submit(request));
    }

    @Test
    void blacklistLogIsASingleton() {
        assertSame(BlacklistLog.INSTANCE, BlacklistLog.valueOf("INSTANCE"));
        assertThrows(UnsupportedOperationException.class,
                () -> BlacklistLog.INSTANCE.entries().add(null), "log is exposed read-only");
    }
}
