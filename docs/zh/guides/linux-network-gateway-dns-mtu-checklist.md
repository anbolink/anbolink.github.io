---
title: Linux 透明网关 DNS 泄漏与 MTU 排错清单
description: Debian/Ubuntu 部署 Linux 网络网关（透明网关）后出现网页卡顿、DNS 泄漏或 IPv6 绕过时的四步排查清单。
---

# Linux 透明网关（Network Gateway）：DNS 泄漏与 MTU 排错清单

在 Debian / Ubuntu 机器上搭好 **透明网关（Network gateway）** 后，局域网设备不需要逐台装客户端就能走同一条出口。如果碰到网页在握手后卡住、或者域名解析仍然走了本地宽带 DNS，按下面四步逐项检查最省时间。

## 1. 检查内核转发与默认路由表

确认内核已经开启 IPv4 转发，并且来自局域网的流量确实命中了预期路由或表项：

```bash
sysctl net.ipv4.ip_forward
ip route show table all | head -n 30
```

如果 `net.ipv4.ip_forward` 返回 `0`，转发包会被直接丢弃，需要在 `/etc/sysctl.d/` 中持久化开启。

## 2. 排查局域网设备的 DNS 泄漏

网关隧道本身接管了 TCP 流量，但客户端设备仍可能直接向路由器 DHCP 下发的本地 DNS（或系统内置 DoH）发请求。

先在网关本机和终端分别核对：

```bash
# 查看网关本机上游 DNS 配置
cat /etc/resolv.conf

# 用 proxy-check-cli 对比直连 DNS 解析结果
node ./bin/proxy-check.mjs --direct --target example.com:443
```

然后在接入该网关的电脑或手机浏览器里打开 [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak)，确认页面显示的上游解析节点归属预期地区，而不是本地宽带运营商。

## 3. 定位 MTU 分片黑洞（TLS ClientHello 之后卡死）

典型症状：`ping` 能通、DNS 解析正常、`curl` 拉小页面很快，但访问大页面或加载静态资源时一直转圈直到超时。

用禁止分片标记（`-M do`）探测路径真实可用 MTU：

```bash
# 1472 负载 + 28 字节 IP/ICMP 头 = 1500 标准 MTU
ping -M do -s 1472 -c 3 1.1.1.1

# 如果上面丢包，逐步缩小载荷测试
ping -M do -s 1372 -c 3 1.1.1.1
```

如果 `1472` 不通而 `1372` 通了，说明经过隧道封装后触发了 PMTU 黑洞，需要在网关规则（`nftables` / `iptables`）里配置 TCP MSS clamping，或调低虚拟网卡 MTU。

## 4. 检查 IPv6 是否绕过了 IPv4 转发规则

如果网关只写了 IPv4 的劫持/转发规则，但上游路由器给局域网设备分配了 IPv6 地址，双栈设备访问支持 IPv6 的站点时会直接绕过网关走本地宽带。需要要么在 `ip6` / `inet` 表里同步接管 IPv6 流量，要么在对应网段关闭无用 IPv6 广播。

## 相关工具与说明

- [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak)
- [延迟与连通性测试](https://www.anbolink.com/zh/tools/latency-test)
- [AnBoLink Linux 透明网关说明](https://www.anbolink.com/zh/gateway)
