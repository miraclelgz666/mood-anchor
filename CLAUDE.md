# MoodAnchor — 项目规范

## 产品定位
心理自助与生活方式重建辅助工具。非医疗产品，不替代专业诊断与治疗。

## 技术栈
- React 19 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- IndexedDB（idb）本地存储
- PWA（vite-plugin-pwa）
- Recharts（图表）+ date-fns（日期）

## 目录约定
```
src/
  types/      # 类型定义
  lib/        # 工具函数、数据库、业务逻辑
  hooks/      # React Hooks
  components/ # UI 组件（含 ui/ 子目录放 shadcn）
  pages/      # 页面级组件
```

## 命名规范
- 组件文件：PascalCase.tsx
- 工具/Hook 文件：camelCase.ts
- 类型/接口：PascalCase
- 常量：UPPER_SNAKE_CASE

## 数据安全
- 所有情绪数据仅存 IndexedDB，不上传服务器
- 不收集任何个人身份信息
- 密钥/token/密码不进代码、不进 commit、不进日志

## 开发命令
```bash
npm run dev      # 本地开发
npm run build    # 生产构建
npm run preview  # 预览构建产物
```

## 设计原则
- 极简 UI，降低使用门槛
- 不做连续打卡/成就系统
- 不做社交功能
- 不做算法内容推荐
