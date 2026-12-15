---
title: SOCKS5 与 HTTP CONNECT 协议握手解析
description: 深入拆解 proxy-check-cli 实现的 SOCKS5（RFC 1928 / RFC 1929）与 HTTP CONNECT（RFC 9110）握手阶段报文差异与常见报错码。
---

# SOCKS5 与 HTTP CONNECT 协议握手解析

看懂代理在真正建立加密隧道前交换了哪几帧数据，就能在几秒钟内分清到底是「账号密码错」「端口与协议不匹配」「中间网络链路拦截」还是「目标服务自身拒绝连接」。

![AnBoLink 代理 IP 接入与 HTTP/SOCKS5/cURL 凭据格式](/images/zh-proxy-ip.png)

*HTTP 与 SOCKS5 代理可共用同一套账户凭据与独享出口，核心差异发生在建隧道前的握手协议层*

## 两种协议五步握手对照

| 握手阶段 | SOCKS5（RFC 1928 / RFC 1929） | HTTP `CONNECT`（RFC 9110） |
|---|---|---|
| **1. 建立问候** | 客户端发送二进制问候包 `0x05` + 支持的认证方法表 | 客户端直接发送明文请求行 `CONNECT host:port HTTP/1.1` |
| **2. 身份鉴权** | 若服务端选定 `0x02`，进入子协商校验用户名与密码 | 通过 `Proxy-Authorization: Basic <base64>` 请求头校验 |
| **3. 传达目标** | 在二进制请求包中携带 `ATYP`（IPv4 `0x01` / 域名 `0x03` / IPv6 `0x04`） | 目标主机和端口以 ASCII 明文写在请求行及 `Host:` 头里 |
| **4. 建链回执** | 返回 `REP = 0x00` 表示隧道就绪 | 返回状态行 `HTTP/1.1 200 Connection Established` |
| **5. TLS 加密** | 隧道建立后，客户端在隧道内部向目标站发起 TLS 握手 | 收到 `200` 后，客户端在隧道内部向目标站发起 TLS 握手 |

### 工程上的两个关键安全事实
1. **默认都不加密「本地到代理服务器」这一跳**：`Proxy-Authorization: Basic` 只是 Base64 编码而不是加密；RFC 1929 的 SOCKS5 用户名和密码同样是明文字节传输。访问 HTTPS 网站时的端到端加密，发生在代理隧道建立之后客户端与目标网站之间的 TLS 握手中。
2. **明文请求头与二进制帧的差异**：HTTP `CONNECT` 在 TLS 开始前把目标域名明文暴露在 TCP 流中，而 SOCKS5 封装在二进制帧中。当某条直连网络存在针对明文 HTTP 代理关键字的重置规则时，切换为同一节点的 SOCKS5 协议往往能绕开该特征触发。

## `proxy-check-cli` 协议错误码速查表

| 报错关键词 | 协议阶段 | 真实含义与处理建议 |
|---|---|---|
| `HTTP proxy authentication required (407)` | HTTP `CONNECT` | 代理节点可达，但用户名/密码不对、URL 特殊字符未编码，或来源 IP 不在白名单里 |
| `SOCKS5 authentication failed` | RFC 1929 子协商 | 代理选定了账密认证但校验未通过；若刚在后台重置密码，等约 30 秒同步后重试 |
| `SOCKS5 proxy rejected all offered authentication methods` (`0xff`) | RFC 1928 问候 | 服务端要求某种认证方式，而本次请求未传用户名/密码 |
| `Connection refused by destination (0x05)` | RFC 1928 `CONNECT` | 代理本身登录成功，但目标主机端口拒绝连接——或被代理节点安全策略拦截（如 `25` 端口与内网段） |
| `Host unreachable (0x04)` / `Network unreachable (0x03)` | RFC 1928 `CONNECT` | 代理节点无法在公网路由到目标主机或域名解析失败 |
| `Malformed HTTP proxy response` / `Unexpected SOCKS version` | 协议首字节解析 | 常见原因是协议与端口填反（例如拿 HTTP 客户端去连只接收 SOCKS5 的端口） |
| `TCP connection to proxy ... timed out` | TCP 三次握手 | 根本没连上代理服务器端口，检查防火墙、主机 IP 与端口号 |

## 相关文档与在线验证

- [HTTP / SOCKS5 代理 IP 接入指南](/zh/products/http-socks5-proxy)
- [排查 HTTP 代理 ERR_CONNECTION_RESET 与 SOCKS5 对照](/zh/guides/http-proxy-connection-reset-vs-socks5)
- 在线工具：[HTTP 代理检测](https://www.anbolink.com/zh/tools/http-proxy-test) · [SOCKS5 代理检测](https://www.anbolink.com/zh/tools/socks5-proxy-test)
