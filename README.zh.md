<p align="center">
  <a href="./README.md">English</a> | <b>简体中文</b>
</p>

<p align="center">
  <img src="./docs/public/logo.png" width="64" height="64" alt="安泊 VPN" />
</p>

<h1 align="center">安泊 VPN 技术文档</h1>

<p align="center">
  <b>通用流量套餐（共享 IP） · 独享原生/住宅/家宽 IP · HTTP/SOCKS5 代理 IP · Linux 透明网关</b><br>
  安泊 VPN 中英双语技术文档、工程排错清单与配套网络检测工具导航。
</p>

<p align="center">
  <a href="https://www.anbolink.com/zh"><b>安泊 VPN 官网</b></a>
  &nbsp;·&nbsp;
  <a href="https://anbolink.github.io/zh/"><b>简体中文文档</b></a>
  &nbsp;·&nbsp;
  <a href="https://anbolink.github.io/"><b>English Docs</b></a>
  &nbsp;·&nbsp;
  <a href="https://www.anbolink.com/zh/tools"><b>在线网络工具</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/anbolink/proxy-check-cli"><b>proxy-check-cli</b></a>
</p>

---

<p align="center">
  <img src="./docs/public/images/zh-home.png" alt="安泊 VPN 官网首页与四大接入能力" />
</p>

## 四大核心接入方式

安泊 VPN 按实际场景将网络接入拆分为四类独立产品，各自拥有独立的计费与流量额度：

| 接入方式 | 核心特点 | 技术文档 | 官网页面 |
|---|---|---|---|
| **通用流量套餐（共享 IP）** | 一个账户不限设备（Windows / macOS / Android / Linux、Chrome 扩展及 Clash / sing-box / Shadowrocket 订阅），注册送一次性 **10 GB** 体验流量（有效期 1 个月） | [共享 IP 套餐说明](https://anbolink.github.io/zh/products/shared-data-plans) | [流量套餐与价格](https://www.anbolink.com/zh/pricing) |
| **独享原生 · 住宅 · 家宽 IP** | 单人独占 **固定 IP**，购买后绑定选定地区，覆盖原生、住宅与 ISP 家宽类型及 AI 专线优化场景 | [独享 IP 技术文档](https://anbolink.github.io/zh/products/dedicated-residential-ip) | [固定 IP / 住宅 IP](https://www.anbolink.com/zh/residential-ip) |
| **HTTP / SOCKS5 代理 IP** | 提供即拿即用的 `host:port:user:pass` 一行凭据与来源 IP 白名单，免装本机客户端，一套凭据同时支持 HTTP `CONNECT` 与 SOCKS5 | [代理 IP 接入指南](https://anbolink.github.io/zh/products/http-socks5-proxy) | [代理 IP 页面](https://www.anbolink.com/zh/proxy-ip) |
| **Linux 透明网关** | 支持 Debian / Ubuntu（`amd64` / `arm64`）一行 root 命令部署，让局域网设备或服务器统一从指定地区出站 | [透明网关手册](https://anbolink.github.io/zh/products/linux-network-gateway) | [透明网关页面](https://www.anbolink.com/zh/gateway) |

想一次对比四种方案的适用边界，先看 [产品架构与接入方式选型总览](https://anbolink.github.io/zh/products/overview)。

## 工程排错指南与开源 CLI

- [**排查 HTTP 代理 `ERR_CONNECTION_RESET` 与 SOCKS5 对照**](https://anbolink.github.io/zh/guides/http-proxy-connection-reset-vs-socks5) — 坚持单一变量原则，用终端隔离浏览器代理插件与链路重置问题。
- [**如何用 ASN 与路由特征区分数据中心 IP 与家宽 IP**](https://anbolink.github.io/zh/guides/verify-isp-residential-ip-asn) — 结合 RDAP/WHOIS、双库标签与实际应用反馈的三层核验框架。
- [**Linux 透明网关 DNS 泄漏与 MTU 排错清单**](https://anbolink.github.io/zh/guides/linux-network-gateway-dns-mtu-checklist) — 分步检查内核转发、DNS 泄漏、TCP MSS clamping 与 IPv6 绕过。
- [**`proxy-check-cli` 快速上手**](https://anbolink.github.io/zh/cli/getting-started) 与 [**SOCKS5 与 HTTP CONNECT 协议解析**](https://anbolink.github.io/zh/cli/protocols) — 零依赖 Node.js 代理自检命令行工具（[`anbolink/proxy-check-cli`](https://github.com/anbolink/proxy-check-cli)）。

## 免费浏览器在线检测工具

不方便开终端时，可直接在 [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) 免费测试：

| 在线工具 | 主要用途 | 直达链接 |
|---|---|---|
| **SOCKS5 代理检测** | 在线批量测试 SOCKS5 代理连通性与出口地址 | [anbolink.com/zh/tools/socks5-proxy-test](https://www.anbolink.com/zh/tools/socks5-proxy-test) |
| **HTTP 代理检测** | 检查 HTTP 代理可达性与返回状态 | [anbolink.com/zh/tools/http-proxy-test](https://www.anbolink.com/zh/tools/http-proxy-test) |
| **DNS 泄漏检测** | 核对浏览器 DNS 解析请求是否泄漏到本地宽带 | [anbolink.com/zh/tools/dns-leak](https://www.anbolink.com/zh/tools/dns-leak) |
| **WebRTC 泄漏检测** | 检查 WebRTC 是否暴露局域网或真实公网 IP | [anbolink.com/zh/tools/webrtc-leak](https://www.anbolink.com/zh/tools/webrtc-leak) |
| **ASN 查询** | 基于公开 BGP 路由一次批量查看最多 100 个 IP 的 ASN 归属 | [anbolink.com/zh/tools/asn-lookup](https://www.anbolink.com/zh/tools/asn-lookup) |
| **Who Am I** | 查看当前出口 IP、地区与请求头信息 | [anbolink.com/zh/tools/who-am-i](https://www.anbolink.com/zh/tools/who-am-i) |

## 常见问题（FAQ）

**一个账户能登录几台设备？有免费试用吗？**
客户端与订阅类套餐遵循一个账户不限设备数。新用户注册即可获赠一次 **10 GB** 免费体验流量，有效期 **1 个月**。

**共享 IP、独享 IP、代理 IP 和透明网关的流量额度是通用的吗？**
不通用。四类接入方式各自拥有独立的流量余额，互不抵扣。

**HTTP / SOCKS5 代理支持 UDP 或自动轮换 IP 吗？**
不支持。节点代理服务仅处理 TCP 流量（不支持 SOCKS5 UDP 及基于 UDP 的 QUIC），且每份代理对应固定、单人独占的单个 IP，不做高频轮换池。

**AI 专线优化能保证访问特定平台或承诺速度吗？**
不能保证。AI 专线优化是在住宅或家宽出口基础上做的线路封装，各 AI 平台的访问政策由平台自行决定，请遵守各平台服务条款；文档与官网均不承诺具体速度、延迟或可用率。价格随地区和周期调整，以 [官网流量套餐页](https://www.anbolink.com/zh/pricing) 为准。

<details>
<summary>本地开发与构建命令</summary>

```bash
npm ci
npm run docs:dev
npm run docs:build
```

</details>
