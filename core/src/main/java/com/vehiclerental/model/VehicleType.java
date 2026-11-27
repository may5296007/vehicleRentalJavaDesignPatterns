package com.vehiclerental.model;

/** Vehicles available at the agency and the licence class each one requires. */
public enum VehicleType {
    SEDAN("Sedan", LicenseClass.CLASS_5),
    SUV("SUV", LicenseClass.CLASS_5),
    VAN("Cargo van", LicenseClass.CLASS_5),
    TRUCK("Moving truck", LicenseClass.CLASS_3);

    private final String displayName;
    private final LicenseClass requiredLicense;

    VehicleType(String displayName, LicenseClass requiredLicense) {
        this.displayName = displayName;
        this.requiredLicense = requiredLicense;
    }

    public String displayName() {
        return displayName;
    }

    public LicenseClass requiredLicense() {
        return requiredLicense;
    }
}
