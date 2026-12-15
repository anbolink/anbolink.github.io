---
title: HTTP / SOCKS5 Proxy Access
description: Complete guide to AnBoLink HTTP CONNECT and SOCKS5 proxy access—protocol differences, batch format, IP allowlists, 30-second credential sync, and TCP-only scope.
---

# HTTP / SOCKS5 Proxy Access

**HTTP / SOCKS5 proxy** access lets fingerprint browsers, CLI utilities, and backend scripts connect directly through a single-tenant **Dedicated IP** using `host:port:user:pass` credentials—with **no local VPN client or virtual network adapter required**.

![AnBoLink HTTP/SOCKS5 Proxy page displaying protocol tabs and connection formats](/images/en-proxy-ip.png)

*AnBoLink HTTP/SOCKS5 Proxy page: single-tenant credentials ready for browsers, scripts, and cURL*

## HTTP Proxy vs SOCKS5: Which Should You Configure?

Both protocols run on the same AnBoLink credentials and share the same data balance. Neither is inherently faster—choose based on what your software expects and how your local network behaves:

| Dimension | HTTP Proxy (with HTTPS `CONNECT`) | SOCKS5 Proxy |
|---|---|---|
| **Protocol Layer** | Application layer: parses HTTP and establishes HTTPS tunnels via `CONNECT` | Session layer: forwards raw TCP streams without inspecting inner payloads |
| **Handshake** | Plaintext `CONNECT host:port HTTP/1.1` + `Proxy-Authorization` header | Binary greeting + RFC 1929 username/password step + binary destination frame |
| **Best Fit For** | Browsers, fingerprint profiles, `curl`, Python/Node HTTP clients | Fingerprint browsers, SSH tunnels, desktop tools with SOCKS5 settings |
| **Auth Failure Signal** | HTTP `407 Proxy Authentication Required` | Non-zero failure byte in SOCKS5 sub-negotiation |
| **Encrypted Hop to Proxy** | No (end-to-end TLS begins inside the tunnel to the target site) | No (end-to-end TLS also runs inside the tunnel) |

### Practical Rule of Thumb
- If your software only has an HTTP proxy field, use HTTP.
- If your software supports both and a direct consumer connection hits `ERR_CONNECTION_RESET` over HTTP, **test SOCKS5 on the exact same credentials**—because HTTP `CONNECT` sends the target hostname in plaintext before TLS begins, whereas SOCKS5 encapsulates the destination inside a binary frame. See [Fixing ERR_CONNECTION_RESET on HTTP Proxies](/guides/http-proxy-connection-reset-vs-socks5).

## Credential Management Features

1. **One-line copy & batch export**: Your import dashboard provides host, SOCKS5/HTTP ports, username, password, and ready-to-paste `host:port:user:pass` lines (with SOCKS5 listed first), plus **Copy All** buttons for batch import into fingerprint browsers.
2. **Source IP allowlist**: Whitelist up to **10** source IPs or CIDRs (IPv4 masks no broader than `/16`) so authorized servers or office IPs can connect without sending credentials.
3. **Password reset & 30-second sync**: Credentials can be rotated anytime from the dashboard. Proxy nodes synchronize the authorization table roughly every **30 seconds**, so wait ~30 seconds after generating, resetting, or editing allowlists before testing.

## Explicit Service Boundaries

- **TCP-only (no SOCKS5 UDP)**: The proxy daemon supports HTTP and SOCKS5 TCP connections only; SOCKS5 UDP `ASSOCIATE` and UDP-based QUIC/HTTP3 are not supported. Use the AnBoLink client if an app requires UDP.
- **No rotating pools**: Each proxy plan maps to one static single-tenant IP rather than rotating per request.
- **Outbound blocks**: Port `25` (SMTP) and private/internal IP ranges are blocked outbound.
- **Separate data balance**: Proxy packages keep their own traffic balance separate from Shared IP, Dedicated IP, and Network gateway plans.

## Quick Verification via Terminal or Browser

Before pasting credentials into a complex browser profile, validate them directly from your terminal:

```bash
# Test both protocols with proxy-check-cli (passwords automatically masked)
node ./bin/proxy-check.mjs \
  -p socks5://USERNAME:PASSWORD@HOST:PORT \
  -p http://USERNAME:PASSWORD@HOST:PORT

# Or verify directly with curl (socks5h resolves DNS on the proxy side)
curl -x socks5h://USERNAME:PASSWORD@HOST:PORT https://www.anbolink.com/ip
curl -x http://USERNAME:PASSWORD@HOST:PORT https://www.anbolink.com/ip
```

> **Encoding tip**: If your password contains `@`, `:`, or `/`, percent-encode it when building `http://user:pass@host:port` URLs, or pass `host:port:user:pass` directly to `proxy-check-cli`.

Prefer testing in a browser? Open [SOCKS5 Proxy Test](https://www.anbolink.com/tools/socks5-proxy-test) or [HTTP Proxy Test](https://www.anbolink.com/tools/http-proxy-test).

## Quick Troubleshooting Table

| Symptom | Likely Cause | Next Step |
|---|---|---|
| `407` or auth failure | Typo, unencoded special character, or <30s since password reset | Re-copy from dashboard; wait 30 seconds; verify IP allowlist |
| Timeout / Connection refused | Wrong host/port or local firewall blocking outbound proxy ports | Confirm ports in dashboard and verify with `curl` |
| `ERR_CONNECTION_RESET` | Plaintext `CONNECT` header reset along direct path | Switch to **SOCKS5** on the same credentials and retest |
| Works in `curl`, fails in browser | Browser chained-proxy or plugin setting conflict | Inspect browser profile proxy settings rather than replacing the IP |

## FAQ

**1. Can multiple browser profiles or scripts share one proxy resource?**
Yes. Multiple profiles can connect concurrently using the same credentials; they share the same exit IP and draw from the same monthly traffic balance.

**2. What happens after repeated failed login attempts?**
Repeated wrong passwords may trigger temporary connection throttling. Confirm credentials (or reset them and wait ~30 seconds) before retrying, and never paste plaintext passwords into public tickets.

**3. Why do some Dedicated IPs show proxy credentials while others do not?**
Proxy daemons are enabled node by node. Where enabled on a Dedicated IP node, both subscription links and proxy credentials appear and share that package's data balance; otherwise, the node operates via client/subscription links.
