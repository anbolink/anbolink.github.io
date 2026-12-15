---
title: SOCKS5 与 HTTP CONNECT 协议握手解析
description: 拆解 SOCKS5（RFC 1928/1929）与 HTTP CONNECT 代理握手阶段的数据包差异，以及常见报错含义。
---

# SOCKS5 与 HTTP CONNECT 协议握手解析

看懂代理在建立隧道前到底发了什么报文，就能很快分清「账号密码错」「中间网络拦截」和「目标服务器拒绝连接」。

## 两种协议的握手对比

| 阶段 | SOCKS5（RFC 1928 / RFC 1929） | HTTP `CONNECT`（RFC 9110） |
|---|---|---|
| **1. 协商握手** | 二进制问候包（`0x05` + 支持的认证方式列表） | 明文发送 `CONNECT host:port HTTP/1.1` |
| **2. 身份认证** | 可选 `0x02` 用户名密码子协商 | 请求头附带 `Proxy-Authorization: Basic ...` |
| **3. 目标域名** | 二进制帧内传地址（`ATYP 0x03` 传域名） | 请求行与 `Host:` 头里直接明文写目标域名 |
| **4. 隧道就绪** | 返回 `REP = 0x00` | 返回 `HTTP/1.1 200 Connection Established` |
| **5. 加密数据** | 握手成功后在隧道内发起 TLS | 返回 `200` 后在隧道内发起 TLS |

最关键的差异在第 3 步：
- **HTTP `CONNECT`** 在 TLS 加密还没开始前，就把目标域名（如 `CONNECT api.example.com:443`）以**明文**发在了 TCP 流里。中间链路设备可以直接按明文域名特征重置连接。
- **SOCKS5** 则把目标地址封装在二进制握手格式里，不会像明文 HTTP 请求头那样直接暴露 `CONNECT host:port` 文本特征。

## 常见报错排查对照

### `407 Proxy Authentication Required` / `SOCKS5 authentication failed`

- 先确认用户名或密码里是否包含 URL 保留字符（`@`、`:`、`/`、`#`）。在 URL 写法里必须做百分号编码，或直接改用 `host:port:user:pass` 格式。
- 部分服务商刚重置完代理密码或刚保存来源 IP 白名单后，节点侧需要几十秒异步同步授权表，等半分钟再试一次。

### `Connection refused by destination (0x05)`

代理节点本身登录成功了，但目标地址的对应端口拒绝连接——也可能是代理节点自身禁用了特定出站端口（常见如封禁 SMTP `25` 端口或禁止访问内网 RFC 1918 网段）。

### `TCP connection to proxy ... timed out`

本地机器连代理服务器的 `host:port` 在 `--timeout` 时间内没完成 TCP 三次握手。优先核对本机防火墙、端口是不是填反了（例如 `1080` 与 `8080`），以及代理节点是否在线。

### `Malformed HTTP proxy response` / `Unexpected SOCKS version`

协议和端口没有对上：把 SOCKS5 客户端指向了只监听 HTTP 的端口，或者反过来。

## 相关工具与文档

- 在线检查：[HTTP 代理检测](https://www.anbolink.com/zh/tools/http-proxy-test) · [SOCKS5 代理检测](https://www.anbolink.com/zh/tools/socks5-proxy-test)
- 如果需要同一套账号同时支持 HTTP 与 SOCKS5 的独享代理接入，可参考 [AnBoLink 代理 IP 说明](https://www.anbolink.com/zh/proxy-ip)。
