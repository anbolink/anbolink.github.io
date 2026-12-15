---
title: Linux Network Gateway
description: Deploy AnBoLink's Linux Network Gateway (side router / transparent proxy) on Debian or Ubuntu amd64/arm64 hosts—comparison with per-device apps, 5-step setup, and operational limits.
---

# Linux Network Gateway

A **Network gateway** (commonly called a **side router** or transparent proxy) runs proxy routing on a single always-on Linux machine. Any LAN device or workstation pointed to it as its default gateway and DNS server routes out transparently—**with zero client software installed on the downstream devices**.

![AnBoLink Network Gateway product page showing multi-device routing and Debian/Ubuntu one-line deployment](/images/en-gateway.png)

*AnBoLink Network Gateway page: centralize routing on one Debian or Ubuntu host for multiple devices*

## Client App per Device vs Linux Network Gateway

If a computer or phone can run the AnBoLink client natively, installing the app gives finer control (app-level routing and TUN mode). Use a **Network gateway** for devices that cannot run apps—or when a team wants zero-config shared routing on a local subnet:

| Comparison | App on Each Device | Linux Network Gateway |
|---|---|---|
| **Setup** | Install and sign in per device | Deploy once on Linux host, point devices to it |
| **Eligible Devices** | Supported OSes (Windows, macOS, Android, Linux) | Any device allowing manual gateway & DNS settings |
| **Routing Granularity** | Supports per-app smart routing | All traffic sent to the gateway routes out together |
| **Region Switching** | Switch anytime on Shared IP plans | **Fixed to one purchased region** per gateway |
| **Maintenance** | Minimal | Requires keeping one Debian / Ubuntu host powered on |
| **Blast Radius** | Stopping affects one device | Host downtime disrupts every device pointed at it |

## Prerequisites Before Deployment

1. **OS & architecture**: **Debian** or **Ubuntu** (`amd64` or `arm64`), such as a small Linux box, mini-PC, soft router, or VM. **AnBoLink does not ship consumer router firmware or router apps.**
2. **Root privileges**: The single-line install command from your dashboard must run as `root`.
3. **Static LAN IP**: Assign a DHCP reservation or static IP (for example `192.168.1.50`) so the gateway address never drifts after reboots.
4. **One fixed region**: Choose your region carefully at checkout on the [Network Gateway page](https://www.anbolink.com/gateway); gateway plans do not switch regions dynamically.

## Five-Step Rollout (Test One Device First)

Before changing your main router's DHCP defaults for an entire office or home, test on a single device first:

1. **Purchase a gateway plan**: Pick a region and cycle on [anbolink.com/gateway](https://www.anbolink.com/gateway). Gateway traffic is metered independently from other plan types.
2. **Reserve the gateway host's LAN IP**: Confirm its static IP (e.g., `192.168.1.50`) and record your baseline network settings on one test device.
3. **Run the one-line root installer**: Copy the plan-specific command from your dashboard and execute it as `root` on the Debian/Ubuntu host. It registers a system service that survives reboots automatically.
4. **Point one test device**: Switch that device to manual IPv4 settings and set both **Default Gateway** and **DNS** to `192.168.1.50`.
5. **Verify both external exit and local LAN access**:
   - Check [DNS Leak Test](https://www.anbolink.com/tools/dns-leak) and [Who Am I](https://www.anbolink.com/tools/who-am-i) to confirm exit IP and DNS match the gateway region;
   - Also verify local LAN resources (printers, NAS, casting) still work as expected;
   - Only after both pass should you consider updating router DHCP settings for additional devices.

## Five Operational Catches to Keep in Mind

- **Single region per gateway**: Every device behind one gateway shares that single purchased region.
- **Always-on dependency**: Powering off the Linux host cuts external connectivity for pointed devices until you revert their gateway/DNS.
- **Set both Gateway and DNS**: Pointing only the default gateway without DNS causes DNS leaks or mismatched resolution.
- **Same-subnet traffic stays local**: LAN-to-LAN traffic (such as reaching a local printer, per RFC 1122) normally stays local, while all external default-gateway traffic goes through the gateway without per-app splits.
- **Self-managed OS**: OS updates, local firewalling, and LAN maintenance remain your responsibility.

If pages stall mid-load or DNS resolves locally after setup, follow our [Linux Network Gateway DNS & MTU Checklist](/guides/linux-network-gateway-dns-mtu-checklist).

## FAQ

**1. Does the gateway survive host reboots automatically?**
Yes. The installer registers a system service that starts automatically after reboot.

**2. How do I cleanly uninstall the gateway later?**
Run the uninstall command listed on your plan's dashboard card (such as `anbo-gateway uninstall`) as `root`; it removes only the gateway service without disturbing unrelated services on the machine.

**3. How many devices can route through one gateway?**
There is no device limit. All pointed devices share that gateway plan's monthly data allowance.

**4. Can one TV or workstation use the gateway while other devices stay direct?**
Yes. Configure the gateway IP and DNS manually only on the devices you want routed, and leave your main router's DHCP settings untouched.
