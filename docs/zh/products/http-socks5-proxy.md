---
title: HTTP / SOCKS5 代理 IP 接入
description: 无需安装本地 VPN 客户端，使用 host:port:user:pass 或来源 IP 白名单接入 AnBoLink HTTP 与 SOCKS5 独享代理 IP。
---

# HTTP / SOCKS5 代理 IP 接入

AnBoLink 的 **代理 IP（HTTP / SOCKS5）** 接入方式面向指纹浏览器、脚本程序和轻量多环境场景：不用在电脑上启动全局客户端或创建虚拟网卡，直接在工具里填入账密即可走对应的独享 IP 出站。

## 接入方式与管理能力

- **一键复制与批量导入**：控制台直接给出主机、端口、用户名、密码以及 `host:port:user:pass` 一行格式；拥有多个代理 IP 时支持一键批量复制（SOCKS5 与 HTTP 各一组）。
- **一套凭据双协议**：同一个代理包同时支持 **SOCKS5** 和 **HTTP `CONNECT`**，共用同一个独享 IP 与流量额度。
- **来源 IP 白名单**：支持配置最多 10 条来源 IP 或 CIDR 网段（IPv4 掩码不大于 `/16`），命中白名单的机器连接代理可免填用户名密码。
- **密码重置与生效耗时**：可在控制台随时重置代理密码或保存白名单；节点每 **30 秒** 同步一次授权表，修改后约半分钟生效。

## 已明确的能力边界（如实说明）

- **仅支持 TCP（不含 UDP）**：节点代理服务支持 HTTP 与 SOCKS5 TCP 转发，不支持 SOCKS5 UDP `ASSOCIATE`，也不转发基于 UDP 的 QUIC / HTTP3。
- **非轮换住宅代理**：每一份代理 IP 对应固定、单人独占的单个 IP，不做自动高频轮换抓取池。
- **安全出站限制**：统一封禁 SMTP `25` 端口及内网保留 IP 段访问。
- **按节点逐台开通**：代理接入服务在节点侧逐台部署；如果某台节点尚未开通代理服务，控制台会如实提示，不影响其通过客户端或订阅链接使用。

## 排查小贴士：国内网络优先试 SOCKS5

如果从国内直连网络配置指纹浏览器时遇到 HTTP 代理报 `ERR_CONNECTION_RESET`，建议优先改用同一组账密的 **SOCKS5** 接入，并先用命令行 [`proxy-check-cli`](/zh/cli/getting-started) 或 `curl` 验证节点本身是否通畅。详细步骤见：[排查 HTTP 代理 ERR_CONNECTION_RESET 与 SOCKS5 对照](/zh/guides/http-proxy-connection-reset-vs-socks5)。

## 相关工具与产品页

- [AnBoLink 代理 IP 介绍](https://www.anbolink.com/zh/proxy-ip)
- [SOCKS5 代理检测](https://www.anbolink.com/zh/tools/socks5-proxy-test)
- [HTTP 代理检测](https://www.anbolink.com/zh/tools/http-proxy-test)
