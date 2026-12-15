---
title: How to Verify ISP Residential IP vs Datacenter IP Using ASN
description: Use Autonomous System Numbers (ASN), WHOIS organization fields, and reverse DNS to tell apart ISP residential IPs and hosting/datacenter ranges.
---

# How to Verify ISP Residential IP vs Datacenter IP Using ASN

Labels on a proxy dashboard do not always match how target websites classify an IP address. Whether you are auditing a **Dedicated IP** or a **HTTP/SOCKS5 proxy**, you can verify the network classification yourself in under a minute using **ASN (Autonomous System Number)** and routing metadata.

## 1. Check What the Network Sees (CLI or Browser)

With `proxy-check-cli`:

```bash
node ./bin/proxy-check.mjs --proxy socks5://user:pass@proxy-host:1080 --direct
```

Look at the `ASN / ISP` column in the output, or inspect any IP directly with [anbolink.com/tools/asn-lookup](https://www.anbolink.com/tools/asn-lookup) and [anbolink.com/tools/who-am-i](https://www.anbolink.com/tools/who-am-i).

## 2. Three Signals That Distinguish IP Types

| Signal | Typical ISP Residential IP | Typical Datacenter / Hosting IP |
|---|---|---|
| **ASN Organization** | Consumer broadband telecom or mobile carrier (e.g., Comcast, NTT, Deutsche Telekom) | Cloud or VPS provider (e.g., AWS, Hetzner, DigitalOcean, OVH) |
| **Usage / Route Type** | Registered under consumer ISP / business broadband allocations (`isp`) | Registered under `hosting` / colocation allocations |
| **Reverse DNS (PTR)** | Often reflects subscriber region or dynamic/static broadband pool naming | Often contains `compute`, `cloud`, `vps`, or datacenter rack identifiers |

## 3. Common Edge Cases to Watch For

- **ISP-announced ranges vs dual-use ASNs**: Some regional carriers operate both broadband and cloud subsidiaries under separate ASNs (or distinct `/24` prefixes inside one ASN). Always inspect both the **ASN** and the specific **prefix / WHOIS `netname`**, not just the country flag.
- **Geo-IP database lag**: City-level coordinates in public geo-IP feeds can lag behind actual routing changes by weeks. Focus on **ASN ownership + country + BGP prefix** rather than street/city-level guesses.
- **Dedicated vs Shared IP**: ASN lookup tells you *who operates the network*, not whether other users share the same address. If session consistency matters, confirm whether the IP is a single-tenant **Dedicated IP** rather than a shared or rotating pool.

## Quick Verification Links

- [ASN Lookup Tool](https://www.anbolink.com/tools/asn-lookup) — Check ASN owner, prefix, and network classification
- [Who Am I](https://www.anbolink.com/tools/who-am-i) — Inspect live exit IP and request headers
- [Dedicated & ISP Residential IP](https://www.anbolink.com/residential-ip) — Overview of single-tenant dedicated IP options on AnBoLink
