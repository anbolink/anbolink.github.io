<p align="center">
  <b>English</b> | <a href="./README.zh.md">简体中文</a>
</p>

<p align="center">
  <img src="./docs/public/logo.png" width="64" height="64" alt="AnboVPN" />
</p>

<h1 align="center">AnboVPN Technical Docs</h1>

<p align="center">
  <b>Shared IP Data Plans · Dedicated Native, Residential &amp; ISP Residential IPs · HTTP/SOCKS5 Proxies · Linux Network Gateways</b><br>
  Bilingual engineering documentation, real-world debugging checklists, and companion network tools for AnboVPN.
</p>

<p align="center">
  <a href="https://www.anbolink.com/"><b>Official Website</b></a>
  &nbsp;·&nbsp;
  <a href="https://anbolink.github.io/"><b>English Docs</b></a>
  &nbsp;·&nbsp;
  <a href="https://anbolink.github.io/zh/"><b>简体中文文档</b></a>
  &nbsp;·&nbsp;
  <a href="https://www.anbolink.com/tools"><b>Online Network Tools</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/anbolink/proxy-check-cli"><b>proxy-check-cli</b></a>
</p>

---

<p align="center">
  <img src="./docs/public/images/en-home.png" alt="AnboVPN official website overview" />
</p>

## Core Access Modes

AnboVPN separates network connectivity into four independent access modes, each metered with its own traffic balance:

| Access Mode | Key Characteristics | Documentation | Official Page |
|---|---|---|---|
| **Shared IP Data Plans** | Unlimited devices across Windows, macOS, Android, Linux, Chrome extension, and Clash / sing-box / Shadowrocket subscriptions; includes a one-time **10 GB** free trial (valid for 1 month) | [Shared IP Guide](https://anbolink.github.io/products/shared-data-plans) | [Pricing & Plans](https://www.anbolink.com/pricing) |
| **Dedicated Native & ISP Residential IPs** | Single-tenant **Dedicated IP** bound to one chosen region, with Native, Residential, and ISP residential exit options and AI-optimized routes | [Dedicated IP Guide](https://anbolink.github.io/products/dedicated-residential-ip) | [Dedicated IP](https://www.anbolink.com/residential-ip) |
| **HTTP / SOCKS5 Proxy Access** | Ready-to-use `host:port:user:pass` credentials and source IP allowlists (no local VPN client required); dual HTTP `CONNECT` &amp; SOCKS5 TCP support | [Proxy Access Guide](https://anbolink.github.io/products/http-socks5-proxy) | [HTTP/SOCKS5 Proxy](https://www.anbolink.com/proxy-ip) |
| **Linux Network Gateway** | One-command root setup on Debian or Ubuntu (`amd64` / `arm64`) to route LAN devices or servers through one assigned region | [Network Gateway Guide](https://anbolink.github.io/products/linux-network-gateway) | [Network Gateway](https://www.anbolink.com/gateway) |

See [Architecture & Access Mode Selection Overview](https://anbolink.github.io/products/overview) for a full comparison table and selection checklist.

## Engineering Guides & Open-Source CLI

- [**Fixing `ERR_CONNECTION_RESET` on HTTP Proxies vs SOCKS5**](https://anbolink.github.io/guides/http-proxy-connection-reset-vs-socks5) — Step-by-step terminal vs browser isolation workflow.
- [**How to Verify ISP Residential IP vs Datacenter IP Using ASN**](https://anbolink.github.io/guides/verify-isp-residential-ip-asn) — Three-layer evidence model (RDAP/WHOIS, IP intelligence databases, application logs).
- [**Linux Network Gateway DNS Leak & MTU Troubleshooting Checklist**](https://anbolink.github.io/guides/linux-network-gateway-dns-mtu-checklist) — Kernel forwarding, DNS leaks, path MTU clamping, and IPv6 checks.
- [**`proxy-check-cli` Getting Started**](https://anbolink.github.io/cli/getting-started) &amp; [**SOCKS5 vs HTTP CONNECT Protocol Details**](https://anbolink.github.io/cli/protocols) — Zero-dependency Node.js CLI ([`anbolink/proxy-check-cli`](https://github.com/anbolink/proxy-check-cli)) for verifying proxies from the terminal.

## Free Browser-Based Network Tools

Run quick diagnostics directly in your browser at [anbolink.com/tools](https://www.anbolink.com/tools):

| Tool | Purpose | Link |
|---|---|---|
| **SOCKS5 Proxy Test** | Batch-test SOCKS5 reachability and exit IP online | [anbolink.com/tools/socks5-proxy-test](https://www.anbolink.com/tools/socks5-proxy-test) |
| **HTTP Proxy Test** | Verify HTTP proxy connectivity and response headers | [anbolink.com/tools/http-proxy-test](https://www.anbolink.com/tools/http-proxy-test) |
| **DNS Leak Test** | Check which DNS resolvers respond to browser lookups | [anbolink.com/tools/dns-leak](https://www.anbolink.com/tools/dns-leak) |
| **WebRTC Leak Test** | Detect local or public IP exposure via WebRTC | [anbolink.com/tools/webrtc-leak](https://www.anbolink.com/tools/webrtc-leak) |
| **ASN Lookup** | Inspect BGP prefixes and ASN ownership for up to 100 IPs | [anbolink.com/tools/asn-lookup](https://www.anbolink.com/tools/asn-lookup) |
| **Who Am I** | Inspect current exit IP, geolocation, and HTTP headers | [anbolink.com/tools/who-am-i](https://www.anbolink.com/tools/who-am-i) |

## FAQ

**How many devices can I use under one account, and is there a free trial?**
One AnboVPN account has no device limit across supported client and subscription plans. New accounts receive a one-time **10 GB** free data allowance upon sign-up, valid for **1 month**.

**Do Shared IP, Dedicated IP, HTTP/SOCKS5 proxy, and Network gateway plans share the same data balance?**
No. Each of the four access modes keeps its own independent data balance and does not deduct from the others.

**Does HTTP/SOCKS5 proxy access support UDP or rotating IPs?**
No. AnboVPN's HTTP/SOCKS5 proxy service supports TCP connections only (no SOCKS5 UDP `ASSOCIATE` or QUIC/HTTP3 over UDP), and each proxy resource maps to a single fixed Dedicated IP rather than a rotating pool.

**What does "AI-optimized routes" guarantee?**
Selected residential and ISP residential Dedicated IP and proxy plans are packaged for AI workflows. Each AI platform determines its own access policy, so availability on any specific platform is not guaranteed, and AnboVPN does not publish or promise speed, latency, or uptime numbers. Prices vary by region and cycle—check [anbolink.com/pricing](https://www.anbolink.com/pricing) for current figures.

<details>
<summary>Local Development &amp; Build Commands</summary>

```bash
npm ci
npm run docs:dev
npm run docs:build
```

</details>
