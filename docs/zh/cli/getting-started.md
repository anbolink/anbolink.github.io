---
title: proxy-check-cli 快速上手
description: 安装并运行开源零依赖工具 @anbolink/proxy-check-cli，批量检测 HTTP CONNECT 与 SOCKS5 代理连通性、握手耗时、出口 IP 与 ASN 归属。
---

# `proxy-check-cli` 快速上手

[`proxy-check-cli`](https://github.com/anbolink/proxy-check-cli) 是 AnBoLink 开源的零第三方依赖 Node.js（`>= 20`）命令行工具，用来直接验证 **HTTP CONNECT** 和 **SOCKS5**（`socks5://` / `socks5h://`）代理的握手连通性与出口信息。

在把代理凭据写入指纹浏览器、桌面客户端或自动化脚本前，先用 CLI 批量自检一次，可以第一时间筛掉账号过期、密码特殊字符未转义、端口填反或中间链路 Reset 等问题。

![AnBoLink 在线 SOCKS5 代理检测工具（适合免装终端时浏览器快速核验）](/images/zh-socks5-test.png)

*本地终端批测可使用 `proxy-check-cli`，无需终端时也可直接用 AnBoLink 浏览器端在线检测工具*

## 安装与运行

无需安装第三方 npm 运行时依赖，克隆仓库后即可使用 Node.js 直接运行：

```bash
git clone https://github.com/anbolink/proxy-check-cli.git
cd proxy-check-cli
node ./bin/proxy-check.mjs --proxy socks5://user:pass@198.51.100.10:1080
```

如需在任意目录作为全局命令调用：

```bash
npm install -g .
proxy-check --proxy http://user:pass@198.51.100.10:8080 --direct
```

## 兼容的代理格式

| 格式写法 | 示例 | 说明 |
|---|---|---|
| SOCKS5 URL | `socks5://user:pass@203.0.113.5:1080` | 用户名与密码可选 |
| SOCKS5h URL | `socks5h://user:pass@proxy.example:1080` | 强制走代理端远程域名解析（`ATYP 0x03`） |
| HTTP CONNECT URL | `http://user:pass@203.0.113.5:8080` | 通过 HTTP `CONNECT` + Basic 认证建隧道 |
| 冒号分隔批量行 | `203.0.113.5:1080:user:pass` | 协议取 `--type` 参数（默认为 `socks5`） |
| IPv6 字面量 | `[2001:db8::1]:1080:user:pass` | 支持方括号包裹 IPv6 地址，密码含冒号也可正确解析 |

::: tip 凭据自动脱敏保护
无论是控制台对齐表格还是 `--json` 输出，明文密码都会统一脱敏为 `***`（例如 `socks5://alice:***@198.51.100.10:1080`），方便把排查输出直接贴进团队工单或日志中。
:::

## 核心用法与输出示例

### 1. 单个或同时对比两个协议 + 本机直连基准（`--direct`）

```bash
proxy-check \
  -p socks5://alice:secret@198.51.100.10:1080 \
  -p http://alice:secret@198.51.100.10:8080 \
  --direct
```

典型终端输出示例：

```text
STATUS  PROXY                                     LATENCY  EXIT IP        COUNTRY  ASN / ISP              DETAIL
------  ----------------------------------------  -------  -------------  -------  ---------------------  ---------------
OK      direct (no proxy)                         180ms    203.0.113.2    SG       AS12345 Example ISP    handshake 12ms
OK      socks5://alice:***@198.51.100.10:1080     412ms    198.51.100.10  US       AS7922 Comcast Cable   handshake 118ms
OK      http://alice:***@198.51.100.10:8080       438ms    198.51.100.10  US       AS7922 Comcast Cable   handshake 124ms

Local DNS (ipwho.is): 104.26.10.1
Summary: 3 passed, 0 failed (3 total)
```

### 2. 从文本文件批量检测（`--file`）

新建 `proxies.txt`（空行与 `#` 注释自动跳过）：

```text
# 支持混写标准 URL 与 host:port:user:pass
socks5://alice:secret@198.51.100.10:1080
http://alice:secret@198.51.100.10:8080
203.0.113.20:1080:bob:pass123
```

并发 5 路检测：

```bash
proxy-check --file proxies.txt --type socks5 --concurrency 5 --timeout 8000
```

### 3. 纯连通性检测（`--target`），不依赖外部 IP 接口

当处于内网隔离环境、或外部 IP 查询 API 触发速率限制时，可直接测指定主机端口的 TCP + 代理隧道握手：

```bash
proxy-check --proxy http://user:pass@198.51.100.10:8080 --target example.com:443
```

### 4. 脚本与 CI 集成（`--json`）

```bash
proxy-check --file proxies.txt --json
```

JSON 结构会包含 `summary`（`total` / `passed` / `failed`）以及每条记录的 `tcpMs`、`handshakeMs`、`totalMs`、`ip`、`asn`、`isp` 与 `error`。当所有节点均通过时进程退出码为 `0`，只要有任何失败项则退出码为 `1`。

## 全部参数速查

| 参数 | 说明 | 默认值 |
|---|---|---|
| `-p, --proxy <spec>` | 代理规格字符串，可重复传多个 | — |
| `-f, --file <path>` | 从文件批量读取代理列表 | — |
| `-t, --type <proto>` | `host:port[:user:pass]` 裸格式的默认协议（`socks5` \| `http`） | `socks5` |
| `--target <host:port>` | 仅测原始 TCP/TLS 隧道连通性，不请求第三方 JSON 接口 | — |
| `--endpoint <url>` | 自定义出口 IP / ASN JSON 查询接口 | `https://ipwho.is/` |
| `--direct` | 额外执行一次本机直连与本地 DNS 解析作为基准对照 | `false` |
| `--timeout <ms>` | 单个代理超时时间（毫秒，最小 100） | `8000` |
| `-c, --concurrency <n>` | 最大并发数量（1 到 100） | `5` |
| `--json` | 输出结构化 JSON 供脚本解析 | `false` |

## 常见问题（FAQ）

**1. 为什么在本地运行 `proxy-check` 不需要额外配置代理客户端？**
`proxy-check-cli` 直接通过 Node.js 原生 `node:net` 和 `node:tls` 构造底层 TCP 套接字并完成代理握手，不会受电脑全局 HTTP_PROXY 环境变量或浏览器插件设置干扰，测出的结果就是代理服务器本身的真实响应。

**2. 如果只测浏览器里的 WebRTC 或 DNS 泄漏，这个命令行工具能代替吗？**
不能完全代替。命令行工具用于验证代理端口本身的协议握手与出口归属；要检测浏览器 WebRTC 候选地址或网页端 DNS 解析出口，请配合官网在线工具 [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak) 与 [WebRTC 泄漏检测](https://www.anbolink.com/zh/tools/webrtc-leak)。
