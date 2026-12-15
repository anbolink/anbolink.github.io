---
title: SOCKS5 vs HTTP CONNECT Protocol Details
description: Byte-level breakdown of RFC 1928/1929 SOCKS5 and RFC 9110 HTTP CONNECT handshakes inside proxy-check-cli, plus error code lookup.
---

# SOCKS5 vs HTTP CONNECT Protocol Details

Understanding the exact packets exchanged before TLS encryption begins makes it easy to separate authentication mistakes, port mismatches, network resets, and destination-side rejections.

![AnBoLink HTTP/SOCKS5 Proxy access page showing protocol formats](/images/en-proxy-ip.png)

*HTTP and SOCKS5 share the same credentials on AnBoLink proxy nodes while differing at the handshake protocol layer*

## Five-Stage Handshake Comparison

| Stage | SOCKS5 (RFC 1928 / RFC 1929) | HTTP `CONNECT` (RFC 9110) |
|---|---|---|
| **1. Greeting** | Binary greeting (`0x05`, offered auth methods) | Plaintext request line `CONNECT host:port HTTP/1.1` |
| **2. Authentication** | Optional `0x02` username/password sub-negotiation | `Proxy-Authorization: Basic <base64>` header |
| **3. Target Hostname** | Binary packet (`ATYP` `0x01` IPv4 / `0x03` domain / `0x04` IPv6) | Plaintext ASCII request-target and `Host:` header |
| **4. Tunnel Ready** | Binary reply `REP = 0x00` | Status line `HTTP/1.1 200 Connection Established` |
| **5. End-to-End TLS** | TLS starts inside the tunnel after `REP = 0x00` | TLS starts inside the tunnel after `200` |

### Two Practical Security Facts
1. **The hop from client to proxy is unencrypted by default**: `Proxy-Authorization: Basic` is Base64-encoded (not encrypted), and RFC 1929 sends username/password bytes in plaintext. For HTTPS targets, end-to-end TLS encryption protects traffic inside the tunnel after the handshake completes.
2. **Cleartext header vs binary framing**: HTTP `CONNECT` exposes the destination hostname in plaintext before TLS begins, whereas SOCKS5 frames it in binary—explaining why switching protocols on the same node can sometimes bypass plaintext `CONNECT` resets.

## Error Code Reference

| Error Message | Stage | Meaning & Suggested Action |
|---|---|---|
| `HTTP proxy authentication required (407)` | HTTP `CONNECT` | Proxy reachable, but credentials failed, URL chars need encoding, or source IP is not allowlisted |
| `SOCKS5 authentication failed` | RFC 1929 auth | Credentials rejected; if recently rotated, wait ~30 seconds for node sync |
| `SOCKS5 proxy rejected all offered authentication methods` (`0xff`) | RFC 1928 greeting | Proxy requires auth, but no username/password was supplied |
| `Connection refused by destination (0x05)` | RFC 1928 `CONNECT` | Proxy auth succeeded, but destination port refused connection—or blocked outbound (e.g., port `25` / private IPs) |
| `Host unreachable (0x04)` / `Network unreachable (0x03)` | RFC 1928 `CONNECT` | Proxy node could not resolve or route to destination host |
| `Malformed HTTP proxy response` / `Unexpected SOCKS version` | First-byte parse | Usually a protocol/port mismatch (pointing HTTP client at a SOCKS5-only port or vice versa) |
| `TCP connection to proxy ... timed out` | TCP handshake | Could not reach proxy `host:port`; verify IP, port, and firewall |

## Related Reading & Tools

- [HTTP / SOCKS5 Proxy Access Guide](/products/http-socks5-proxy)
- [Fixing ERR_CONNECTION_RESET on HTTP Proxies](/guides/http-proxy-connection-reset-vs-socks5)
- Browser checks: [HTTP Proxy Test](https://www.anbolink.com/tools/http-proxy-test) · [SOCKS5 Proxy Test](https://www.anbolink.com/tools/socks5-proxy-test)
