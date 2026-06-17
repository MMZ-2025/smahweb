# Security Specification & "Dirty Dozen" Hardening

This document defines the strict validation properties, identity constraints, and system invariants for SMAHWEB's cloud-deployed Firestore database schemas.

## 1. Immutable Data Invariants

1. **User Ownership Isolation**: Records belonging to private configurations or user states (like `UserProfile`) must be isolated. No blanket or guest reading is permitted.
2. **Strict Identity Integrity**: For every write to dynamic user-submitted collections (such as `inquiries`, `appointments`, `orders`), any designated email or sender fields must not be spoofable.
3. **Immutability of Historical Audits**: Entries once written to `auditLogs` must be completely immutable. `update` or `delete` operations are strictly blocked for all standard clients.
4. **Temporal Integrity via Server Time**: Every timestamp field (e.g., `createdAt`) must exactly align with Firestore's `request.time` on creation.
5. **String Boundary Enforcments**: Any textual input parameters (such as `name`, `email`, `message`, `timeSlot`) must be size-constrained (`<= 1000` chars) to protect the resource from wallet exhaustion exploits.

## 2. The "Dirty Dozen" Malicious Exploits (Blocked by Rules)

The following malicious state-breaking conditions return structural permission denials:

| Payloads | Description / Target Exploit | Expected Outcome |
| :--- | :--- | :--- |
| **Payload 01** | Spoofing identity by updating parent profile document while not holding admin uid | `PERMISSION_DENIED` |
| **Payload 02** | Injecting huge characters (100KB+) as ID parameter for an Inquiry or Appointment | `PERMISSION_DENIED` |
| **Payload 03** | Modifying `amount` fields of a Completed Store Order as a standard guest user | `PERMISSION_DENIED` |
| **Payload 04** | Formulating bulk `list` query across `auditLogs` from an unverified public client | `PERMISSION_DENIED` |
| **Payload 05** | Deleting existing verified testimonials to damage system trust status | `PERMISSION_DENIED` |
| **Payload 06** | Creating a blog comment with a future `createdAt` value instead of `request.time` | `PERMISSION_DENIED` |
| **Payload 07** | Bypassing schema validation on `appointments` by creating records with extra fields | `PERMISSION_DENIED` |
| **Payload 08** | Attempting to overwrite structural metadata in `packages` to drop booking prices | `PERMISSION_DENIED` |
| **Payload 09** | Executing standard document update on completed immutable order status entries | `PERMISSION_DENIED` |
| **Payload 10** | Injecting invalid symbols (`<script>`) or massive buffers inside `service` names | `PERMISSION_DENIED` |
| **Payload 11** | Fabricating positive ratings (`rating = 100`) inside a custom portfolio/testimonial | `PERMISSION_DENIED` |
| **Payload 12** | Reading other users' inquiries where email doesn't match the current authenticated user | `PERMISSION_DENIED` |

## 3. Test Cases (Security Verification)

Our `firestore.rules` is engineered to prevent the above attacks through rigorous value checking, string constraints, and transactional dependency verification.
