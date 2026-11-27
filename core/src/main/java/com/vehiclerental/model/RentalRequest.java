package com.vehiclerental.model;

import com.vehiclerental.state.PendingState;
import com.vehiclerental.state.RentalState;
import com.vehiclerental.state.RentalStatus;

import java.util.Objects;
import java.util.UUID;

/**
 * A customer's request to rent a vehicle.
 *
 * <p>This is the <b>Context</b> of the State pattern: it holds a reference to its current
 * {@link RentalState} and delegates {@link #approve()} / {@link #reject()} to it. The request
 * itself contains no if/else logic about which transitions are legal.
 */
public final class RentalRequest {

    private final String id;
    private final String driverName;
    private final int driverAge;
    private final LicenseClass licenseClass;
    private final VehicleType vehicleType;
    private final int rentalDays;
    private RentalState state;

    public RentalRequest(String driverName, int driverAge, LicenseClass licenseClass,
                         VehicleType vehicleType, int rentalDays) {
        if (driverName == null || driverName.isBlank()) {
            throw new IllegalArgumentException("Driver name is required");
        }
        this.id = UUID.randomUUID().toString().substring(0, 8);
        this.driverName = driverName.trim();
        this.driverAge = driverAge;
        this.licenseClass = Objects.requireNonNull(licenseClass, "licenseClass");
        this.vehicleType = Objects.requireNonNull(vehicleType, "vehicleType");
        this.rentalDays = rentalDays;
        this.state = PendingState.INSTANCE;
    }

    public void approve() {
        state.approve(this);
    }

    public void reject() {
        state.reject(this);
    }

    /** Called by {@link RentalState} implementations to move the request to its next state. */
    public void transitionTo(RentalState next) {
        this.state = Objects.requireNonNull(next);
    }

    public RentalStatus status() {
        return state.status();
    }

    public String id() { return id; }
    public String driverName() { return driverName; }
    public int driverAge() { return driverAge; }
    public LicenseClass licenseClass() { return licenseClass; }
    public VehicleType vehicleType() { return vehicleType; }
    public int rentalDays() { return rentalDays; }

    @Override
    public String toString() {
        return "RentalRequest[%s, %s, %d y/o, %s, %s for %d day(s), %s]"
                .formatted(id, driverName, driverAge, licenseClass, vehicleType.displayName(), rentalDays, status());
    }
}
