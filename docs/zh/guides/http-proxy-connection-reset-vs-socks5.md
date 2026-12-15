---
title: 排查 HTTP 代理 ERR_CONNECTION_RESET 与 SOCKS5 对照
description: 遇到指纹浏览器提示 HTTP 代理 ERR_CONNECTION_RESET 时，如何用命令行和 SOCKS5 对照快速定位根因。
---

# 排查 HTTP 代理 `ERR_CONNECTION_RESET`（HTTP vs SOCKS5）

在指纹浏览器或桌面客户端里配置代理时，经常会碰到一种情况：同一个 IP 和账号密码，浏览器里的检测报错 `ERR_CONNECTION_RESET`，但换个方式又能连上。遇到这类现象，建议按下面三步逐步排除。

## 第一步：先脱离浏览器，用终端直接验证代理本身

某些浏览器内置的「检测代理」按钮会套一层链式代理或额外的检测规则，偶尔会出现**浏览器报失败、但代理本身完全正常**的情况。

先用 `proxy-check-cli` 或 `curl` 直接测代理端口：

```bash
node ./bin/proxy-check.mjs \
  -p http://user:pass@proxy-host:8080 \
  -p socks5://user:pass@proxy-host:1080
```

也可以直接用 `curl` 对照：

```bash
# 测 HTTP CONNECT
curl -v -x http://user:pass@proxy-host:8080 https://www.anbolink.com/tools/who-am-i

# 测 SOCKS5（远程域名解析）
curl -v --socks5-hostname user:pass@proxy-host:1080 https://www.anbolink.com/tools/who-am-i
```

如果终端里 **`curl` 两种协议都能正常返回**，而只有某个浏览器的检测按钮报错，问题基本出在浏览器自身的代理启动器或链式配置，而不是代理节点坏了。

## 第二步：为什么同一组账号直连时 HTTP 会 Reset、SOCKS5 却正常？

如果实测发现**在直连网络环境下**，`curl -x http://...` 发出 `CONNECT target:443 HTTP/1.1` 后立刻收到 TCP Reset（`ERR_CONNECTION_RESET`），而用同一台节点、同一组账密切到 **SOCKS5** 就能正常打开：

1. **原因在握手明文**：HTTP 代理发起隧道时，会把目标域名以明文放进 `CONNECT` 请求头；直连经过中间网络设备时，明文目标域名可能触发关键字拦截并被直接发送 `RST` 断开。
2. **SOCKS5 的差异**：SOCKS5 采用二进制格式传递目标地址，不会在握手包里暴露明文 HTTP `CONNECT` 头，因此同一条网络路径下往往不会被同一种策略拦截。

当然，这取决于本地网络环境与中间链路策略，**在直连环境遇到 HTTP 代理频繁连接重置时，优先建议改用 SOCKS5 协议**，而不是无休止更换账号。

## 第三步：核对端口与 UDP / QUIC 行为

- **确认端口对应**：有的服务端 `1080` 跑 SOCKS5、`8080` 跑 HTTP，也有服务端在两个端口同时按首字节自动识别两种协议。
- **留意 TCP-only 限制**：许多 HTTP/SOCKS5 代理接入**不含 UDP**（不支持 SOCKS5 UDP `ASSOCIATE`）。如果浏览器默认开启了基于 UDP 的 HTTP/3（QUIC）或 WebRTC STUN，建议关闭 QUIC 并用 [WebRTC 泄漏检测](https://www.anbolink.com/zh/tools/webrtc-leak) 核对一下。

## 延伸阅读

- 在线工具：[HTTP 代理检测](https://www.anbolink.com/zh/tools/http-proxy-test) · [SOCKS5 代理检测](https://www.anbolink.com/zh/tools/socks5-proxy-test)
- 协议细节：[SOCKS5 与 HTTP CONNECT 协议握手解析](/zh/cli/protocols)
- 产品说明：[AnBoLink HTTP/SOCKS5 代理接入](https://www.anbolink.com/zh/proxy-ip)
