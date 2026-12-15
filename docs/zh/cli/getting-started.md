---
title: proxy-check-cli 快速上手
description: 安装并运行 @anbolink/proxy-check-cli，快速测试 HTTP CONNECT 与 SOCKS5 代理连通性、测量握手耗时并核对出口 IP 与 ASN。
---

# `proxy-check-cli` 快速上手

[`proxy-check-cli`](https://github.com/anbolink/proxy-check-cli) 是一个零第三方依赖的 Node.js（`>= 20`）命令行工具，用来直接验证 **HTTP CONNECT** 和 **SOCKS5**（`socks5://` / `socks5h://`）代理是否可用。

在把代理账号填进指纹浏览器、爬虫脚本或桌面端之前，先用命令行跑一遍，可以立刻把「账号密码/端口写错」「网络链路重置」「浏览器自身代理插件异常」这几类问题拆开定位。

## 安装与运行

克隆仓库后直接用 Node.js 执行：

```bash
git clone https://github.com/anbolink/proxy-check-cli.git
cd proxy-check-cli
node ./bin/proxy-check.mjs --proxy socks5://user:pass@198.51.100.10:1080
```

如果习惯直接敲全局命令：

```bash
npm install -g .
proxy-check --proxy http://user:pass@198.51.100.10:8080 --direct
```

## 支持的代理格式

| 格式 | 示例 | 说明 |
|---|---|---|
| SOCKS5 URL | `socks5://user:pass@203.0.113.5:1080` | 账号密码可选 |
| SOCKS5h URL | `socks5h://user:pass@proxy.example:1080` | 强制走远端域名解析（`ATYP 0x03`） |
| HTTP CONNECT URL | `http://user:pass@203.0.113.5:8080` | 走 HTTP `CONNECT` + Basic 认证 |
| 冒号分隔格式 | `203.0.113.5:1080:user:pass` | 协议取 `--type` 指定值（默认 `socks5`） |
| IPv6 地址 | `[::1]:1080:user:pass` | 支持方括号包裹 IPv6 主机 |

::: tip 凭据安全
无论是终端表格还是 `--json` 输出，明文密码都会自动脱敏为 `***`，发给同事或贴进工单排错也不用担心泄露账号密码。
:::

## 常用排查场景

### 1. 与本机直连对照（`--direct`）

```bash
proxy-check --proxy socks5://user:pass@198.51.100.10:1080 --direct
```

开启 `--direct` 后，CLI 会同时执行一次本机直连探测和本地 DNS 解析（`dns.lookup`），方便你一眼对比代理出口 IP、国家和 ASN 是否真的切过去了。

### 2. 批量检测代理文件（`--file`）

准备 `proxies.txt`（空行和 `#` 开头的注释行会自动忽略）：

```text
# 支持混写标准 URL 和 host:port:user:pass
socks5://alice:secret@198.51.100.10:1080
http://alice:secret@198.51.100.10:8080
203.0.113.20:1080:bob:pass123
```

并发检测：

```bash
proxy-check --file proxies.txt --type socks5 --concurrency 5 --timeout 8000
```

### 3. 纯连通模式，不依赖第三方 IP 接口（`--target`）

如果在内网环境测试，或者外部 IP 查询 API 限流，可直接测目标域名端口的 TCP + 代理握手连通性：

```bash
proxy-check --proxy http://user:pass@198.51.100.10:8080 --target example.com:443
```

### 4. JSON 输出接入脚本（`--json`）

```bash
proxy-check --file proxies.txt --json
```

全部节点通过返回退出码 `0`，任意节点失败返回 `1`。

## 浏览器在线对照工具

如果需要检查 WebRTC 泄漏、DNS 解析出口或不想装终端环境，可搭配 [anbolink.com/zh/tools](https://www.anbolink.com/zh/tools) 上的免费工具一起看：

- [SOCKS5 代理检测](https://www.anbolink.com/zh/tools/socks5-proxy-test)
- [HTTP 代理检测](https://www.anbolink.com/zh/tools/http-proxy-test)
- [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak)
- [ASN 查询](https://www.anbolink.com/zh/tools/asn-lookup)
