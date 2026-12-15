---
title: Linux 透明网关（网络网关）
description: 在 Debian 或 Ubuntu（amd64 / arm64）主机上一行命令部署 AnBoLink Linux 透明网关，实现局域网与工作站统一出站。
---

# Linux 透明网关（网络网关）

**透明网关（Network gateway / 旁路由）**将转发能力部署在一台独立的 Linux 主机上，局域网里的设备或该主机上的无头服务不需要各自装客户端，把网关/旁路由指向这台机器即可统一走指定出口。

## 系统要求与部署特性

- **支持系统与架构**：**Debian** 或 **Ubuntu**（支持 `amd64` 与 `arm64` 架构）。
- **一键部署**：在控制台获取对应套餐的安装命令，以 `root` 权限一行执行即可完成安装与配置，无需刷第三方路由器固件。
- **整台绑定单地区**：每份透明网关套餐绑定其指定地区作为出口（早期未指定地区的全区域套餐固定走订阅内首条节点），不支持在网关内动态切换多地区。
- **独立流量额度**：透明网关的流量消耗与共享 IP、独享 IP、代理 IP 互相独立统计。

## 部署后必做的 3 项验证

1. 在 Linux 网关本机确认 `net.ipv4.ip_forward` 开启与服务运行正常；
2. 对照 [Linux 透明网关 DNS 泄漏与 MTU 排错清单](/zh/guides/linux-network-gateway-dns-mtu-checklist) 检查是否有 DNS 绕过、MTU 分片黑洞或 IPv6 泄漏；
3. 在接入该网关的设备上打开 [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak) 与 [Who Am I](https://www.anbolink.com/zh/tools/who-am-i)，确认看到的出口 IP 与 DNS 解析地区一致。

## 相关链接

- [AnBoLink 透明网关产品页](https://www.anbolink.com/zh/gateway)
- [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak)
- [Linux 透明网关排错清单](/zh/guides/linux-network-gateway-dns-mtu-checklist)
