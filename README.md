# ReCalc

![ReCalc – FRC 与 FTC 机器人设计计算器与仿真器](public/og-image.png)

面向 FIRST 机器人竞赛（FRC）与 FIRST 科技挑战赛（FTC）的机械设计计算器网站。

界面以简体中文为默认语言，可在导航栏切换英文（即上游原版文案）。国际化实现见 [app/i18n/README.md](app/i18n/README.md)，术语与行文规范见 [docs/zh-CN-glossary.md](docs/zh-CN-glossary.md)。

## 快速开始

推荐用 [mise](https://mise.jdx.dev/) 统一管理 Node.js、pnpm 等工具版本。

```sh
mise install   # 按 mise.toml 安装 Node.js、pnpm、jq、clang-format
pnpm install
pnpm run dev
```

## 常用命令

### pnpm 脚本

- `pnpm run dev` - 启动开发服务器
- `pnpm run build` - 生产构建
- `pnpm run build:wpi` - 从 wpilib 构建 WASM 绑定（需要 Docker）
- `pnpm run start` - 预览生产构建
- `pnpm run lint` - 运行 linter
- `pnpm run lint:fix` - 自动修复 lint 问题
- `pnpm run format:fix` - 格式化前端代码（oxfmt）
- `pnpm run format:wpi` - 格式化 C++ 代码（通过 mise 调用 clang-format）
- `pnpm run typecheck` - TypeScript 类型检查

## 测试

- `pnpm run test` - 运行单元测试（Vitest）
- `pnpm run test -u` - 更新快照测试（快照输出变化时使用）
- `pnpm exec playwright test` - 运行 Playwright 端到端测试（需先执行 `pnpm run build`）

## 技术栈

- React Router v7（framework mode）
- TypeScript
- Shadcn UI + Tailwind CSS
- Comlink（后台 worker 通信）
- Vitest + Playwright（测试）
- 图标：https://icon-sets.iconify.design/

## 部署

站点是 `ssr: false` + 全路由预渲染的静态站点，`pnpm run build` 产出 `build/client`，部署目标通过两个构建期环境变量控制：

| 变量        | 默认值            | 作用                                                                                   |
| ----------- | ----------------- | -------------------------------------------------------------------------------------- |
| `BASE_PATH` | `/`               | 资源与路由前缀（GitHub Pages 项目站点为 `/<repo>/`）                                   |
| `SITE_URL`  | `https://reca.lc` | canonical / Open Graph / JSON-LD / sitemap / robots.txt 的绝对地址，需包含 `BASE_PATH` |

- **GitHub Pages**：`.github/workflows/deploy-pages.yml` 在 push 到 `main` 时构建并发布到 `https://zhilin-sam.github.io/recalc-cn/`（已注入 `BASE_PATH=/recalc-cn/` 与对应 `SITE_URL`）。
- **Cloudflare Workers（上游方式）**：保持默认变量，`pnpm run deploy`（`cf deploy ./build/client`）。
