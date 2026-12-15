---
layout: home

hero:
  name: "AnBoLink 技术文档"
  text: "开源代理检测工具与网络排错手册"
  tagline: "在终端一键验证 HTTP CONNECT 与 SOCKS5 代理连通性，排查连接重置、核对 ASN 归属并审计 Linux 网络网关。"
  image:
    src: /logo.png
    alt: AnBoLink
  actions:
    - theme: brand
      text: CLI 快速上手
      link: /zh/cli/getting-started
    - theme: alt
      text: 工程排错指南
      link: /zh/guides/http-proxy-connection-reset-vs-socks5
    - theme: alt
      text: 在线检测工具
      link: https://www.anbolink.com/zh/tools

features:
  - title: 零依赖代理检测 CLI
    details: 原生实现 RFC 1928/1929 SOCKS5 与 HTTP CONNECT 握手，自动脱敏密码，支持直连对照与 JSON 输出。
    link: /zh/cli/getting-started
    linkText: 查看 CLI 文档
  - title: 实战排错清单
    details: 覆盖 HTTP 代理 ERR_CONNECTION_RESET 排查、ASN 与家宽 IP 核对、Linux 透明网关 DNS/MTU 检查。
    link: /zh/guides/http-proxy-connection-reset-vs-socks5
    linkText: 阅读排错指南
  - title: 配套浏览器工具
    details: 不想装命令行工具时，可直接在 anbolink.com/zh/tools 免费测试 SOCKS5、HTTP 代理、DNS 与 WebRTC 泄漏。
    link: /zh/tools
    linkText: 查看在线工具
---
