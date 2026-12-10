<div align="center">

![LORDCRYPT](assets/lordcrypt-banner.jpg)

### Private by design. Simple by nature.

**A browser-based file encryption toolkit built around privacy, simplicity, and user control.**

[🌐 Open LORDCRYPT](https://lordprashil.github.io/LORDCRYPT/) · [🔐 Explore the tools](https://lordprashil.github.io/LORDCRYPT/)

</div>

---

## About LORDCRYPT

**LORDCRYPT** is a browser-based encryption project designed to make protecting files straightforward and accessible.

It brings a collection of file-focused tools together in one interface, with a core principle: **your files should stay under your control.**

LORDCRYPT is hosted as a static website on GitHub Pages. Its browser-based approach is designed so file processing happens on the user's device rather than requiring files to be uploaded to a LORDCRYPT application server.

> **Privacy first:** Never upload a file to a tool unless you understand how that tool handles it. With LORDCRYPT, keep your sensitive files on your own device and use the official website.

## What it offers

LORDCRYPT is being developed as a collection of focused tools, including:

- **PDF encryption** — protect PDF documents.
- **Image encryption** — protect image files.
- **Video encryption** — work with video files.
- **Audio encryption** — protect audio files.
- **File encryption** — support for common document and file formats.
- **Archive encryption** — protect supported archive files.
- **Code-file encryption** — work with commonly used code and web-development file extensions.
- **APK-related tools** — a dedicated area for Android package files.

The exact supported formats, limits, and available options are shown in the relevant tool on the live website.

## Encryption approach

The encryption workflow is designed around modern browser cryptography.

| Component | Implementation |
|---|---|
| Cryptography interface | Browser Web Crypto API |
| Encryption algorithm | AES-256-GCM |
| Password-based key derivation | PBKDF2 with SHA-256 |
| Password-based iteration count | 600,000 |
| Processing model | Browser-side processing |
| Chunking | 1 MiB chunks |
| Current file-size limit | 100 MB |

### Password and key-file modes

Depending on the tool, LORDCRYPT supports password-based protection or a key-file workflow.

- **Password mode:** a password is used as the input for key derivation.
- **Key-file mode:** a separate key file is used as part of the protection workflow.

Keep passwords and key files safe. Losing the required credentials may mean losing access to the protected data. LORDCRYPT cannot recover a forgotten password or missing key file.

### Important security notes

- Use a strong, unique password.
- Keep a secure backup of any required key file.
- Keep an untouched backup of important original files.
- Test the workflow with a non-critical file before relying on it.
- Use the official LORDCRYPT website and a current browser.
- Encryption protects data, but it does not protect against malware, compromised devices, unsafe backups, or someone accessing an already-unlocked file.

Cryptographic implementation details and supported formats can evolve. Review the current tool interface and project source before relying on a specific capability.

## How to use LORDCRYPT

1. Open the [official LORDCRYPT website](https://lordprashil.github.io/LORDCRYPT/).
2. Choose the tool that matches your file.
3. Read the instructions shown by that tool.
4. Select your file and choose the available protection options.
5. Keep your password or key file somewhere safe.
6. Follow the on-screen steps to complete the process.
7. If possible, test that you can decrypt or open the protected result before storing the original away.

## Privacy and file handling

LORDCRYPT is designed for browser-side operation and does not require a LORDCRYPT file-upload account or cloud storage service.

Because the website is a client-side application, your browser and device still matter:

- Use a trusted, up-to-date browser.
- Avoid shared or public devices for sensitive files.
- Be mindful of browser extensions and device malware.
- Do not share passwords or key files with anyone.
- Check the downloaded output and keep backups.

This project does not promise that encryption makes a compromised device secure.

## Project principles

- **Privacy:** keep file processing under the user's control.
- **Accessibility:** make useful file-protection tools approachable.
- **Simplicity:** keep the interface focused and understandable.
- **Transparency:** explain what a tool does and what users need to keep safe.
- **Free access:** the core website is intended to remain free to use.

## Support LORDCRYPT ☕

If LORDCRYPT is useful to you, you may choose to support its development and maintenance.

Support is completely optional. You do not need to contribute to use the website or its tools.

Visit the website to see whether the **Buy Me a Chai** support option is available.

## Feedback and contributions

Found an issue, have a suggestion, or noticed something that could be clearer?

You can open an issue or start a discussion through the project's GitHub repository:

[github.com/lordprashil/LORDCRYPT](https://github.com/lordprashil/LORDCRYPT)

When reporting a problem, include:
- The tool you were using.
- Your browser and device type.
- The steps that led to the issue.
- Any error message shown.

**Do not include passwords, private keys, key files, or sensitive personal documents in an issue or discussion.**

## Disclaimer

LORDCRYPT is provided as-is. No software can guarantee absolute security. You are responsible for protecting your passwords, key files, original files, and backups.

Before using LORDCRYPT for important or sensitive information, test the workflow and review the current implementation and documentation. Do not rely on an encryption tool as your only copy or backup of important data.

---

<div align="center">

**LORDCRYPT**

*Built with a privacy-first mindset.*

[Website](https://lordprashil.github.io/LORDCRYPT/) · [GitHub Repository](https://github.com/lordprashil/LORDCRYPT)

</div>
