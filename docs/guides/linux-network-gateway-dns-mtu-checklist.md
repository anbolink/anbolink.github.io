---
title: Linux Network Gateway DNS Leak & MTU Troubleshooting Checklist
description: Five-step checklist for debugging Linux Network Gateway issues—separating local LAN vs external routes, kernel IP forwarding, DNS leaks, path MTU blackholes, and IPv6 bypasses.
---

# Linux Network Gateway: DNS Leak & MTU Troubleshooting Checklist

After deploying a **Network gateway** (side router on Debian or Ubuntu, see [Linux Network Gateway Docs](/products/linux-network-gateway)), LAN devices route through the gateway host transparently. If pages stall mid-load, DNS resolves to your local ISP, or local casting/NAS access breaks, run through these five checks in order.

![AnBoLink DNS Leak Test tool interface (exit IP and ISP masked for illustration)](/images/en-dns-leak.png)

*Verify on a device behind your Linux gateway that DNS queries resolve inside the expected exit region rather than your local ISP*

## 1. Test External Routing Separately from Local LAN Traffic

Per RFC 1122, traffic between devices on the same local subnet (such as reaching a LAN printer, NAS, or casting target) normally stays on the local L2 switch and does not traverse the default gateway.

Keep one unmodified control device on the LAN and log both checks independently:
- **External connectivity**: Can the test device resolve and load ordinary HTTPS sites?
- **Local LAN access**: Do printers, file shares, and casting still respond on the same subnet?

## 2. Confirm Kernel IP Forwarding & Routing Tables

On the Debian/Ubuntu gateway host, confirm IPv4 forwarding is enabled and active rules are loaded:

```bash
sysctl net.ipv4.ip_forward
ip route show table all | head -n 30
```

If `net.ipv4.ip_forward` returns `0`, forwarded LAN packets are dropped by the kernel—verify the gateway service status and `/etc/sysctl.d/` persistence.

## 3. Audit Devices for DNS Leaks

Even when TCP traffic flows through the gateway tunnel, client devices can still query router DHCP DNS servers or built-in browser DoH resolvers directly.

1. Check `/etc/resolv.conf` on the gateway host itself.
2. Run a direct DNS baseline from a terminal:
   ```bash
   node ./bin/proxy-check.mjs --direct --target example.com:443
   ```
3. On a device routed through the gateway, open [DNS Leak Test](https://www.anbolink.com/tools/dns-leak). Make sure **both** the device's Default Gateway **and** DNS point to the Linux gateway IP—changing only the gateway while leaving your ISP router as DNS is the most common cause of DNS leaks.

## 4. Diagnose Path MTU Blackholes (Ping Works, HTTPS Hangs)

Symptom: ICMP `ping` succeeds, DNS resolves, and small `curl` fetches pass, yet full HTTPS pages hang right after `TLS ClientHello` or large transfers stall.

Probe path MTU using the Don't Fragment (`-M do`) flag:

```bash
# 1472 payload + 28-byte IP/ICMP header = standard 1500 MTU
ping -M do -s 1472 -c 3 1.1.1.1

# Step down if 1472 drops packets
ping -M do -s 1372 -c 3 1.1.1.1
```

If `1472` fails while `1372` passes, enable **TCP MSS clamping** in your gateway rules (`nftables` `rt mtu` or `iptables` `--clamp-mss-to-pmtu`) or lower the tunnel interface MTU.

## 5. Check Whether IPv6 Bypasses IPv4 Gateway Rules

If your gateway only intercepts IPv4 traffic while your main router distributes IPv6 SLAAC/DHCPv6 addresses, dual-stack laptops and phones will route IPv6 websites straight out your local ISP connection. Either handle IPv6 explicitly in `ip6` / `inet` rules or disable unwanted IPv6 announcements on that LAN segment.

## FAQ

**1. How quickly can I roll back a single test device if something breaks?**
Switch that single device back to automatic DHCP (or restore its recorded static gateway and DNS). Leaving the main router's DHCP untouched until your single-device test passes ensures nobody else on the network is disrupted.

**2. Seeing Cloudflare or Google Public DNS in the DNS Leak Test—is that a leak?**
Not necessarily. Many tunnels intentionally query public resolvers. A leak to investigate is seeing your local household/city ISP's own DNS servers appearing alongside a remote exit IP.
