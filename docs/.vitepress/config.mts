import { defineConfig } from "vitepress";

const SITE_URL = "https://anbolink.github.io";

function toCleanPath(relativePath: string): string {
  if (relativePath === "index.md") return "/";
  if (relativePath.endsWith("/index.md")) {
    return `/${relativePath.slice(0, -"index.md".length)}`;
  }
  return `/${relativePath.replace(/\.md$/, "")}`;
}

export default defineConfig({
  title: "AnBoLink Technical Docs",
  description:
    "Technical documentation for AnBoLink: Shared IP Data Plans, Dedicated Native & ISP Residential IPs, HTTP/SOCKS5 Proxies, Linux Network Gateways, and open-source diagnostics.",
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL
  },
  head: [
    ["link", { rel: "icon", type: "image/png", href: "/icon-v8.png" }],
    ["link", { rel: "icon", href: "/favicon-v8.ico", sizes: "any" }],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon-v8.png" }],
    ["meta", { name: "theme-color", content: "#0581fa" }]
  ],
  transformHead({ pageData, title, description }) {
    const cleanPath = toCleanPath(pageData.relativePath);
    const canonical = `${SITE_URL}${cleanPath}`;
    return [
      ["link", { rel: "canonical", href: canonical }],
      ["meta", { property: "og:type", content: "article" }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:url", content: canonical }],
      ["meta", { property: "og:image", content: `${SITE_URL}/og-share.png` }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
      ["meta", { name: "twitter:title", content: title }],
      ["meta", { name: "twitter:description", content: description }],
      ["meta", { name: "twitter:image", content: `${SITE_URL}/og-share.png` }]
    ];
  },
  themeConfig: {
    logo: "/logo.png",
    siteTitle: "AnBoLink Docs",
    search: {
      provider: "local"
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/anbolink" },
      { icon: "x", link: "https://x.com/ElenaZithaiyd7" }
    ]
  },
  locales: {
    root: {
      label: "English",
      lang: "en-US",
      themeConfig: {
        nav: [
          { text: "Products", link: "/products/overview", activeMatch: "^/products/" },
          {
            text: "Guides",
            link: "/guides/http-proxy-connection-reset-vs-socks5",
            activeMatch: "^/guides/"
          },
          { text: "CLI", link: "/cli/getting-started", activeMatch: "^/cli/" },
          { text: "Online Tools", link: "/tools" },
          { text: "AnBoLink.com", link: "https://www.anbolink.com" }
        ],
        sidebar: [
          {
            text: "Products & Access Modes",
            items: [
              { text: "Architecture & Selection Overview", link: "/products/overview" },
              { text: "Shared IP Data Plans", link: "/products/shared-data-plans" },
              {
                text: "Dedicated Native & ISP Residential IPs",
                link: "/products/dedicated-residential-ip"
              },
              { text: "HTTP / SOCKS5 Proxy Access", link: "/products/http-socks5-proxy" },
              { text: "Linux Network Gateway", link: "/products/linux-network-gateway" }
            ]
          },
          {
            text: "Troubleshooting Guides",
            items: [
              {
                text: "Fixing ERR_CONNECTION_RESET on HTTP Proxies",
                link: "/guides/http-proxy-connection-reset-vs-socks5"
              },
              {
                text: "Verifying ISP Residential IP vs Datacenter ASN",
                link: "/guides/verify-isp-residential-ip-asn"
              },
              {
                text: "Linux Network Gateway DNS & MTU Checklist",
                link: "/guides/linux-network-gateway-dns-mtu-checklist"
              }
            ]
          },
          {
            text: "proxy-check-cli",
            items: [
              { text: "Getting Started", link: "/cli/getting-started" },
              { text: "SOCKS5 vs HTTP CONNECT", link: "/cli/protocols" }
            ]
          },
          {
            text: "Browser Diagnostics",
            items: [{ text: "Online Network Tools", link: "/tools" }]
          }
        ],
        footer: {
          message: "MIT Licensed · Open-Source Networking & IP Access Documentation",
          copyright: "Copyright © 2026 AnBoLink · https://www.anbolink.com"
        }
      }
    },
    zh: {
      label: "简体中文",
      lang: "zh-CN",
      link: "/zh/",
      title: "AnBoLink 技术文档",
      description:
        "AnBoLink 通用流量套餐、独享原生/住宅/家宽 IP、HTTP/SOCKS5 代理 IP、Linux 透明网关接入文档与开源网络排错指南。",
      themeConfig: {
        nav: [
          { text: "产品与接入", link: "/zh/products/overview", activeMatch: "^/zh/products/" },
          {
            text: "排错指南",
            link: "/zh/guides/http-proxy-connection-reset-vs-socks5",
            activeMatch: "^/zh/guides/"
          },
          { text: "CLI 工具", link: "/zh/cli/getting-started", activeMatch: "^/zh/cli/" },
          { text: "在线检测", link: "/zh/tools" },
          { text: "AnBoLink 官网", link: "https://www.anbolink.com/zh" }
        ],
        sidebar: [
          {
            text: "产品与接入方式",
            items: [
              { text: "产品架构与选型总览", link: "/zh/products/overview" },
              { text: "通用流量套餐（共享 IP）", link: "/zh/products/shared-data-plans" },
              { text: "独享原生 · 住宅 · 家宽 IP", link: "/zh/products/dedicated-residential-ip" },
              { text: "HTTP / SOCKS5 代理 IP", link: "/zh/products/http-socks5-proxy" },
              { text: "Linux 透明网关", link: "/zh/products/linux-network-gateway" }
            ]
          },
          {
            text: "工程排错指南",
            items: [
              {
                text: "排查 HTTP 代理 ERR_CONNECTION_RESET 与 SOCKS5 对照",
                link: "/zh/guides/http-proxy-connection-reset-vs-socks5"
              },
              {
                text: "如何用 ASN 与路由特征区分数据中心 IP 与家宽 IP",
                link: "/zh/guides/verify-isp-residential-ip-asn"
              },
              {
                text: "Linux 透明网关 DNS 泄漏与 MTU 排错清单",
                link: "/zh/guides/linux-network-gateway-dns-mtu-checklist"
              }
            ]
          },
          {
            text: "proxy-check-cli",
            items: [
              { text: "快速上手", link: "/zh/cli/getting-started" },
              { text: "SOCKS5 与 HTTP CONNECT 协议解析", link: "/zh/cli/protocols" }
            ]
          },
          {
            text: "浏览器工具",
            items: [{ text: "在线网络检测工具总览", link: "/zh/tools" }]
          }
        ],
        outlineTitle: "本页目录",
        lastUpdatedText: "最后更新",
        docFooter: {
          prev: "上一篇",
          next: "下一篇"
        },
        footer: {
          message: "MIT 开源协议 · IP 接入架构与网络排错文档",
          copyright: "Copyright © 2026 AnBoLink · https://www.anbolink.com/zh"
        }
      }
    }
  }
});
