---
title: 在线网络检测工具总览
description: AnBoLink 提供的免费浏览器在线网络检测工具列表，与 proxy-check-cli 搭配检查 SOCKS5、HTTP 代理、DNS 与 WebRTC 泄漏及 ASN 信息。
---

# 在线浏览器网络检测工具

[`proxy-check-cli`](https://github.com/anbolink/proxy-check-cli) 适合终端批量检测和脚本自动化；而在排查真实浏览器环境（如 DNS 解析出口、WebRTC 候选地址、请求头与 ASN 属性）时，搭配 [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) 上的免费在线工具会直观得多：

| 在线工具 | 主要用途 | 直达链接 |
|---|---|---|
| **SOCKS5 代理检测** | 在浏览器中验证 SOCKS5 代理可达性与出口 IP | [anbolink.com/zh/tools/socks5-proxy-test](https://www.anbolink.com/zh/tools/socks5-proxy-test) |
| **HTTP 代理检测** | 测试 HTTP 代理连通性与返回头 | [anbolink.com/zh/tools/http-proxy-test](https://www.anbolink.com/zh/tools/http-proxy-test) |
| **DNS 泄漏检测** | 核查 DNS 查询是否绕过隧道走本地运营商 | [anbolink.com/zh/tools/dns-leak](https://www.anbolink.com/zh/tools/dns-leak) |
| **WebRTC 泄漏检测** | 检查浏览器 WebRTC 是否暴露真实局域网或公网 IP | [anbolink.com/zh/tools/webrtc-leak](https://www.anbolink.com/zh/tools/webrtc-leak) |
| **ASN 查询** | 查询自治系统编号、所属机构与网络类型 | [anbolink.com/zh/tools/asn-lookup](https://www.anbolink.com/zh/tools/asn-lookup) |
| **Who Am I** | 查看当前公网 IP 与请求头指纹基础信息 | [anbolink.com/zh/tools/who-am-i](https://www.anbolink.com/zh/tools/who-am-i) |
| **端口检测** | 检查目标主机与 TCP 端口从公网是否可达 | [anbolink.com/zh/tools/port-check](https://www.anbolink.com/zh/tools/port-check) |
| **全部工具目录** | 包含批量 IP 查询与更多网络检测工具 | [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) |
