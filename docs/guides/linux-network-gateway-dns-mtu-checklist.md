---
title: Linux Network Gateway DNS Leak & MTU Troubleshooting Checklist
description: Practical checklist for debugging DNS leaks, MTU fragmentation, and routing rules on a Debian/Ubuntu Linux network gateway.
---

# Linux Network Gateway: DNS Leak & MTU Troubleshooting Checklist

Running a **Network gateway** (side router / transparent proxy on a Debian or Ubuntu Linux host) routes traffic for every LAN device without installing client apps on each endpoint. When pages stall mid-load or DNS resolves to your local ISP instead of the tunnel region, work through these four checks in order.

## 1. Verify Default Route & IP Forwarding

Confirm kernel forwarding is enabled and traffic actually enters the tunnel interface rather than falling back to `eth0`:

```bash
sysctl net.ipv4.ip_forward
ip route show table all | head -n 30
```

If `net.ipv4.ip_forward` is `0`, LAN packets are silently dropped unless forwarding is enabled persistently in `/etc/sysctl.d/`.

## 2. Check for DNS Leaks on Client Devices

A gateway tunnel can carry all TCP traffic while a LAN device still queries a hardcoded DoH/ISP resolver (`8.8.8.8` or router DHCP DNS) directly.

Verify both from the gateway host and from a LAN client behind the gateway:

```bash
# Check where the gateway itself sends DNS
cat /etc/resolv.conf

# Compare local DNS resolution vs tunnel exit using proxy-check-cli
node ./bin/proxy-check.mjs --direct --target example.com:443
```

From a browser on a device routed through the gateway, run the [DNS Leak Test](https://www.anbolink.com/tools/dns-leak) to confirm the visible resolver matches the expected tunnel region rather than your local ISP.

## 3. Diagnose MTU Fragmentation (Pages Hang After TLS ClientHello)

Symptom: ICMP `ping` works, DNS resolves, `curl` connects on small payloads, yet HTTPS websites hang right after `TLS ClientHello` or large downloads stall.

Test effective path MTU with Don't Fragment (`-M do`):

```bash
# 1472 payload + 28 bytes IP/ICMP header = 1500 MTU
ping -M do -s 1472 -c 3 1.1.1.1

# Step down if packets are dropped
ping -M do -s 1372 -c 3 1.1.1.1
```

If `1472` fails while `1372` succeeds, clamp TCP MSS on the gateway (`nftables` / `iptables`) or lower the tunnel interface MTU so oversized packets are not silently blackholed.

## 4. Confirm IPv6 Isn't Bypassing an IPv4-Only Rule

If your gateway rules only intercept IPv4 (`ip` / `nat` table) while the LAN router hands out IPv6 SLAAC/DHCPv6 addresses, dual-stack clients will send IPv6 requests straight to the local ISP. Either route IPv6 explicitly in `ip6` / `inet` tables or disable unwanted IPv6 announcements on the gateway segment.

## Related Resources

- [DNS Leak Test](https://www.anbolink.com/tools/dns-leak)
- [Latency & Connectivity Test](https://www.anbolink.com/tools/latency-test)
- [AnBoLink Linux Network Gateway](https://www.anbolink.com/gateway)
