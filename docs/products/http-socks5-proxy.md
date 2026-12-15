---
title: HTTP / SOCKS5 Proxy Access
description: Direct host:port:user:pass HTTP and SOCKS5 proxy access for fingerprint browsers and scripts without running a local VPN client.
---

# HTTP / SOCKS5 Proxy Access

AnBoLink's **HTTP / SOCKS5 proxy** access lets fingerprint browsers, automation scripts, and HTTP clients connect directly to a single-tenant **Dedicated IP** using standard credentials—**no local VPN client or virtual network adapter required**.

## Credential & Connection Model

Every provisioned proxy package provides:
- **Host, port, username, and password** in one-click copyable `host:port:user:pass` format (plus batch copy across multiple proxies).
- **Dual-protocol support on the same credentials**: Both **SOCKS5** and **HTTP `CONNECT`** share the same account credentials and traffic balance.
- **Source IP allowlist**: Add up to 10 source IPs or CIDRs (IPv4 masks no broader than `/16`) to connect without sending a username and password.
- **Credential rotation**: Passwords can be reset directly from the import dashboard. New credentials and allowlist updates take roughly **30 seconds** to propagate to the proxy node.

## Protocol & Network Limitations (Factual Scope)

To avoid surprises during setup, note the exact capabilities of the proxy service:

- **TCP-only (no SOCKS5 UDP)**: The proxy service handles TCP streams (`HTTP CONNECT` and `SOCKS5 TCP`). It does **not** forward SOCKS5 UDP `ASSOCIATE` packets or QUIC/HTTP3 over UDP.
- **No rotating proxy pools**: Each proxy package maps to one exclusive Dedicated IP rather than a rotating pool.
- **Outbound safety blocks**: Port `25` (SMTP) and private/internal network ranges are blocked outbound.
- **Node-by-node rollout**: Proxy daemon support is enabled per node; if a Dedicated IP node has not yet enabled the proxy service, its subscription URL remains usable in clients.

## Troubleshooting Tip: Try SOCKS5 First on Direct Connections

If your fingerprint browser reports `ERR_CONNECTION_RESET` over an HTTP proxy from a direct residential connection, test **SOCKS5** on the exact same node and credentials before changing IPs—and verify directly from your terminal with [`proxy-check-cli`](/cli/getting-started) or read [Fixing ERR_CONNECTION_RESET on HTTP Proxies](/guides/http-proxy-connection-reset-vs-socks5).

## Online Tools & Product Page

- [AnBoLink HTTP/SOCKS5 Proxy](https://www.anbolink.com/proxy-ip)
- [SOCKS5 Proxy Test](https://www.anbolink.com/tools/socks5-proxy-test)
- [HTTP Proxy Test](https://www.anbolink.com/tools/http-proxy-test)
