---
title: Dedicated Native, Residential & ISP Residential IPs
description: Single-tenant Dedicated IP, Native IP, Residential IP, and ISP Residential IP options on AnBoLink for stable IP identity and AI-optimized routes.
---

# Dedicated Native, Residential & ISP Residential IPs

When an account workflow, remote server allowlist, or AI tool session requires an IP address that stays consistent and is **not shared with other users**, a **Dedicated IP** plan is the right fit.

## Understanding Exit Attributes

On AnBoLink, **Dedicated IP** describes exclusivity (single-tenant assignment to one user), while **Native IP**, **Residential IP**, and **ISP Residential IP** describe the upstream network registration of that node:

- **Dedicated Native IP**: A single-tenant IP whose regional registration aligns cleanly with the advertised country/region.
- **Residential / ISP Residential IP**: A single-tenant IP announced under consumer/fixed-line broadband ISP allocations rather than typical public cloud hosting ASNs.
- **AI-optimized routes**: Dedicated residential exits packaged for AI tool connectivity. Because each AI platform determines its own access and security policies, availability on any specific AI platform is not guaranteed—always follow each platform's terms of service.

You can independently inspect any IP's ASN and carrier metadata using our guide on [Verifying ISP Residential IP vs Datacenter ASN](/guides/verify-isp-residential-ip-asn) or the online [ASN Lookup Tool](https://www.anbolink.com/tools/asn-lookup).

## How Dedicated IP Subscriptions Work

- **Isolated per IP**: Each Dedicated IP is billed separately, carries its own subscription URL, and has its own independent traffic allowance.
- **Same IP on renewal**: Renewing an existing Dedicated IP package extends its expiration without changing the assigned IP address. If a package enters the grace period after expiry, renewing within the grace window recovers the same IP.
- **Optional proxy credentials**: On nodes where the proxy daemon is enabled, a Dedicated IP can also expose HTTP/SOCKS5 proxy credentials alongside its client subscription URL, sharing the same monthly data counter.

## Related Pages

- [AnBoLink Dedicated & Residential IP](https://www.anbolink.com/residential-ip)
- [AI-Optimized Routes Overview](https://www.anbolink.com/ai)
- [ASN Lookup Tool](https://www.anbolink.com/tools/asn-lookup)
