---
title: Online Browser-Based Network Tools
description: Companion browser diagnostics at anbolink.com/tools for SOCKS5 & HTTP proxy batch checks, DNS leak, WebRTC leak, and bulk ASN inspection.
---

# Online Browser-Based Network Tools

While [`proxy-check-cli`](/cli/getting-started) handles terminal batch checks and CI automation, inspecting **live browser behavior**—DNS resolvers, WebRTC ICE candidates, HTTP request headers, and bulk ASN lookups—is faster and clearer in a browser at [anbolink.com/tools](https://www.anbolink.com/tools).

![AnBoLink Online Network Tools directory showing diagnostics cards (public IP masked)](/images/en-tools.png)

*AnBoLink Online Network Tools: batch proxy testing, bulk ASN lookup, DNS & WebRTC leak audits, and IP inspection*

## When to Use the CLI vs Browser Tools

| Task | `proxy-check-cli` (Terminal) | AnBoLink Browser Tools |
|---|---|---|
| Bulk-test dozens of HTTP/SOCKS5 proxies | **Best fit**: concurrent `--file` & JSON output | Supports quick online batches up to 20 proxies |
| Detect real local/public IP exposure via WebRTC | Not applicable (no browser engine) | **Best fit**: [WebRTC Leak Test](https://www.anbolink.com/tools/webrtc-leak) |
| Audit actual DNS resolvers used by a browser or gateway | Only checks local `dns.lookup` | **Best fit**: [DNS Leak Test](https://www.anbolink.com/tools/dns-leak) |
| Bulk-check ASN ownership for up to 100 IPs | Probes active proxies one by one | **Best fit**: [Bulk ASN Lookup](https://www.anbolink.com/tools/asn-lookup) |
| Isolate browser plugin issues from proxy health | **Best fit**: bypasses browser wrappers | Cross-checks proxy reachability independently |

## Tool Directory

| Tool | Purpose | Link |
|---|---|---|
| **SOCKS5 Proxy Test** | Batch-test SOCKS5 reachability, exit IP, and response status online | [anbolink.com/tools/socks5-proxy-test](https://www.anbolink.com/tools/socks5-proxy-test) |
| **HTTP Proxy Test** | Batch-test HTTP proxy connectivity and response behavior | [anbolink.com/tools/http-proxy-test](https://www.anbolink.com/tools/http-proxy-test) |
| **DNS Leak Test** | Inspect which DNS resolvers respond to random browser queries | [anbolink.com/tools/dns-leak](https://www.anbolink.com/tools/dns-leak) |
| **WebRTC Leak Test** | Detect local or real public IP candidates exposed via WebRTC | [anbolink.com/tools/webrtc-leak](https://www.anbolink.com/tools/webrtc-leak) |
| **ASN Lookup** | Look up BGP prefixes, ASN numbers, and organization names in bulk | [anbolink.com/tools/asn-lookup](https://www.anbolink.com/tools/asn-lookup) |
| **Who Am I** | Inspect current exit IP, geolocation, and request headers | [anbolink.com/tools/who-am-i](https://www.anbolink.com/tools/who-am-i) |
| **IP Lookup** | Detailed IP attribution and network metadata check | [anbolink.com/tools/ip-lookup](https://www.anbolink.com/tools/ip-lookup) |
| **Port Check** | Check external reachability of a public host and TCP port | [anbolink.com/tools/port-check](https://www.anbolink.com/tools/port-check) |
| **Latency Test** | Measure basic connection reachability and response timing | [anbolink.com/tools/latency-test](https://www.anbolink.com/tools/latency-test) |
| **All Tools** | Full diagnostic directory including IP range analytics & AI region checks | [anbolink.com/tools](https://www.anbolink.com/tools) |
