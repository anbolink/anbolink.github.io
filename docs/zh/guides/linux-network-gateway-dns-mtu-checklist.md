---
title: Linux 透明网关 DNS 泄漏与 MTU 排错清单
description: Debian/Ubuntu 部署 Linux 透明网关（旁路由）后出现网页加载卡死、DNS 泄漏到本地宽带或 IPv6 绕过时的分步排错清单。
---

# Linux 透明网关：DNS 泄漏与 MTU 排错清单

在 Debian / Ubuntu 机器上部署好 **透明网关**（旁路由，见 [Linux 透明网关产品文档](/zh/products/linux-network-gateway)）后，局域网设备不需要各自安装客户端就能共用出口。但在实际家庭或办公网络环境中，一旦出现「能 ping 通却打不开大图网页」「出口 IP 变了但 DNS 还在走本地宽带」或「原本局域网投屏/NAS 找不到了」，建议按以下五步依次排查。

![AnBoLink 在线 DNS 泄漏检测页面（IP 与敏感字段已做示例脱敏）](/images/zh-dns-leak.png)

*在接入透明网关的设备上运行 DNS 泄漏检测，可直观核对处理请求的 DNS 解析器是否与网关出口地区一致*

## 1. 把「外网路由」与「局域网本地互通」分开测试

排查前先明确一条网络基础原则（RFC 1122）：同一子网内的设备互访（比如电脑访问同网段的打印机、NAS 或电视投屏），正常情况下直接走局域网二层交换，不经过默认网关。

因此遇到问题时不要笼统地说「网络不通」，先用未改设置的另一台设备做对照，分别记录两件事：
- **外网访问是否正常**：能否正常解析并打开外部 HTTPS 页面；
- **局域网本地功能是否正常**：原有局域网共享文件夹或投屏是否依然可用。

## 2. 检查内核转发与默认路由表

登录 Linux 网关宿主机，首先确认内核已启用 IPv4 转发且规则生效：

```bash
sysctl net.ipv4.ip_forward
ip route show table all | head -n 30
```

如果 `net.ipv4.ip_forward` 为 `0`，经过这台机器转发的数据包会被内核直接丢弃；需要检查网关服务是否正常启动，或在 `/etc/sysctl.d/` 中确认已持久化开启 `net.ipv4.ip_forward = 1`。

## 3. 排查局域网设备的 DNS 泄漏

网关接管了 TCP 出口流量，但部分设备仍可能悄悄向路由器 DHCP 下发的本地 ISP DNS，或系统/浏览器内置的加密 DNS（DoH）发起解析请求。

1. **先在网关本机核对上游 DNS**：
   ```bash
   cat /etc/resolv.conf
   ```
2. **用终端 CLI 对比本机 DNS**：
   ```bash
   node ./bin/proxy-check.mjs --direct --target example.com:443
   ```
3. **在接入网关的设备浏览器中检测**：打开 [DNS 泄漏检测](https://www.anbolink.com/zh/tools/dns-leak)，查看页面列出的实际 DNS 解析器归属国家与机构。如果只改了设备的「默认网关」而忘了把「DNS」也指向网关 IP，几乎必然出现 DNS 泄漏或解析与出口错位。

## 4. 定位 MTU 分片黑洞（ICMP 能通但 HTTPS 加载卡死）

典型症状：`ping` 延迟正常、DNS 也能解出 IP、`curl` 测短接口能返回，但打开完整网页时一直卡在 `TLS ClientHello` 之后直到超时，或者上传/下载稍大文件就卡住。

这通常是数据包经过外层封装后，路径实际可用 MTU 小于默认的 `1500` 字节，而又被中间设备丢弃了 ICMP `Fragmentation Needed` 通知导致的。

在终端用「禁止分片（`-M do`）」参数试探真实路径 MTU：

```bash
# 1472 字节负载 + 28 字节 IP/ICMP 头部 = 标准 1500 MTU
ping -M do -s 1472 -c 3 1.1.1.1

# 如果上面全丢包或提示 Frag needed，逐步减小载荷继续探测
ping -M do -s 1372 -c 3 1.1.1.1
```

如果 `1472` 不通而 `1372` 畅通，说明需要处理 MTU 适配：
- 在网关防火墙规则中启用 **TCP MSS clamping**（例如在 `nftables` 中使用 `tcp flags syn tcp option maxseg size set rt mtu`，或在 `iptables` mangle 表配置 `--clamp-mss-to-pmtu`）；
- 或者适当下调隧道虚拟网卡与相关接口的 MTU 值，避免大包被静默丢弃。

## 5. 检查 IPv6 是否绕过了 IPv4 转发规则

如果透明网关只接管了 IPv4 路由与 NAT 规则，而主路由仍然向局域网广播 IPv6 SLAAC 或 DHCPv6 地址，双栈手机和电脑在访问支持 IPv6 的网站时会直接走本地宽带的 IPv6 出口，完全绕开透明网关。

解决思路二选一：
- 要么在网关策略中同步覆盖 `ip6` / `inet` 规则并确保对应出口支持 IPv6；
- 要么在局域网或测试网段关闭不需要的 IPv6 地址分发，避免流量分叉泄漏。

## 常见问题（FAQ）

**1. 只改了一台电视或测试电脑，发现本地功能异常怎么快速恢复？**
如果当初保留了网络基线记录，直接把这台测试设备的网关与 DNS 改回「自动 DHCP」或原手动参数即可恢复，不会影响全屋其他设备；因此强烈建议单台试通之前不要修改主路由的全局 DHCP 下发项。

**2. DNS 泄漏检测页面看到 Cloudflare 或 Google 公共 DNS，算泄漏吗？**
通常不算本地宽带泄漏——许多系统或隧道本身就会指定公共 DNS 进行解析。真正需要警惕的是列表里出现了你本地真实所在省份/城市的宽带运营商 DNS 解析器。
