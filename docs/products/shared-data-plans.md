---
title: Shared IP Data Plans
description: Guide to AnBoLink Shared IP Data Plans across Windows, macOS, Android, Linux, Chrome extension, third-party subscriptions, pending activation, and queued plans.
---

# Shared IP Data Plans

**Shared IP Data Plans** provide flexible, multi-device connectivity when you want to switch between regions freely without pinning a single dedicated address. Many customers share the same pool of exit nodes, so the visible public IP can vary across regions and sessions.

![AnBoLink Pricing & Data Plans page showing Shared IP tiers and navigation to Dedicated, Proxy, and Gateway plans](/images/en-pricing.png)

*AnBoLink Data Plans page displaying Shared IP billing cycles, the 10 GB sign-up trial, and dedicated access tabs*

## Supported Clients & Third-Party Ecosystem

One account supports **unlimited devices** simultaneously drawing on the active plan's balance:

- **Official clients**: Native apps for **Windows**, **macOS**, **Android**, and **Linux** ([anbolink.com/download](https://www.anbolink.com/download)), featuring app-level smart routing and TUN mode for programs that ignore system proxy variables.
- **Browser extension**: Chrome extension paired with the local native host to route browser traffic independently.
- **Third-party subscription import**: Active Shared IP plans expose standard subscription URLs compatible with **Clash / Mihomo**, **sing-box**, and **Shadowrocket**.

## Registration Trial, Pending Activation & Queuing Rules

### 1. One-time 10 GB registration trial
New accounts receive **10 GB** of free Shared IP data once upon registration, valid for **1 month**. Test your client setup and local routing before committing to a longer cycle or a single-region Dedicated IP.

### 2. Manual activation (`pending` state)
Newly purchased plans—or data claimed from your invite traffic balance—do not immediately burn validity days at checkout. They enter a `pending` state until you click **Activate** in your account dashboard, allowing you to stage renewals ahead of time.

### 3. Automatic queuing (`queued` state)
If you buy another non-stackable Shared IP plan while a paid Shared IP plan is already active, the new plan enters a `queued` state automatically:
- It activates automatically when the current Shared IP plan expires, exhausts its total data limit, or is canceled/invalidated.
- Monthly-reset plans whose current month's quota runs out early do **not** yield early—either wait for the monthly reset or purchase a top-up data pack.
- Dedicated IPs, HTTP/SOCKS5 proxies, and Network gateways do not enter the Shared IP queue.

## Shared IP vs Dedicated IP: Quick Decision Table

| Requirement | Recommended Choice | Why |
|---|---|---|
| Everyday browsing and viewing sites across regions | Shared IP Data Plan | No fixed address needed; switch regions freely |
| Switching between multiple countries every few days | Shared IP Data Plan | Dedicated IPs are locked to one purchased region |
| Registering an address on a server or admin allowlist | [Dedicated IP](/products/dedicated-residential-ip) | Shared exits change and are shared with other customers |
| Accounts sensitive to frequent login-location changes | [Dedicated IP](/products/dedicated-residential-ip) | Single-tenant IP isolates your traffic from neighbors |
| Per-profile isolation in fingerprint browsers or scripts | [HTTP / SOCKS5 Proxy](/products/http-socks5-proxy) | Direct credentials with no system VPN client required |

## Verifying Your Connection

Once connected, verify your active exit IP and DNS routing:
- Open [Who Am I](https://www.anbolink.com/tools/who-am-i)
- Run [DNS Leak Test](https://www.anbolink.com/tools/dns-leak)
- Or run `curl https://www.anbolink.com/ip` from a terminal.

## FAQ

**1. Can Shared IP data be spent on Dedicated IP or HTTP/SOCKS5 proxy connections?**
No. Shared IP, Dedicated IP, HTTP/SOCKS5 proxy, and Network gateway balances are completely separate.

**2. Is there a limit on concurrent laptops or phones under one account?**
No. One account allows unlimited devices; all connected devices share the active plan's traffic allowance.

**3. Why does my newly purchased second Shared IP plan show as "Queued" without a subscription URL?**
Because another paid Shared IP plan is currently active. Once the active plan expires or finishes its total quota, the queued plan activates automatically and exposes its subscription URL.

**4. What happens if I run out of monthly data mid-cycle on an active Shared IP plan?**
You can buy a one-time data top-up pack from the account dashboard without replacing your main subscription.
