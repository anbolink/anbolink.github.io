---
title: 在线网络检测工具总览
description: AnBoLink 提供的免费浏览器在线网络检测工具目录，配合 proxy-check-cli 完整覆盖出口 IP、ASN 归属、DNS 泄漏、WebRTC 泄漏与代理批测场景。
---

# 在线浏览器网络检测工具

开源命令行工具 [`proxy-check-cli`](/zh/cli/getting-started) 适合终端批量检测代理可用性与脚本集成；而需要检查 **真实浏览器环境特征**（例如 WebRTC 是否暴露内网/真实 IP、DNS 实际由哪家解析器查询、当前请求头与 ASN 属性）时，直接搭配 [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) 上的免费浏览器工具效率更高。

![AnBoLink 在线网络工具箱总览页面（出口 IP 已做脱敏示意）](/images/zh-tools.png)

*AnBoLink 在线网络工具箱：覆盖代理批测、ASN 批量核对、DNS 与 WebRTC 泄漏检测以及 AI 支持地区排查*

## CLI 与浏览器工具怎么分工配合？

| 排查需求 | 优先用 `proxy-check-cli`（终端） | 优先用 AnBoLink 在线工具（浏览器） |
|---|---|---|
| 批量验活几十条 HTTP/SOCKS5 代理 | **推荐**：支持 `--file` 并发与 JSON 输出 | 支持单批最多 20 条快速在线测试 |
| 核对浏览器指纹环境是否泄漏真实 IP | 不适用（无浏览器内核环境） | **推荐**：[WebRTC 泄漏检测](https://www.anbolink.com/zh/tools/webrtc-leak) |
| 检查浏览器/网关是否走了本地宽带 DNS | 仅可查本机直连 `dns.lookup` | **推荐**：[DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak) |
| 批量粘贴上百个 IP 查 ASN 归属与段类型 | 支持逐条通过代理探测出口 ASN | **推荐**：[批量 ASN 查询](https://www.anbolink.com/zh/tools/asn-lookup)（一次最多 100 个） |
| 排查为何终端通但浏览器 `ERR_CONNECTION_RESET` | **推荐**：用终端对照分离浏览器问题 | 可辅助验证代理自身在线连通性 |

## 常用在线工具直达清单

| 工具名称 | 核心用途 | 直达地址 |
|---|---|---|
| **SOCKS5 代理检测** | 在线批量测试 SOCKS5 代理可达性、出口 IP 与响应情况 | [anbolink.com/zh/tools/socks5-proxy-test](https://www.anbolink.com/zh/tools/socks5-proxy-test) |
| **HTTP 代理检测** | 在线批量测试 HTTP 代理连通性与返回状态 | [anbolink.com/zh/tools/http-proxy-test](https://www.anbolink.com/zh/tools/http-proxy-test) |
| **DNS 泄漏检测** | 检查浏览器发起随机域名解析时实际命中的 DNS 解析器 | [anbolink.com/zh/tools/dns-leak](https://www.anbolink.com/zh/tools/dns-leak) |
| **WebRTC 泄漏检测** | 排查浏览器 WebRTC ICE 候选是否暴露局域网或真实公网 IP | [anbolink.com/zh/tools/webrtc-leak](https://www.anbolink.com/zh/tools/webrtc-leak) |
| **ASN 查询** | 基于公开 BGP 路由数据批量查看 IP 所属前缀、ASN 与机构 | [anbolink.com/zh/tools/asn-lookup](https://www.anbolink.com/zh/tools/asn-lookup) |
| **Who Am I / 网站眼里的你** | 查看当前公网出口 IP、国家地区与 HTTP 请求头环境信息 | [anbolink.com/zh/tools/who-am-i](https://www.anbolink.com/zh/tools/who-am-i) |
| **IP 查询** | 单条或当前连接 IP 归属与网络属性查询 | [anbolink.com/zh/tools/ip-lookup](https://www.anbolink.com/zh/tools/ip-lookup) |
| **端口检测** | 验证指定公网主机与 TCP 端口从外部是否可达 | [anbolink.com/zh/tools/port-check](https://www.anbolink.com/zh/tools/port-check) |
| **延迟与连通性测试** | 检查目标地址连通与基础延迟表现 | [anbolink.com/zh/tools/latency-test](https://www.anbolink.com/zh/tools/latency-test) |
| **全部工具目录** | 完整工具导航（含常见 IP 段分析与 AI 支持地区参考） | [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) |
