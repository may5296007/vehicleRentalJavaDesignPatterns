package com.vehiclerental.state;

import com.vehiclerental.model.LicenseClass;
import com.vehiclerental.model.RentalRequest;
import com.vehiclerental.model.VehicleType;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class RentalStateTest {

    private static RentalRequest newRequest() {
        return new RentalRequest("Test Driver", 30, LicenseClass.CLASS_5, VehicleType.SEDAN, 3);
    }

    @Test
    void newRequestIsPending() {
        assertEquals(RentalStatus.PENDING, newRequest().status());
    }

    @Test
    void pendingCanBeApproved() {
        RentalRequest request = newRequest();
        request.approve();
        assertEquals(RentalStatus.APPROVED, request.status());
    }

    @Test
    void pendingCanBeRejected() {
        RentalRequest request = newRequest();
        request.reject();
        assertEquals(RentalStatus.REJECTED, request.status());
    }

    @Test
    void approvedCannotBeRejectedOrApprovedAgain() {
        RentalRequest request = newRequest();
        request.approve();

        var ex = assertThrows(IllegalStateTransitionException.class, request::reject);
        assertEquals(RentalStatus.APPROVED, ex.from());
        assertEquals(RentalStatus.REJECTED, ex.to());
        assertThrows(IllegalStateTransitionException.class, request::approve);
        assertEquals(RentalStatus.APPROVED, request.status());
    }

    @Test
    void rejectedCannotBeApproved() {
        RentalRequest request = newRequest();
        request.reject();

        assertThrows(IllegalStateTransitionException.class, request::approve);
        assertThrows(IllegalStateTransitionException.class, request::reject);
        assertEquals(RentalStatus.REJECTED, request.status());
    }
}
