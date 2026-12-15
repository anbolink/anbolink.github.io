---
title: 独享原生 · 住宅 · 家宽 IP
description: AnBoLink 独享固定 IP、原生 IP、住宅 IP 与 ISP 家宽 IP 方案说明：单人独占 IP、独立订阅与流量额度，支持 AI 专线优化场景。
---

# 独享原生 · 住宅 · 家宽 IP

当你的工作流、服务器白名单或 AI 工具会话需要一个**长期固定、且不与其他人共用**的出口地址时，应当使用**独享 IP（固定 IP）**套餐。

## 理清三个概念：独享、住宅、家宽

在 AnBoLink 体系中，「独享」描述的是**使用权归属**，「原生 / 住宅 / 家宽」描述的是**IP 的网络出口属性**：

- **独享原生 IP**：单人独占使用，且 IP 注册归属与所在地区一致。
- **住宅 IP / ISP 家宽 IP**：出口地址属于面向家庭/固网宽带运营商（ISP）分配的网段，而非常见的公有云机房段。
- **AI 专线优化**：以住宅 IP 出口为基础针对 AI 使用场景做的线路封装。需要明确的是，各 AI 平台的访问政策由平台自行决定，不保证特定平台一定可用，使用时请遵守对应平台服务条款。

你随时可以用 [如何用 ASN 与路由特征区分数据中心 IP 与家宽 IP](/zh/guides/verify-isp-residential-ip-asn) 里的方法，或在线工具 [ASN 查询](https://www.anbolink.com/zh/tools/asn-lookup) 自行核对任意节点的 ASN 组织。

## 独享 IP 订阅机制

- **按 IP 独立计费与管理**：每个独享 IP 拥有自己独立的订阅链接与流量额度，不会并入共享流量套餐里。
- **续费与宽限期不换 IP**：对已有独享 IP 续费会顺延到期时间，IP 地址保持不变；过期后在宽限期内续费买回同样保留原 IP。
- **兼容代理凭据**：在已开通代理服务的节点上，同一份独享 IP 在有订阅链接的同时也可生成 HTTP/SOCKS5 代理账号，两端共用该 IP 的同一份流量额度。

## 相关页面

- [AnBoLink 固定 IP / 住宅 IP 介绍](https://www.anbolink.com/zh/residential-ip)
- [AI 专线优化说明](https://www.anbolink.com/zh/ai)
- [ASN 查询工具](https://www.anbolink.com/zh/tools/asn-lookup)
