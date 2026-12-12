# Cyber OSINT Scan CLI

**Unified OSINT and static code vulnerability scanner from the command line**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT) 
[![Node.js >=20](https://img.shields.io/badge/Node.js-%3E%3D20-brightgreen.svg)](https://nodejs.org/) 
[![Version](https://img.shields.io/badge/Version-1.0.0-lightgrey.svg)](https://github.com/yourusername/cyber-osint-scan-cli/releases) 
[![Stars](https://img.shields.io/github/stars/yourusername/cyber-osint-scan-cli.svg)](https://github.com/yourusername/cyber-osint-scan-cli/stargazers) 
[![Issues](https://img.shields.io/github/issues/yourusername/cyber-osint-scan-cli.svg)](https://github.com/yourusername/cyber-osint-scan-cli/issues)

---

## 📦 Installation & Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/cyber-osint-scan-cli.git
cd cyber-osint-scan-cli

# Run the CLI directly with Node
node src/index.js --help
```

The tool works out‑of‑the‑box—no external packages, no build steps.

---

## 🚀 Usage Examples

### OSINT lookup
```bash
node src/index.js --url https://example.com
```

### Static code scan
```bash
node src/index.js --file ./path/to/source.js
```

Both flags can be combined to produce a single JSON report.

---

## 🖥️ Architecture Flowchart

```mermaid
flowchart TD
    A[Start CLI] --> B{Parse Arguments}
    B -->|--url| C[Fetch Remote Data]
    B -->|--file| D[Read Source File]
    C --> E[Collect Status, Headers, Length]
    D --> F[Regex Scan for eval/exec]
    E --> G[Assemble Report]
    F --> G
    G --> H[Print JSON]
    H --> I["process.exit(0)"]
```

---

## ✅ Test Suite

```bash
node --test
```

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# Subtest: static scan detects vulnerable patterns
ok 1 - static scan detects vulnerable patterns
  ---
  duration_ms: 39.39713
  ...
# Subtest: osint fetch returns status code
ok 2 - osint fetch returns status code
  ---
  duration_ms: 93.677217
  ...
1..2
# tests 2
# suites 0
# pass 2
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 179.191177
```

---

## 📄 License

MIT License (c) 2026 Suman Mehta. See the [LICENSE](LICENSE) file for details.