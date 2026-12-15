---
title: SOCKS5 vs HTTP CONNECT Protocol Details
description: How proxy-check-cli executes RFC 1928/1929 SOCKS5 and HTTP CONNECT handshakes, and how to interpret common handshake errors.
---

# SOCKS5 vs HTTP CONNECT Protocol Details

Understanding what happens on the wire during a proxy handshake makes it much faster to tell apart an authentication mistake, a blocked network path, and a broken destination server.

## How Each Handshake Works

| Stage | SOCKS5 (RFC 1928 / RFC 1929) | HTTP `CONNECT` (RFC 9110) |
|---|---|---|
| **1. Negotiation** | Binary greeting (`0x05`, supported auth methods) | Plaintext `CONNECT host:port HTTP/1.1` request |
| **2. Authentication** | Optional `0x02` username/password sub-negotiation | `Proxy-Authorization: Basic <base64>` header |
| **3. Target Hostname** | Binary packet; `ATYP 0x03` passes hostname to proxy | ASCII request-target + `Host:` header (cleartext) |
| **4. Tunnel Ready** | Reply `REP = 0x00` | Status line `HTTP/1.1 200 Connection Established` |
| **5. Encryption** | TLS starts inside the tunnel after `REP = 0x00` | TLS starts inside the tunnel after `200` |

Notice the key visibility difference in stage 3:
- An **HTTP `CONNECT`** proxy sends the target domain (`CONNECT api.example.com:443`) in **plaintext** before TLS begins. Any middlebox inspecting plaintext TCP traffic can observe or reset that connection based on the `Host` string.
- A **SOCKS5** handshake encodes the target domain inside a binary frame, which does not match naive plaintext HTTP header filters in the same way.

## Common Error Messages Explained

### `407 Proxy Authentication Required` (HTTP) / `SOCKS5 authentication failed`

- Check whether username or password contains reserved URL characters (`@`, `:`, `/`, `#`). Either percent-encode them in URL form (`%40`, `%3A`) or use `host:port:user:pass` notation.
- Some proxy providers bind source IP allowlists or sync newly reset credentials asynchronously (for example every 30 seconds). Retry once after waiting briefly.

### `Connection refused by destination (0x05)` (SOCKS5)

The proxy accepted your credentials and resolved the target, but the destination server rejected TCP on that port (or the proxy node blocks outbound traffic to that port, such as SMTP port `25` or private RFC 1918 ranges).

### `TCP connection to proxy ... timed out`

Your machine could not complete a raw TCP handshake to the proxy's `host:port` within `--timeout`. Typical causes: local firewall, wrong port (`1080` vs `8080`), or an unreachable proxy host.

### `Malformed HTTP proxy response` / `Unexpected SOCKS version`

You likely pointed a SOCKS5 client at an HTTP-only port, or an HTTP proxy client at a port that expects a SOCKS5 greeting byte (`0x05`).

## Need Protocol-Specific Browser Checks?

- Test HTTP proxy reachability on [anbolink.com/tools/http-proxy-test](https://www.anbolink.com/tools/http-proxy-test)
- Test SOCKS5 connectivity on [anbolink.com/tools/socks5-proxy-test](https://www.anbolink.com/tools/socks5-proxy-test)
- If you are looking for dedicated single-tenant proxy endpoints supporting both HTTP and SOCKS5 on the same credentials, see [AnBoLink HTTP/SOCKS5 Proxy](https://www.anbolink.com/proxy-ip).
