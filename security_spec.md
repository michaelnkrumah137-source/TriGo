# TriGo Security Specification

## Data Invariants
1. A **User** must have a unique `uid` and a valid `email`.
2. A **Ride** must have a `customerId` mapping to a valid User.
3. A **Ride** cannot move from `ongoing` back to `pending`.
4. Only the **Customer** who created a ride or an **Admin** can cancel it unless it's already assigned.
5. **Drivers** can only update their own online status and location.

## The "Dirty Dozen" Payloads (Denial Tests)

1. **Identity Spoofing**: Attempt to create a user profile with another user's `uid`.
2. **Role Escalation**: Attempt to update `role` to `admin` via client SDK.
3. **Ghost Ride**: Create a ride with `status: 'completed'` immediately.
4. **Price Manipulation**: Customer updating `price` after acceptance.
5. **Driver Injection**: Driver attempting to accept a ride that is already `ongoing`.
6. **Shadow Fields**: Adding `isVerified: true` to a user profile.
7. **Cross-User Access**: Customer attempting to `get` another customer's ride details.
8. **ID Poisoning**: Injecting 1MB junk string as `rideId`.
9. **Temporal Warp**: Setting `createdAt` to a future date in the past.
10. **PII Leak**: Unauthorized user listing all entries in `/users`.
11. **Revocation Bypass**: Continuing to update a ride after status is `cancelled`.
12. **Location Spoofing**: Setting driver location as a string instead of number.

## Verification
- Identity: Enforced by `isOwner(userId)` using `request.auth.uid`.
- Integrity: Enforced by `isValid[Entity]` with strict key checks.
- State: Enforced by `affectedKeys().hasOnly()` gates.
