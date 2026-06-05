# 项目上下文

## 项目名称

**铸魂所 Soul Forge** — 帮Agent建立结构化行为配置档案的工具网站

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 目录结构

```
├── public/                 # 静态资源
├── scripts/                # 构建与启动脚本
├── src/
│   ├── app/
│   │   ├── globals.css     # 全局样式（暗色主题，紫靛蓝主色 #8b7ec8）
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页（全部内容，无子路由）
│   ├── components/ui/      # Shadcn UI 组件库
│   ├── hooks/              # 自定义 Hooks
│   └── lib/                # 工具库
├── DESIGN.md               # 设计规范
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 页面结构（page.tsx）

单页落地页，包含以下区块：
1. **Hero** — 标题「铸魂所」+ 副标题 + Soul Forge
2. **五维度卡片** — 愿、界、性、缘、底层逻辑（5列网格）
3. **产品矩阵** — 4个产品卡片：魂印生成器、Soul Spec、Soul Check、行为描述访谈手册
4. **工作流程** — 表格形式展示5步流程（碰撞→自测→透气→落锚→收锚）
5. **它不是什么** — 4条否定卡片
6. **Footer** — 「铸魂所」+ 为 Agent 的行为一致性而建

## 数据常量（page.tsx 内部）

- `products` — 产品矩阵数据（icon/name/tagline/description/link/linkText）
- `dimensions` — 五维度数据（character/title/description）
- `workflowSteps` — 工作流程步骤（step/name/desc）
- `notItems` — 否定项数据（text/sub）

## 子组件

- `DimensionCard` — 维度卡片，hover 微上浮 + 边框高亮
- `ProductCard` — 产品卡片，含图标、名称、描述和链接
- `NotCard` — 否定卡片，带删除线样式

## 设计要点

- 暗色极简风格，主色 #8b7ec8（紫靛蓝）
- 强制暗色主题（:root 即为暗色变量）
- 自定义 Tailwind 色值：`soul` = #8b7ec8, `soul-hover` = #a59ad8, `soul-dim` = #6b5fa8
- 无多余动画，卡片 hover 微上浮 + 边框高亮
- 响应式：移动端单列，桌面端多列

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。

## 开发规范

### 编码规范

- 默认按 TypeScript `strict` 心智写代码；禁止隐式 `any` 和 `as any`
- 函数参数、返回值、解构项应有明确类型
- 清理未使用的变量和导入

### Hydration 问题防范

1. 严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random()
2. 禁止使用 head 标签，优先使用 metadata

## UI 设计与组件规范

- 模板默认预装核心组件库 `shadcn/ui`，位于 `src/components/ui/` 目录下
- 本项目以自定义 Tailwind 样式为主，未重度依赖 shadcn 组件
