package com.vehiclerental.model;

/**
 * Driver's licence classes (modelled on the Québec SAAQ system).
 * A higher class can also drive the vehicles allowed by the classes it includes.
 */
public enum LicenseClass {
    CLASS_5("Class 5 - Passenger vehicles"),
    CLASS_3("Class 3 - Heavy trucks");

    private final String label;

    LicenseClass(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }

    /** Returns true if a holder of this licence may drive a vehicle that requires {@code required}. */
    public boolean covers(LicenseClass required) {
        return this == required || (this == CLASS_3 && required == CLASS_5);
    }
}
