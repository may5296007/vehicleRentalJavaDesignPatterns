package com.vehiclerental.notification;

import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.state.RentalStatus;
import com.vehiclerental.validation.ValidationReport;
import com.vehiclerental.validation.ValidationResult;

import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * <b>Singleton pattern</b> + <b>Observer</b> - the agency-wide log of refused drivers.
 *
 * <p>The spec requires a single, centralised and tamper-resistant log. An enum singleton
 * gives exactly one instance per JVM, is thread-safe, and cannot be duplicated through
 * reflection or serialization. Entries are append-only and exposed as an immutable copy.
 */
public enum BlacklistLog implements RentalObserver {
    INSTANCE;

    public record Entry(String driverName, String requestId, List<String> reasons, Instant at) {
    }

    private final List<Entry> entries = new CopyOnWriteArrayList<>();

    @Override
    public void onDecision(RentalRequest request, ValidationReport report) {
        if (request.status() != RentalStatus.REJECTED) {
            return;
        }
        List<String> reasons = report.failures().stream().map(ValidationResult::ruleName).toList();
        entries.add(new Entry(request.driverName(), request.id(), reasons, Instant.now()));
    }

    public boolean isBlacklisted(String driverName) {
        String key = driverName.trim().toLowerCase(Locale.ROOT);
        return entries.stream().anyMatch(e -> e.driverName().toLowerCase(Locale.ROOT).equals(key));
    }

    public List<Entry> entries() {
        return List.copyOf(entries);
    }

    /** Test hook only - production code never clears the log. */
    void clear() {
        entries.clear();
    }
}
