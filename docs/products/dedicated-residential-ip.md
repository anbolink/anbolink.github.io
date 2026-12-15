---
title: Dedicated Native, Residential & ISP Residential IPs
description: In-depth guide to AnBoLink Dedicated IP, Native IP, Residential IP, and ISP residential IP plans—allowlist safety, ASN checks, AI-optimized routes boundaries, and renewals.
---

# Dedicated Native, Residential & ISP Residential IPs

When a remote allowlist, team dashboard, or AI workflow requires an exit address that **stays consistent and is never shared with other users**, choose a **Dedicated IP**.

In short: **a Shared IP swaps addresses as you switch nodes; a Dedicated IP reserves one fixed address exclusively for your account.**

![AnBoLink Dedicated IP product page highlighting Native IP, Residential IP, and ISP residential IP choices](/images/en-residential-ip.png)

*AnBoLink Dedicated IP product page: pick a network type, region, and billing cycle for a single-tenant address*

## Clarifying Key Terms: Dedicated, Native, Residential & ISP

| Term | Dimension | Practical Meaning |
|---|---|---|
| **Dedicated IP** | Exclusivity | Assigned solely to one user account; the exit IP remains unchanged during the active term and grace period |
| **Native IP** | Regional Alignment | Single-tenant IP whose registry allocation aligns cleanly with the node's advertised country/region |
| **Residential IP** | Database Classification | Classified in IP intelligence feeds under consumer residential networks rather than public cloud hosting |
| **ISP Residential IP** | Carrier Registration | Registered directly under a consumer/fixed-line internet service provider (ISP) ASN (`ISP` / `Residential` usage type) |

> **Note on terminology**: There is no single industry-wide standard separating "residential" from "ISP residential". On AnBoLink, both appear as selectable network types per region on the [Dedicated IP page](https://www.anbolink.com/residential-ip)—regions offering multiple types let you choose, while regions stocking one type display only that option.

## Four Realities to Know Before Buying

1. **Not anonymity**: Websites see one address belonging exclusively to you, which over time is easier to link to one user than a crowded shared pool. A Dedicated IP solves stability and isolation from other users, not anonymity.
2. **Not a speed guarantee**: Throughput and latency depend on physical distance, peering, and your local ISP. AnBoLink does not publish or promise speed, latency, or uptime numbers.
3. **Not an automatic pass**: No IP type prevents CAPTCHAs or blocks across every website. Every service sets and updates its own rules independently.
4. **AI-optimized routes are not a separate product**: AnBoLink packages selected residential and ISP residential Dedicated IP and proxy plans for AI workflows. Each AI platform determines its own access policy, so availability on any specific AI platform is not guaranteed, and AnBoLink does not provide AI accounts or models. Always follow each platform's terms of service.

## How to Verify Your Dedicated IP Yourself

After connecting to your Dedicated IP, take one minute to inspect its network registration:

```bash
curl https://www.anbolink.com/ip
```

Then paste the returned IP into [ASN Lookup](https://www.anbolink.com/tools/asn-lookup) or [Who Am I](https://www.anbolink.com/tools/who-am-i) and review the **ASN**, **Organization**, and **Usage Type** fields. If two public IP databases disagree on the label, check our three-layer audit method in [Verifying ISP Residential IP vs Datacenter ASN](/guides/verify-isp-residential-ip-asn).

## Safely Switching an Allowlisted Service to a Dedicated IP

1. **Confirm exact allowlist requirements**: Verify with your administrator whether the target expects IPv4 or IPv6 and which application initiates the connection (a browser IP check may differ from a backend script's route).
2. **Test while keeping fallback access**: Submit the new Dedicated IP, perform one read-only test request from the target app, and ask the administrator to confirm the source IP in service logs.
3. **Retire old rules only after verification**: If the check fails, revert to the approved setup rather than widening subnet rules prematurely.

## Subscriptions, Renewals & Grace Periods

- **Isolated per IP**: Each Dedicated IP has its own subscription URL and independent data balance.
- **Same IP across renewals**: Renewing before expiry—or within the package's `grace_period_days` window—extends the term without changing the IP address. Once the grace window expires, the IP is released and cannot be guaranteed again.
- **Optional proxy credentials**: On Dedicated IP nodes where the proxy daemon is enabled, HTTP/SOCKS5 credentials appear alongside your subscription URL and draw from the same monthly traffic allowance.

## FAQ

**1. Can multiple devices use one Dedicated IP without turning it into a Shared IP?**
Yes. AnBoLink imposes no device cap per account. Using your laptop and phone on one Dedicated IP does not make it shared—exclusivity counts external users, not your own devices.

**2. Is an ISP residential IP the same physical IP as my home router?**
No. It is a remote address assigned from an ISP-registered network range in your chosen region with a comparable database classification, not your personal household connection.

**3. Should I buy a Dedicated IP or an HTTP/SOCKS5 proxy for fingerprint browsers?**
If you strictly need `host:port:user:pass` credentials for browser profiles or scripts without running a client app, choose [HTTP / SOCKS5 Proxy Access](/products/http-socks5-proxy) directly so every purchased node is guaranteed to have proxy credentials enabled.
