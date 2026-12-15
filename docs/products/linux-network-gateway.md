---
title: Linux Network Gateway
description: Deploy AnBoLink's Linux Network Gateway (transparent side-router proxy) on Debian or Ubuntu amd64/arm64 hosts in one command.
---

# Linux Network Gateway

A **Network gateway** (transparent proxy / side router) moves routing onto a dedicated Linux host so every device on your LAN—or headless services on that machine—automatically routes through the gateway without installing client apps individually.

## System Requirements & Deployment Characteristics

- **Supported operating systems**: **Debian** or **Ubuntu** Linux hosts (`amd64` and `arm64` architectures).
- **Installation**: Provisioned via a single root command generated in your AnBoLink dashboard—no custom router firmware flashing required.
- **Single-region per package**: Each gateway package binds the host to the assigned exit region (if a legacy multi-region package is used, the gateway uses the primary node). Gateways do not support dynamic per-app region switching.
- **Independent quota**: Network gateway traffic is metered on its own data balance, separate from Shared IP, Dedicated IP, and HTTP/SOCKS5 proxy packages.

## Quick Verification After Deployment

Once the gateway script finishes installing on your Debian/Ubuntu host:

1. Confirm IP forwarding and gateway service status on the Linux host.
2. Verify DNS resolution and path MTU from a client routed through the gateway by following our [Linux Network Gateway DNS & MTU Checklist](/guides/linux-network-gateway-dns-mtu-checklist).
3. Open [anbolink.com/tools/dns-leak](https://www.anbolink.com/tools/dns-leak) and [anbolink.com/tools/who-am-i](https://www.anbolink.com/tools/who-am-i) from a LAN device behind the gateway to confirm both the exit IP and DNS resolver match the gateway region.

## Related Links

- [AnBoLink Network Gateway](https://www.anbolink.com/gateway)
- [DNS Leak Test](https://www.anbolink.com/tools/dns-leak)
- [Linux Network Gateway DNS & MTU Checklist](/guides/linux-network-gateway-dns-mtu-checklist)
