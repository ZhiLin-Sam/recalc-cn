# 国际化（i18n）架构

ReCalc 现在支持简体中文与英文两种界面语言，默认中文。本目录是语言相关的全部实现。

## 设计要点

1. **句子即 key**：消息 key 就是英文原句本身（例如 `'Belt Calculator': '同步带计算器'`）。
   - 英文目录由中文目录的 key 在运行时生成（key → key），因此英文永远是原文，且插值可用；
   - 代码里 `t('Belt Calculator')` 与文案一一对应，改文案时 key 同步变化，不会出现"key 存在但文案过期"；
   - 中文目录只维护一份翻译，任何遗漏都会在 TypeScript 类型检查时报错（key 不在 `MessageKey` 联合类型里）。
2. **构建期中文、客户端切换**：本项目是 `ssr: false` + 全路由预渲染的 SPA，没有运行时服务端。
   - 预渲染 HTML 固定为中文（`<html lang="zh-CN">`），保证中文 SEO；
   - 语言偏好存 cookie（`recalc-locale`），也可用 `?lng=en` 临时覆盖；水合后由客户端应用；
   - 英文切换只发生在浏览器端，不修改 URL。
3. **i18next 只做引擎**：插值、复数、目录合并由 `i18next` 处理，React 侧用很小的
   `useSyncExternalStore` 适配层（`app/i18n/react.tsx`），避免 Suspense / 水合不一致。

## 文件结构

| 文件                              | 作用                                                        |
| --------------------------------- | ----------------------------------------------------------- |
| `locale.ts`                       | 语言类型、cookie 读写、浏览器偏好读取                       |
| `store.ts`                        | 客户端语言状态（`getLocale` / `setLocale` / `getRuntimeT`） |
| `i18n.ts`                         | i18next 实例、`getT(locale)`、`MessageKey` 类型             |
| `react.tsx`                       | `useT()` / `useLocale()`                                    |
| `messages/zh-CN/*.ts`             | 按功能拆分的中文分片                                        |
| `messages/zh-CN/index.ts`         | 合并分片、导出 `MessageKey`、重复 key 检查清单              |
| `messages/zh-CN/messages.test.ts` | 校验重复 key 冲突、空译文、插值占位符一致                   |

## 在组件里用

```tsx
import { useT } from '~/i18n/react';

export function Example() {
  const t = useT();
  return <span>{t('Belt Calculator')}</span>;
}
```

数据表、菜单等"标签数组"不要翻译成中文常量，而是保存 `MessageKey`，渲染时再 `t()`：

```tsx
const LINKS: { titleKey: MessageKey; url: string }[] = [
  { titleKey: 'Belt Calculator', url: '/belts' },
];
// ...
<span>{t(link.titleKey)}</span>;
```

插值：

```tsx
t('{{year}} Q&A', { year: 2026 }); // 中文：2026 问答
```

## 在 `meta()` / 非 React 代码里用

```tsx
import { getT } from '~/i18n/i18n';
import { getLocale } from '~/i18n/store';

export function meta() {
  const locale = getLocale();
  const t = getT(locale);
  return buildMeta({
    path: '/belts',
    title: calcTitle(t('Belt Calculator')),
    description: t('Calculate optimal belt drive configurations ...'),
    locale,
  });
}
```

`buildMeta` / `buildWebPage` / `buildCalculatorApp` / `buildWebSite` 都要求显式传 `locale`，
用于 `og:locale` 与 JSON-LD 的 `inLanguage`。

## 新增文案的流程

1. 在组件里直接写 `t('English source sentence')`（原句，不要改写或缩写）。
2. 把同一句加到**你负责的** `messages/zh-CN/<feature>.ts` 分片：

   ```ts
   'English source sentence': '中文译文',
   ```

3. 若 `common.ts` 已有同句，直接复用，不要重复添加。
4. 运行 `pnpm exec tsc --noEmit`：漏翻会报 "not assignable to MessageKey"。

## 翻译规范

- 术语以 `docs/zh-CN-glossary.md` 为准，同一术语全站一致。
- 中英文之间加空格（`FRC 机器人`、`5mm 节距`）；中文句子用全角标点，数值/单位/符号用半角。
- 产品名、厂商名、型号、技术代号、单位符号保持英文（见术语表"不译清单"）。
- 不改变布局结构、`className`、`data-testid`、URL、查询参数名与数学逻辑。
- 面向高中机器人队伍读者：准确、简洁、少翻译腔。

## 测试策略

- 单元测试的 setup 把语言固定为英文（`app/testSetup.ts`）。英文目录 = key 本名，因此既有英文断言不变。
- Playwright 端到端测试跑默认中文界面，断言中文文案；截图快照在汉化后统一重生成。
- `messages.test.ts` 会拦住：不同分片里同一 key 的**冲突译文**、空译文、插值占位符缺失。
