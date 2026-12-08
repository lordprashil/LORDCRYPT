<h1> LORDCRYPT 🔐 </h1>

Privacy. Integrity. Control.

LORDCRYPT is a lightweight, single-file encryption application designed to protect files using authenticated encryption.

Built around AES-256-GCM, LORDCRYPT provides password-based and key-file-based encryption with authenticated chunk processing.

---

✨ Features

- AES-256-GCM: Authenticated symmetric encryption.
- Chunked Encryption: Processes files in 1 MiB chunks.
- Password Protection: PBKDF2-HMAC-SHA256 with 600,000 iterations.
- Key-File Mode: Supports separate ".lckey" key files.
- Authentication: Detects unauthorized modifications to encrypted data.
- No Uploads: Designed for local file processing.
- 100 MB Limit: Configured maximum file size.
- Custom File Format: Uses the ".lcrypt" extension.

🔒 Cryptographic Specifications

Specification| Implementation
Encryption| AES-256-GCM
Key size| 256-bit
Authentication| GCM authentication tag
Password KDF| PBKDF2-HMAC-SHA256
KDF iterations| 600,000
Chunk size| 1 MiB
Encrypted format| LCRYPT 1.2
Key file| ".lckey"
Encrypted file| ".lcrypt"

🚀 Project Status

Core encryption implementation: Working

- [x] AES-256-GCM integration
- [x] Password-based encryption
- [x] Key-file encryption mode
- [x] Chunked file processing
- [x] Encrypted file format
- [x] Decryption and restoration workflow
- [ ] Automated security test suite
- [ ] Independent security audit
- [ ] Cross-browser compatibility testing

📁 File Extensions

Extension| Purpose
".lcrypt"| Encrypted file container
".lckey"| Encryption key file

🛡️ Security Notice

LORDCRYPT uses authenticated encryption to provide confidentiality and integrity.

However, it has not undergone an independent cryptographic security audit. Users should retain secure backups of their original files and key material.

Never share your encryption key or password.

🎯 Vision

LORDCRYPT aims to make strong file encryption accessible through a simple, privacy-focused interface.

Your files. Your keys. Your control.

---

Developed by LORDPRASHIL

GitHub: "@lordprashil" (https://github.com/lordprashil)

LORDCRYPT — Security starts with ownership.