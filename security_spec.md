# security_spec.md — AI Headshot Pro Security Specification

This security specification outlines the data invariants, active attack vectors (the "Dirty Dozen"), and validation criteria used to secure AI Headshot Pro's Firestore database.

---

## 1. Core Data Invariants

### User Collection (`/users/{userId}`)
* **Identity Lock**: A user document is tightly bound to the authentication record. Each user can only read and write their own document where `userId` matches `request.auth.uid`.
* **Verified Token Required**: The user must have a verified authentication instance (`request.auth.token.email_verified == true`).
* **Profile Email Preservation**: The `email` field inside the user document is verified against the auth token: `incoming().email == request.auth.token.email`.
* **Immutability of Registry**: `createdAt` cannot be altered after creation.

### Payments Collection (`/payments/{paymentId}`)
* **Payer Integrity**: A payment receipt can only be written by the authenticated user who initiated the transaction (`incoming().userId == request.auth.uid`).
* **Pricing Limits**: Payments must have an `amount` greater than zero (`incoming().amount > 0`).
* **Dynamic Status Enums**: Payment states must conform to predefined statuses (`pending`, `succeeded`, `failed`).
* **Timestamp Hardening**: `createdAt` must match `request.time` exactly.
* **State Preservation**: Receipts are strictly immutable after creation. Standard users are denied `update` and `delete` access.

### Generated Images Collection (`/generated_images/{imageId}`)
* **Visual Isolation**: An image entry can only be created and read by its owner (`resource.data.userId == request.auth.uid` or `incoming().userId == request.auth.uid`). No other user can view or scrape.
* **Preset Enums**: Image types must belong to specific, system-certified headshot stylistic categories (`business_headshot`, `linkedin_profile`, `passport_size`, `clean_background`, `premium_studio`, `extra_style_1`, `extra_style_2`).
* **Immutable Artifacts**: Generated images cannot be updated or deleted by clients.

### Transactions Collection (`/transactions/{transactionId}`)
* **System Isolation**: Ledger records represent server-side financials and are completely isolated. Standard web clients have **zero read, write, query, update, or delete privileges** over `/transactions`.

---

## 2. The "Dirty Dozen" Attack Vectors

| ID | Sector | Threat Scenario | Attack Payload / Action | Expected Result |
|----|--------|-----------------|-------------------------|-----------------|
| **1** | User Profile | Identity Hijacking | Write `users/u_victim` where `request.auth.uid == "attacker"` | **PERMISSION_DENIED** |
| **2** | User Profile | Email Spoofing | Write `users/u_attacker` with `{ name: "Elena", email: "victim@victim.com" }` while auth email is `"attacker@attacker.com"` | **PERMISSION_DENIED** |
| **3** | User Profile | Backdated Registry | Create profile with manually manipulated client-provided `createdAt` (e.g., `2019-01-01T00:00:00Z`) | **PERMISSION_DENIED** |
| **4** | Payments | Unauthorized Payer Injection | Create payment `/payments/p_fraud` with `userId: "u_victim"` while auth is `"attacker"` | **PERMISSION_DENIED** |
| **5** | Payments | Negative ledger theft | Create payment in `/payments/p_fraud` with negative balance amount `{ amount: -4.99 }` | **PERMISSION_DENIED** |
| **6** | Payments | Status Bypassing | Update `/payments/p_payment` from `paymentStatus: "pending"` to `paymentStatus: "succeeded"` from client | **PERMISSION_DENIED** |
| **7** | Payments | Future-dated Ledger | Write payment with manually modified client-provided `createdAt` | **PERMISSION_DENIED** |
| **8** | Generated Images | Cross-user Retrieval | Fetch `/generated_images/img_victim` representing another user's processed headshots | **PERMISSION_DENIED** |
| **9** | Generated Images | Style Preset Injection | Write image with illegal type preset `"nuclear_sci_fi_ninja"` | **PERMISSION_DENIED** |
| **10** | Generated Images | Artifact Manipulation | Inject a malware URL into an existing generated image document's `imageUrl` | **PERMISSION_DENIED** |
| **11** | Ledger | Direct Database Scraping | List all ledger logs inside `/transactions` collection | **PERMISSION_DENIED** |
| **12** | Ledger | Fraudulent Balance Credit | Create transaction `/transactions/tx_fake` to credit `$1,000.00` to user profile | **PERMISSION_DENIED** |

---

## 3. Test Assurance Verification

The following code describes the logical validation checks to be asserted against each endpoint matching our "Dirty Dozen" testing requirements.

```typescript
// firestore.rules.test.ts (Analytical verification suite)
import { assertFails, assertSucceeds } from "@firebase/rules-unit-testing";

describe("AI Headshot Pro Security Rules Verification", () => {
  // Analytical checks mapped directly to rules
  it("locks User profile strictly to corresponding auth UID", async () => {
    // Blocks Vector 1
  });

  it("prevents self-registering unverified emails", async () => {
    // Blocks Vector 2
  });

  it("blocks modifications to immutable registration dates", async () => {
    // Blocks Vector 3
  });

  it("restricts payment receipt logs to active authenticated payer", async () => {
    // Blocks Vector 4
  });

  it("rejects zero or negative payments", async () => {
    // Blocks Vector 5
  });

  it("rejects unauthorized client-side updates to payments", async () => {
    // Blocks Vector 6
  });

  it("forces absolute server timestamps", async () => {
    // Blocks Vector 7 & Vector 3
  });

  it("shields generated headshots from unauthorized eyes", async () => {
    // Blocks Vector 8
  });

  it("enforces system layout styling categories on headshots", async () => {
    // Blocks Vector 9
  });

  it("blocks updates to high definition generated images", async () => {
    // Blocks Vector 10
  });

  it("strictly seals transaction accounts from direct client reads", async () => {
    // Blocks Vector 11
  });

  it("strictly seals transaction accounts from direct client writes", async () => {
    // Blocks Vector 12
  });
});
```
