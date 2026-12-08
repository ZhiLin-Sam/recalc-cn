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
