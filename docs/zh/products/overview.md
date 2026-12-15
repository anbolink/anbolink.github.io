---
title: 产品架构与接入方式选型总览
description: 对比 AnBoLink 四大核心接入产品：通用流量套餐（共享 IP）、独享原生/住宅/家宽 IP、HTTP/SOCKS5 代理 IP 与 Linux 透明网关。
---

# 产品架构与接入方式选型总览

AnBoLink 将网络接入拆分为四类清晰的**流量套餐（接入方式）**，各自对应不同的客户端形态、IP 隔离级别与适用场景。先对齐业务需求再选型，比拿同一种方案硬套所有场景更省心。

## 四大核心接入方式对比

| 产品类型 | IP 独占性 | 接入方式 | 适合场景 | 官网详情 |
|---|---|---|---|---|
| **通用流量套餐（共享 IP）** | 共享 IP 池 | 客户端（Windows / macOS / Android / Linux）或订阅链接 | 日常多设备联网、跨地区灵活切换 | [anbolink.com/zh/pricing](https://www.anbolink.com/zh/pricing) |
| **独享原生 · 住宅 · 家宽 IP** | 单人独占 **固定 IP** | 独立订阅链接（部分节点同步提供 HTTP/SOCKS5 凭据） | 需要固定出口身份、长期稳定登录、AI 专线优化 | [anbolink.com/zh/residential-ip](https://www.anbolink.com/zh/residential-ip) |
| **HTTP / SOCKS5 代理 IP** | 单人独占 **固定 IP** | `host:port:user:pass` 或来源 IP 白名单（免装 VPN） | 指纹浏览器、脚本程序、单环境单 IP 隔离 | [anbolink.com/zh/proxy-ip](https://www.anbolink.com/zh/proxy-ip) |
| **Linux 透明网关** | 网关整机统一出口 | Debian / Ubuntu（`amd64` / `arm64`）一行命令部署 | 局域网多设备无感接入、工作站集群或内网服务器 | [anbolink.com/zh/gateway](https://www.anbolink.com/zh/gateway) |

## 全平台通用规则

- **四类流量额度各自独立**：共享 IP 套餐、独享 IP、代理 IP 与透明网关的流量余额互不混用、独立计费。
- **一个账户不限设备数**：面向客户端和订阅的套餐不限制同时登录或绑定的设备数量。
- **固定 IP 非轮换池**：独享 IP 与代理 IP 均为单人独占的固定地址，续费不换 IP，宽限期内续费也可原 IP 买回。
- **AI 专线优化口径**：AI 专线优化基于住宅 IP 出口封装；各 AI 平台的访问与风控策略由平台自行决定，请遵守各平台服务条款。

## 一分钟快速选型

1. **多设备日常切换地区使用**：选 [通用流量套餐（共享 IP）](/zh/products/shared-data-plans)（新注册送一次 **10 GB** 体验流量，有效期 1 个月）。
2. **要求单人独占、出口地区和属性固定不变**：选 [独享原生 · 住宅 · 家宽 IP](/zh/products/dedicated-residential-ip)。
3. **跑指纹浏览器或自动化脚本，不想在本机开全局客户端**：选 [HTTP / SOCKS5 代理 IP](/zh/products/http-socks5-proxy)。
4. **希望局域网设备或服务器不开客户端就统一出站**：部署 [Linux 透明网关](/zh/products/linux-network-gateway)。
