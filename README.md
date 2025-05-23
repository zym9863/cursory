[中文](README.md) | [English](README_EN.md)

# 浮光掠影 ✨

一个基于 React + TypeScript + Vite 构建的时光记录与分享平台，让每个瞬间都有它的生命周期。

## 🌟 项目简介

"浮光掠影"是一个独特的时光记录应用，用户可以：
- 记录此时此刻的所见所闻、所思所想
- 随机邂逅他人的心声感悟
- 回顾过往的时光足迹
- 体验内容的自然消逝过程

每个记录都有自己的生命周期，会在设定的时间后自动消失，让用户珍惜当下的每一次相遇。

## 🚀 核心功能

### 📝 记录此刻
- 支持文字内容记录（最多500字）
- 可添加图片链接
- 自定义昵称（默认为"过客"）
- 设置内容存在时长（5分钟到7天）

### 🎲 时光漂流
- 随机获取其他用户的记录
- 邂逅陌生人的瞬间感悟
- 增加发现的仪式感和惊喜

### 📚 时间胶囊
- 按日期查看历史记录
- 回顾特定时刻的所有内容
- 时光回溯功能

## 🛠️ 技术栈

- **前端框架**: React 19.1.0
- **开发语言**: TypeScript
- **构建工具**: Vite 6.3.5
- **动画库**: Framer Motion 12.12.1
- **图标库**: Lucide React 0.511.0
- **日期处理**: date-fns 4.1.0
- **唯一标识**: uuid 11.1.0
- **代码规范**: ESLint + TypeScript ESLint

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── CreateMoment.tsx    # 创建记录组件
│   ├── DriftBottle.tsx     # 时光漂流组件
│   ├── MomentCard.tsx      # 记录卡片组件
│   └── TimeCapsule.tsx     # 时间胶囊组件
├── App.tsx             # 主应用组件
├── main.tsx            # 应用入口
├── storage.ts          # 本地存储管理
├── types.ts            # TypeScript 类型定义
├── App.css             # 样式文件
└── index.css           # 全局样式
```

## 🎯 核心特性

### 数据模型
```typescript
interface Moment {
  id: string;           // 唯一标识
  content: string;      // 文字内容
  image?: string;       // 图片链接（可选）
  author: string;       // 作者昵称
  timestamp: number;    // 创建时间戳
  isVisible: boolean;   // 是否可见
  lifespan: number;     // 存在时长（分钟）
}
```

### 生命周期管理
- 自动清理过期内容
- 实时更新内容状态
- 进度条显示剩余时间

### 本地存储
- 使用 localStorage 持久化数据
- 自动过期清理机制
- 数据一致性保证

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

### 预览构建结果
```bash
npm run preview
```

## 🎨 设计理念

- **瞬间性**: 每个记录都有生命周期，强调当下的珍贵
- **匿名性**: 用户以"过客"身份记录，减少社交压力
- **偶遇性**: 通过随机机制增加发现的惊喜
- **时间性**: 以时间为轴线组织内容，体现时光流逝

## 📱 用户体验

- 流畅的动画过渡效果
- 直观的操作界面
- 响应式设计
- 中文本地化支持

## 🔧 开发配置

项目使用现代化的开发工具链：
- Vite 提供快速的开发体验
- TypeScript 确保类型安全
- ESLint 保证代码质量
- Framer Motion 提供丰富的动画效果

## 📄 许可证

本项目仅供学习和个人使用。
