---
title: Architecture & Access Mode Selection Overview
description: Compare AnBoLink's four IP and connectivity access modes—Shared IP Data Plans, Dedicated Native & ISP Residential IPs, HTTP/SOCKS5 Proxies, and Linux Network Gateways.
---

# Architecture & Access Mode Selection Overview

AnBoLink separates network access into four distinct **access modes** rather than forcing one generic connection model across every workload: **Shared IP Data Plans**, **Dedicated Native & ISP Residential IPs**, **HTTP / SOCKS5 Proxy Access**, and **Linux Network Gateways**.

Choosing the right mode up front prevents paying for capabilities you do not need or forcing a single-IP plan into a multi-region workflow.

![AnBoLink official homepage showing the four access modes and multi-device overview](/images/en-home.png)

*AnBoLink homepage overview covering multi-device Shared IP access, Dedicated Residential/ISP IPs, HTTP/SOCKS5 proxies, and Linux Network Gateways*

## Side-by-Side Comparison

| Dimension | Shared IP Data Plan | Dedicated Native / Residential / ISP Residential IP | HTTP / SOCKS5 Proxy | Linux Network Gateway |
|---|---|---|---|---|
| **IP Exclusivity** | Shared exit pool across users | Single-tenant **Dedicated IP** | Single-tenant **Dedicated IP** | Single gateway exit for the host/LAN |
| **Region Switching** | Switch countries anytime | Bound to one purchased region | Bound to one purchased region | Bound to one purchased region |
| **Connection Method** | Official clients + third-party subscription URLs | Official clients + dedicated subscription URL (proxy creds where enabled) | `host:port:user:pass` or source IP allowlist | One-command root setup on Debian / Ubuntu |
| **Protocol / Scope** | Client routing modes (app-level & TUN) | Client routing modes / subscription link | **TCP-only** (`HTTP CONNECT` & `SOCKS5 TCP`, no UDP) | All default-gateway traffic from pointed devices |
| **IP Allowlist Suitability** | Not practical (address is shared) | Suitable (if target system accepts the IP) | Suitable (per-profile single IP isolation) | Suitable for shared team office exits |
| **Traffic Metering** | Independent Shared IP balance | Metered independently per Dedicated IP | Metered independently per proxy resource | Metered independently per gateway |
| **Official Page** | [Pricing](https://www.anbolink.com/pricing) | [Dedicated IP](https://www.anbolink.com/residential-ip) | [Proxy Access](https://www.anbolink.com/proxy-ip) | [Network Gateway](https://www.anbolink.com/gateway) |

## Four Account-Wide Rules

1. **Independent traffic balances**: Data quotas for Shared IP plans, Dedicated IPs, HTTP/SOCKS5 proxies, and Network gateways never merge or draw from one another.
2. **One account, unlimited devices**: Client and subscription access does not restrict how many desktops, laptops, or phones you sign in on (Windows, macOS, Android, Linux, plus supported third-party clients).
3. **No rotating residential scraping pools**: Dedicated IPs and HTTP/SOCKS5 proxy packages are single-tenant fixed addresses; renewing within the valid term or grace window retains the exact same IP.
4. **AI-optimized routes policy**: Selected residential and ISP residential exits are packaged for AI workflows. Each AI platform determines its own access and security policies; AnBoLink does not guarantee availability on any specific AI platform. Always follow each platform's terms of service.

## Quick Selection Guide

- **Everyday browsing across multiple countries**: Start with a [Shared IP Data Plan](/products/shared-data-plans). New accounts get a one-time **10 GB** free trial valid for **1 month**.
- **Consistent login location, server allowlists, or ISP residential attributes**: Pick a [Dedicated Native or ISP Residential IP](/products/dedicated-residential-ip) so nobody else shares your exit address.
- **Anti-detect browsers, automation scripts, or isolated tool sessions without a local VPN app**: Choose [HTTP / SOCKS5 Proxy Access](/products/http-socks5-proxy).
- **Devices that cannot install client apps, or an office LAN sharing one exit**: Deploy a [Linux Network Gateway](/products/linux-network-gateway) on Debian or Ubuntu.

## Companion Open-Source & Browser Diagnostics

Pair your setup with terminal batch testing via [`proxy-check-cli`](/cli/getting-started) and free online checks at [anbolink.com/tools](https://www.anbolink.com/tools) (see [Online Browser-Based Network Tools](/tools)).

## FAQ

**1. Can Shared IP plans and multiple Dedicated IPs coexist on the same account?**
Yes. One account can hold Shared IP plans, multiple Dedicated IPs across different regions, HTTP/SOCKS5 proxy resources, and Linux Network Gateways simultaneously, each displaying its own subscription or credentials and remaining data balance.

**2. Can I change the country of a Dedicated IP or Network Gateway after purchase?**
No. Dedicated IPs, HTTP/SOCKS5 proxies, and Network gateways are provisioned against a single region and remain bound to that region. Use a Shared IP Data Plan when you need to switch countries frequently.

**3. Does every Dedicated IP automatically include HTTP/SOCKS5 proxy credentials?**
Proxy services are rolled out node by node. Where enabled on a Dedicated IP node, your subscription page displays HTTP/SOCKS5 credentials alongside the subscription URL; otherwise, the Dedicated IP remains usable through clients and subscription links. If you strictly need credential-based proxy access, purchase directly under the proxy category.
