---
title: Getting Started with proxy-check-cli
description: Install and run @anbolink/proxy-check-cli to test HTTP CONNECT and SOCKS5 proxies, compare direct DNS resolution, and inspect exit IP and ASN metadata.
---

# Getting Started with `proxy-check-cli`

[`proxy-check-cli`](https://github.com/anbolink/proxy-check-cli) is a zero-dependency Node.js (`>= 20`) CLI for verifying **HTTP CONNECT** and **SOCKS5** (`socks5://` / `socks5h://`) proxies from the terminal.

It helps isolate whether an issue comes from proxy credentials, protocol blocking, DNS mismatch, or downstream browser configuration before you wire proxies into automation scripts or multi-profile browsers.

## Installation & Quick Run

Clone the repository and run directly with Node.js:

```bash
git clone https://github.com/anbolink/proxy-check-cli.git
cd proxy-check-cli
node ./bin/proxy-check.mjs --proxy socks5://user:pass@198.51.100.10:1080
```

Or install globally from the local directory:

```bash
npm install -g .
proxy-check --proxy http://user:pass@198.51.100.10:8080 --direct
```

## Supported Proxy Formats

| Format | Example | Notes |
|---|---|---|
| SOCKS5 URL | `socks5://user:pass@203.0.113.5:1080` | Username/password optional |
| SOCKS5h URL | `socks5h://user:pass@proxy.example:1080` | Forces domain resolution at the proxy (`ATYP 0x03`) |
| HTTP CONNECT URL | `http://user:pass@203.0.113.5:8080` | Uses HTTP `CONNECT` + `Proxy-Authorization: Basic` |
| Colon-delimited | `203.0.113.5:1080:user:pass` | Protocol defaults to `--type` (`socks5` or `http`) |
| IPv6 literal | `[::1]:1080:user:pass` | Supports bracketed IPv6 hosts |

::: tip Credential Safety
Passwords are always masked as `***` in console tables and `--json` output so terminal logs can be shared safely when troubleshooting.
:::

## Common Workflows

### 1. Compare proxy exit against direct network (`--direct`)

```bash
proxy-check --proxy socks5://user:pass@198.51.100.10:1080 --direct
```

This runs a direct local DNS lookup (`dns.lookup`) plus a direct exit check alongside the proxied request so you can immediately verify whether the exit IP, country, and ASN actually changed.

### 2. Batch check a proxy list (`--file`)

Create `proxies.txt`:

```text
# Lines starting with # are skipped
socks5://alice:secret@198.51.100.10:1080
http://alice:secret@198.51.100.10:8080
203.0.113.20:1080:bob:pass123
```

Run with concurrency control:

```bash
proxy-check --file proxies.txt --type socks5 --concurrency 5 --timeout 8000
```

### 3. Test raw tunnel reachability without external IP APIs (`--target`)

When debugging private networks or when third-party geo-IP APIs are rate-limited, test TCP + proxy handshake to a specific target host and port:

```bash
proxy-check --proxy http://user:pass@198.51.100.10:8080 --target example.com:443
```

### 4. JSON output for CI or scripts (`--json`)

```bash
proxy-check --file proxies.txt --json
```

The CLI exits with status `0` when all targets succeed and `1` if any check fails.

## Browser Counterparts

If you want to inspect WebRTC behavior or check proxies directly in a browser, pair the CLI with the free diagnostics at [anbolink.com/tools](https://www.anbolink.com/tools):

- [SOCKS5 Proxy Test](https://www.anbolink.com/tools/socks5-proxy-test)
- [HTTP Proxy Test](https://www.anbolink.com/tools/http-proxy-test)
- [DNS Leak Test](https://www.anbolink.com/tools/dns-leak)
- [ASN Lookup](https://www.anbolink.com/tools/asn-lookup)
