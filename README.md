# DEAD DROP // Zero-Knowledge Post-Quantum Encrypted Messaging & Stealth Drop System

**DEAD DROP** is a high-security, darknet-grade web application engineered for zero-knowledge encrypted messaging, covert file transfers, multi-party secret sharing, image steganography, and **PGP Challenge-Response Authentication with a strict 2-minute countdown timer**.

🌐 **Live Deployment**: [https://dead-drop-lovat.vercel.app](https://dead-drop-lovat.vercel.app)

---

## Key Features & Security Architecture

1. **Zero-Knowledge Decryption (RFC 3986 URL Fragments)**:
   - Plaintext messages, master keys, and passphrases never touch or transit the server.
   - Decryption keys and IVs are carried exclusively in the URL `#key=...` fragment, which standard web browsers never transmit over HTTP requests.
   
2. **Post-Quantum Cryptography Hybrid (NIST FIPS 203 ML-KEM-768 + X25519)**:
   - Combines classical elliptic-curve Diffie-Hellman (`X25519`) with lattice-based Kyber768 (`ML-KEM-768`).
   - Immune to future quantum computer attacks ("Harvest Now, Decrypt Later").

3. **PGP Challenge-Response Login with 2-Minute Countdown**:
   - Darknet / Tails / Kleopatra opsec style login.
   - Server issues a high-entropy challenge encrypted with your PGP public key (`-----BEGIN PGP MESSAGE-----`).
   - Strict 120-second (2:00) countdown timer with urgent audio heartbeat.
   - Decrypt with external GPG terminal or the built-in in-browser tactical private key decryptor.
   - If 120 seconds elapse, the challenge is incinerated server-side and access is rejected.

4. **Multi-Cipher Authenticated Encryption**:
   - `XChaCha20-Poly1305` (192-bit nonce, zero collision hazard)
   - `AES-256-GCM` (Hardware-accelerated authenticated cipher)
   - Constant-quantum padding to prevent traffic analysis and length-leakage.

5. **Defense-in-Depth & Plausible Deniability**:
   - Secondary passphrase derivation via `Argon2id` (memory-hard KDF).
   - Duress Passcode: Entering a duress password displays a plausible decoy message without tipping off an adversary.

6. **Shamir's Secret Sharing ($k$-of-$n$ Threshold Split)**:
   - Split a master key across $N$ custodian shares over Galois Field $GF(2^8)$.
   - Any $K$ shares mathematically reconstruct the secret.

7. **Ghost Drop Steganography**:
   - Infiltration tool that hides ciphertexts inside the RGB channels of innocent PNG cover images using LSB (Least Significant Bit) manipulation.

8. **Ghost Room (Real-Time Encrypted P2P Relay)**:
   - Zero-storage WebSocket communication channels.
   - Auto-vaporizing message timers (10s, 20s, 60s).
   - Short Authentication Strings (SAS) safety numbers for MITM detection.

9. **Anti-Forensics & Emergency Killswitch**:
   - Automatic zeroization of sensitive `Uint8Array` buffers in RAM.
   - Emergency Panic Button: Immediately purges all storage and cookies, zeroes memory, and replaces window with Wikipedia.

---

## Getting Started

### 1. Development Mode
Run the backend and Vite frontend with hot reload:
```bash
# Terminal 1: Backend & WebSocket server
npm run dev:server

# Terminal 2: Vite Client with proxy
npm run dev:client
```
Visit: `http://localhost:5173`

### 2. Production Build & Run
```bash
npm run build
npm start
```
Visit: `http://localhost:3000`

### 3. Run Cryptographic & API Test Suite
```bash
npm test
```
