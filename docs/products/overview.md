---
title: Architecture & Access Mode Selection Overview
description: Compare AnBoLink's four IP and connectivity options—Shared IP Data Plans, Dedicated Native/Residential/ISP IPs, HTTP/SOCKS5 Proxies, and Linux Network Gateways.
---

# Architecture & Access Mode Selection Overview

AnBoLink organizes connectivity into four distinct **access modes**, each with its own billing quota and client integration model. Understanding how they differ helps you choose the right architecture instead of forcing one mode to fit every workload.

## Side-by-Side Comparison

| Access Mode | IP Isolation | How You Connect | Best Suited For | Official Page |
|---|---|---|---|---|
| **Shared IP Data Plan** | Shared IP pool | AnBoLink client (Windows / macOS / Android / Linux) or subscription URL | Daily multi-device connectivity across laptops, desktops, and phones | [anbolink.com/pricing](https://www.anbolink.com/pricing) |
| **Dedicated Native / Residential / ISP Residential IP** | Single-tenant **Dedicated IP** | Dedicated subscription URL (plus HTTP/SOCKS5 credentials where enabled) | Consistent single-IP identity, dedicated exit location, and AI-optimized routes | [anbolink.com/residential-ip](https://www.anbolink.com/residential-ip) |
| **HTTP / SOCKS5 Proxy** | Single-tenant **Dedicated IP** | `host:port:user:pass` or source IP allowlist (no VPN app required) | Fingerprint browsers, automated scripts, and per-profile routing | [anbolink.com/proxy-ip](https://www.anbolink.com/proxy-ip) |
| **Linux Network Gateway** | Gateway host outbound | One-command install on Debian / Ubuntu (`amd64` / `arm64`) | Routing an entire LAN subnet or headless Linux server cluster | [anbolink.com/gateway](https://www.anbolink.com/gateway) |

## Key Architectural Rules Across All Modes

- **Independent traffic balances**: Data quotas for Shared IP plans, Dedicated IPs, HTTP/SOCKS5 proxies, and Network gateways are tracked separately and do not merge into one shared pool.
- **One account, unlimited devices**: Client and subscription-based plans do not restrict device count under your account.
- **No rotating residential scraping pools**: Dedicated IPs and HTTP/SOCKS5 proxy packages are single-tenant fixed addresses—renewing extends the same IP, and grace periods let you retain an address briefly after expiry.
- **AI-optimized routes**: Selected residential/ISP exit nodes are packaged for AI workflows. Each AI platform's access policy is determined by that platform; AnBoLink does not guarantee platform-specific availability.

## Choosing Quickly

1. **Need general multi-device access with easy region switching?** Start with a [Shared IP Data Plan](/products/shared-data-plans) (new accounts receive a one-time **10 GB** trial valid for 1 month upon registration).
2. **Need one fixed exit address that nobody else shares?** Choose a [Dedicated Native or ISP Residential IP](/products/dedicated-residential-ip).
3. **Configuring anti-detect browsers or Python/Node scripts without a system VPN?** Use [HTTP / SOCKS5 Proxy Access](/products/http-socks5-proxy).
4. **Want LAN devices or servers to route transparently without per-device apps?** Deploy the [Linux Network Gateway](/products/linux-network-gateway).
