---
title: Getting Started with proxy-check-cli
description: Install and run @anbolink/proxy-check-cli to batch-check HTTP CONNECT and SOCKS5 proxies, mask credentials, compare direct DNS, and output JSON.
---

# Getting Started with `proxy-check-cli`

[`proxy-check-cli`](https://github.com/anbolink/proxy-check-cli) is an open-source, zero-dependency Node.js (`>= 20`) CLI for verifying **HTTP CONNECT** and **SOCKS5** (`socks5://` / `socks5h://`) proxies directly from your terminal.

Running a quick CLI check before pasting credentials into fingerprint browsers or automation scripts immediately separates credential typos, character-encoding bugs, protocol resets, and browser plugin conflicts.

![AnBoLink Batch SOCKS5 Proxy Checker web tool](/images/en-socks5-test.png)

*Use `proxy-check-cli` in the terminal for local or CI checks, or AnBoLink's online SOCKS5 tester directly in a browser*

## Installation & Quick Run

Clone and execute directly with Node.js (zero external npm runtime dependencies):

```bash
git clone https://github.com/anbolink/proxy-check-cli.git
cd proxy-check-cli
node ./bin/proxy-check.mjs --proxy socks5://user:pass@198.51.100.10:1080
```

Or install globally from the cloned directory:

```bash
npm install -g .
proxy-check --proxy http://user:pass@198.51.100.10:8080 --direct
```

## Supported Proxy Formats

| Format | Example | Notes |
|---|---|---|
| SOCKS5 URL | `socks5://user:pass@203.0.113.5:1080` | Username/password optional |
| SOCKS5h URL | `socks5h://user:pass@proxy.example:1080` | Enforces proxy-side DNS resolution (`ATYP 0x03`) |
| HTTP CONNECT URL | `http://user:pass@203.0.113.5:8080` | Uses HTTP `CONNECT` + `Proxy-Authorization: Basic` |
| Colon-delimited | `203.0.113.5:1080:user:pass` | Protocol falls back to `--type` (`socks5` or `http`) |
| IPv6 literal | `[2001:db8::1]:1080:user:pass` | Supports bracketed IPv6 hosts and colons inside passwords |

::: tip Automatic Credential Masking
Plaintext passwords are always masked as `***` (e.g., `socks5://alice:***@198.51.100.10:1080`) across both table output and `--json` payloads so logs can be shared safely.
:::

## Core Workflows & Sample Output

### 1. Compare protocols against a direct baseline (`--direct`)

```bash
proxy-check \
  -p socks5://alice:secret@198.51.100.10:1080 \
  -p http://alice:secret@198.51.100.10:8080 \
  --direct
```

Sample output:

```text
STATUS  PROXY                                     LATENCY  EXIT IP        COUNTRY  ASN / ISP              DETAIL
------  ----------------------------------------  -------  -------------  -------  ---------------------  ---------------
OK      direct (no proxy)                         180ms    203.0.113.2    SG       AS12345 Example ISP    handshake 12ms
OK      socks5://alice:***@198.51.100.10:1080     412ms    198.51.100.10  US       AS7922 Comcast Cable   handshake 118ms
OK      http://alice:***@198.51.100.10:8080       438ms    198.51.100.10  US       AS7922 Comcast Cable   handshake 124ms

Local DNS (ipwho.is): 104.26.10.1
Summary: 3 passed, 0 failed (3 total)
```

### 2. Batch check from a file (`--file`)

Create `proxies.txt` (blank lines and `#` comments are ignored):

```text
socks5://alice:secret@198.51.100.10:1080
http://alice:secret@198.51.100.10:8080
203.0.113.20:1080:bob:pass123
```

Run with concurrency control:

```bash
proxy-check --file proxies.txt --type socks5 --concurrency 5 --timeout 8000
```

### 3. Raw target reachability without external IP APIs (`--target`)

```bash
proxy-check --proxy http://user:pass@198.51.100.10:8080 --target example.com:443
```

### 4. Machine-readable JSON & CI exit codes (`--json`)

```bash
proxy-check --file proxies.txt --json
```

Outputs `summary` (`total`, `passed`, `failed`) plus per-proxy `tcpMs`, `handshakeMs`, `totalMs`, `ip`, `asn`, `isp`, and `error`. Exits `0` if all checks pass and `1` if any check fails.

## Options Reference

| Option | Description | Default |
|---|---|---|
| `-p, --proxy <spec>` | Proxy specification (repeatable) | — |
| `-f, --file <path>` | Read proxy list from file | — |
| `-t, --type <proto>` | Default protocol for `host:port[:user:pass]` (`socks5` \| `http`) | `socks5` |
| `--target <host:port>` | Test raw tunnel reachability only (skip external JSON probe) | — |
| `--endpoint <url>` | Custom IP/ASN JSON endpoint | `https://ipwho.is/` |
| `--direct` | Include a direct baseline check & local DNS lookup | `false` |
| `--timeout <ms>` | Per-proxy timeout in ms (min 100) | `8000` |
| `-c, --concurrency <n>` | Maximum concurrent checks (1–100) | `5` |
| `--json` | Emit structured JSON output | `false` |

## FAQ

**1. Does `proxy-check-cli` obey system `HTTP_PROXY` environment variables?**
No. It opens raw sockets directly via `node:net` and `node:tls` to the proxy address you specify, ensuring global system proxy settings or browser plugins do not skew test results.

**2. Can `proxy-check-cli` replace WebRTC or browser DNS leak tests?**
No. Use the CLI to validate proxy handshakes and exit IPs, and pair it with [DNS Leak Test](https://www.anbolink.com/tools/dns-leak) and [WebRTC Leak Test](https://www.anbolink.com/tools/webrtc-leak) to inspect browser-level exposure.
