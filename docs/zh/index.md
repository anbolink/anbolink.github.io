---
layout: home

hero:
  name: "AnBoLink 技术文档"
  text: "通用流量 · 独享原生/住宅/家宽 IP · 代理 IP · 透明网关"
  tagline: "围绕 AnBoLink 四大核心接入方式（共享 IP 流量套餐、独享原生/住宅/家宽 IP、HTTP/SOCKS5 代理 IP、Linux 透明网关）的架构选型、排错指南与开源诊断工具。"
  image:
    src: /logo.png
    alt: AnBoLink
  actions:
    - theme: brand
      text: 产品与接入选型
      link: /zh/products/overview
    - theme: alt
      text: 工程排错指南
      link: /zh/guides/http-proxy-connection-reset-vs-socks5
    - theme: alt
      text: 访问 AnBoLink 官网
      link: https://www.anbolink.com/zh

features:
  - title: 通用流量套餐（共享 IP）
    details: 一个账户不限设备数，支持 Windows / macOS / Android / Linux 与第三方客户端订阅导入，新注册可享一次性 10 GB 体验流量。
    link: /zh/products/shared-data-plans
    linkText: 查看流量套餐说明
  - title: 独享原生 · 住宅 · 家宽 IP
    details: 单人独占 IP 地址与独立流量额度，覆盖原生 IP、住宅 IP 与 ISP 家宽 IP 等出口属性，并支持 AI 专线优化场景。
    link: /zh/products/dedicated-residential-ip
    linkText: 了解独享 IP 方案
  - title: HTTP / SOCKS5 代理 IP
    details: 无需本机启动 VPN 客户端，提供 host:port:user:pass 一行式凭据与来源 IP 白名单，适合指纹浏览器与脚本接入。
    link: /zh/products/http-socks5-proxy
    linkText: 查看代理 IP 接入
  - title: Linux 透明网关
    details: 支持 Debian / Ubuntu（amd64 / arm64）一行 root 命令部署，让局域网或服务器整机通过指定地区统一出站。
    link: /zh/products/linux-network-gateway
    linkText: 查看透明网关手册
  - title: 开源工具 proxy-check-cli
    details: 零外部依赖的 Node.js CLI，本地测试 SOCKS5 与 HTTP CONNECT 握手、核对出口 ASN 并支持直连 DNS 对照。
    link: /zh/cli/getting-started
    linkText: 阅读 CLI 文档
  - title: 浏览器在线检测与排错
    details: 提供 ERR_CONNECTION_RESET 排查、ASN 核对、DNS/MTU 检查指南，并联动 anbolink.com/zh/tools 在线工具。
    link: /zh/tools
    linkText: 查看在线工具
---
