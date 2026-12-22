# notnotyes · 细而研之

> 是非之惑，绵微难见；神清虑静，细而研之。

永嘉玄觉《禅宗永嘉集》“明其是非”段的精读网站：从逐字训诂，到“表态楼梯”，再到流程图与 $\mathbb{Z}_2$ 数学模型。

**not not yes（不不是）**：取自原文收束句“未是不非不不非、不是不不是”——破非即是是（+1），未是不不是（0）。

- **正式线上地址（中文）**：https://notnotyes.com（`www.notnotyes.com` 自动 301 跳转至根域名）
- **正式线上地址（English）**：https://notnotyes.com/en/
- **Workers 备用预览地址**：https://notyetnot.gordonhu2025.workers.dev

## 视觉与交互设计

- **日间主视觉（禅境留白 · 心镜无碍）**：月影素白 `#FAF9F6`、宽绰呼吸留白、柿红（是 `+1`）/ 群青灰蓝（非 `−1`）/ 云母灰（第 4 级真“不” `0`）色弱友好语义标注、首页水平极性轴与虚空心镜演示。
- **夜间模式（松烟夜读）**：静夜松烟墨 `#161615` 搭配砚台灰与高对比珊瑚朱红 / 石青冰蓝 / 泥金，自动跟随系统深色模式并支持顶栏一键切换。
- **逐句精读（`/close-reading`）**：人工逐字词性标注（区分系词、代词与肯定动词）、校正/误断一键对比、七字三“是”显微解剖，以及**四不（刀）↔ 两堕（靶）SVG 配对连线**。
- **图解与证明（`/proof`）**：表态楼梯流程图 + **交互式 SVG $\mathbb{Z}_2$ 状态转移机 & 实时振荡波形图 $p_k = (-1)^k p_0$** + MathJax 服务端渲染五条定理证明。
- **完整学习路径**：首页 `/` → 五分钟读懂 `/quick`（含裁判剧场）→ 逐句精读 `/close-reading` → 图解与证明 `/proof` → 问答 `/qa` → 记住它 `/remember`（三档交互填空训练）→ 关于 `/about`（永嘉玄觉典籍背景与 13 条双语术语检索表）。
- **SEO / TDK**：中英双语全站 14 页独立定制 `<title>`、`description`、`keywords`、Open Graph、Canonical URL、双向 `hreflang`、JSON-LD 结构化数据与自动生成的 `sitemap.xml`。

## 仓库文件

| 文件 / 目录 | 内容 |
|---|---|
| [xi-er-yan-zhi.md](./xi-er-yan-zhi.md) | 完整内容母本：原文、断句、逐句精读、表态楼梯、图解、数学模型、问答补遗、术语表、讨论脉络 |
| [SITE-PLAN.md](./SITE-PLAN.md) | 建站规划与技术方案 |
| `docs/` | VitePress + Vue 3 正式站点源码与交互组件 |
| `wrangler.jsonc` | Cloudflare Workers Static Assets 部署配置 |

## 本地开发与部署

```bash
# 安装依赖
npm install

# 本地开发预览
npm run docs:dev

# 构建静态站点（输出至 docs/.vitepress/dist）
npm run docs:build

# 构建并部署至 Cloudflare Workers
npm run deploy
```

## 域名与部署架构

站点已通过 Cloudflare Workers Static Assets 正式绑定至 `notnotyes.com` 与 `www.notnotyes.com`（配置见 `wrangler.jsonc`），并通过 Cloudflare Redirect Rules 自动将 `https://www.notnotyes.com/*` 301 永久重定向至 `https://notnotyes.com/$1`，同时完整保留域名原有 Google Workspace 邮件解析记录（MX / SPF / DKIM）。

## 状态

网站已完成开发、移动端兼容优化、全站 TDK/SEO 配置、Cloudflare Workers 部署与 `notnotyes.com` 正式域名上线。
