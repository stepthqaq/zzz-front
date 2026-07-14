# ZZZ Frontend

绝区零（Zenless Zone Zero）游戏的前端角色展示网站，使用 Vue3 + Vite + SCSS 构建。

## 功能特性

- 🎭 **角色展示** - 展示游戏中44位角色的详细信息
- ⚔️ **技能数据** - 完整的技能描述和终结技动画
- 🎨 **阵营系统** - 按阵营筛选和浏览角色
- 📱 **响应式设计** - 支持桌面端和移动端
- ✨ **流畅动画** - 页面切换和交互动画效果

## 技术栈

- Vue 3 (Composition API)
- Vite 5
- SCSS
- Vue Router
- Pinia (状态管理)
- GSAP (动画)

## 快速开始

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

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── api/           # Mock API 和请求处理
│   └── request.js # 角色、阵营、武器数据
├── components/    # 可复用组件
│   ├── character/ # 角色相关组件
│   ├── home/      # 首页组件
│   └── layout/    # 布局组件
├── views/         # 页面视图
├── router/        # 路由配置
├── stores/        # Pinia 状态管理
├── composables/   # 可复用逻辑
└── assets/        # 静态资源
```

## 阵营列表

- 🐰 狡兔屋
- 🏭 白祇重工
- 🧹 维多利亚家政
- 🕊️ 罗斯凯利法·外务筹策局
- 🎯 对空六课
- 🔍 刑侦特勤组
- 📚 达识结社
- ⛰️ 云岿山
- 🎪 怪啖屋
- 🐦 反舌鸟
- 🦊 防卫军·白狐小队
- 🎵 天琴座
- 💪 卡吕冬之子
- 🎖️ 奥波勒斯小队
- 🌟 法厄同
- 🏛️ 都市秩序部
- 🎤 妄想天使
- 🌿 坎卜斯黑枝

## 许可证

MIT
