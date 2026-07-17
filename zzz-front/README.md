# ZZZ Frontend

绝区零（Zenless Zone Zero）游戏的前端角色展示网站，使用 Vue3 + Vite + SCSS 构建。

**🌐 在线访问**: https://zzz-frontend.netlify.app

## 功能特性

- 🎭 **角色展示** - 展示游戏中56位角色的详细信息
- ⚔️ **技能数据** - 完整的技能描述和终结技动画
- 🎨 **阵营系统** - 按阵营筛选和浏览角色
- 📱 **响应式设计** - 支持桌面端和移动端
- ✨ **流畅动画** - 页面切换和交互动画效果
- 🎮 **武器图鉴** - 角色推荐武器展示

## 技术栈

- Vue 3 (Composition API)
- Vite 5
- SCSS
- Vue Router 4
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

访问 http://localhost:5173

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
├── api/                    # Mock API 和请求处理
│   ├── request.js          # 核心数据：角色、阵营、武器、技能
│   ├── character.js        # 角色相关 API 调用
│   ├── faction.js          # 阵营相关 API 调用
│   ├── weapon.js           # 武器相关 API 调用
│   ├── news.js             # 新闻相关 API 调用
│   ├── message.js          # 消息相关 API 调用
│   └── auth.js             # 认证相关 API 调用
├── components/             # 可复用组件
│   ├── character/          # 角色相关组件
│   │   └── CharacterCard.vue
│   ├── home/               # 首页组件
│   │   ├── HeroCarousel.vue
│   │   ├── NewsSection.vue
│   │   ├── FactionCollage.vue
│   │   └── VersionBanner.vue
│   └── layout/             # 布局组件
│       ├── AppNav.vue
│       ├── AppFooter.vue
│       └── PageTransition.vue
├── views/                  # 页面视图
│   ├── HomeView.vue        # 首页
│   ├── CharactersView.vue  # 角色列表页
│   ├── CharacterDetailView.vue  # 角色详情页
│   ├── FactionsView.vue    # 阵营列表页
│   ├── FactionDetailView.vue    # 阵营详情页
│   ├── WeaponsView.vue     # 武器列表页
│   ├── NewsView.vue        # 新闻列表页
│   ├── NewsDetailView.vue  # 新闻详情页
│   └── admin/              # 管理后台
│       ├── AdminLogin.vue
│       └── AdminDashboard.vue
├── router/                 # 路由配置
│   └── index.js
├── stores/                 # Pinia 状态管理
│   ├── app.js
│   └── auth.js
├── composables/            # 可复用逻辑
│   ├── useNavScroll.js
│   ├── useGsapScroll.js
│   └── useGlitchTransition.js
└── assets/                 # 静态资源
    └── styles/             # SCSS 样式文件
        ├── global.scss
        ├── _variables.scss
        ├── _mixins.scss
        └── _animations.scss
```

## 路由结构

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | HomeView | 首页 |
| `/characters` | CharactersView | 角色列表 |
| `/characters/:slug` | CharacterDetailView | 角色详情 |
| `/factions` | FactionsView | 阵营列表 |
| `/factions/:slug` | FactionDetailView | 阵营详情 |
| `/weapons` | WeaponsView | 武器列表 |
| `/news` | NewsView | 新闻列表 |
| `/news/:id` | NewsDetailView | 新闻详情 |
| `/admin/login` | AdminLogin | 管理后台登录 |
| `/admin` | AdminDashboard | 管理后台首页 |

## API 接口文档

### 角色相关接口

#### GET /api/characters
获取角色列表

**参数：**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| page | number | 否 | 页码，默认1 |
| pageSize | number | 否 | 每页数量，默认12 |
| faction | string | 否 | 阵营筛选 |
| attribute | string | 否 | 属性筛选 |
| role_type | string | 否 | 职业筛选 |

**返回示例：**
```json
{
  "code": 200,
  "data": {
    "list": [
      {
        "id": 1,
        "name": "安比·德玛拉",
        "name_en": "Anby Demara",
        "slug": "anby",
        "faction_id": 1,
        "faction_name": "狡兔屋",
        "attribute": "风",
        "role_type": "强攻",
        "birthday": "9/29",
        "height": "158cm",
        "quote": "准备好了吗？",
        "avatar": "https://...",
        "portrait": "https://...",
        "story": "...",
        "is_featured": 1
      }
    ],
    "total": 44,
    "page": 1,
    "pageSize": 12
  }
}
```

#### GET /api/characters/:slug
获取角色详情

**返回示例：**
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "name": "安比·德玛拉",
    "faction_name": "狡兔屋",
    "attribute": "风",
    "role_type": "强攻",
    "birthday": "9/29",
    "height": "158cm",
    "quote": "准备好了吗？",
    "story": "...",
    "weapon_rec": "星徽引擎",
    "weapon_image": "https://...",
    "skills": {
      "normal": {
        "name": "街头格斗",
        "desc": "向前方进行至多五段的攻击，造成物理伤害。",
        "type": "普通攻击",
        "image": "https://..."
      },
      "dodge": {
        "name": "闪避",
        "desc": "快速的冲刺闪避；招式发动期间拥有无敌效果。",
        "type": "冲刺攻击",
        "image": "https://..."
      },
      "quick_assist": {
        "name": "快速支援",
        "desc": "...",
        "type": "快速支援",
        "image": "https://..."
      },
      "special": {
        "name": "特殊技",
        "desc": "...",
        "type": "特殊技",
        "image": "https://..."
      },
      "ultimate": {
        "name": "终结技",
        "desc": "...",
        "type": "终结技",
        "image": "https://...",
        "animation": "https://..."
      }
    }
  }
}
```

### 阵营相关接口

#### GET /api/factions
获取阵营列表

**返回示例：**
```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "name": "狡兔屋",
      "slug": "cunning-hares",
      "description": "新艾利都的「灰色」代理人",
      "story": "...",
      "icon": "https://..."
    }
  ]
}
```

#### GET /api/factions/:slug
获取阵营详情

**返回示例：**
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "name": "狡兔屋",
    "description": "新艾利都的「灰色」代理人",
    "story": "...",
    "icon": "https://...",
    "characters": [...]
  }
}
```

### 武器相关接口

#### GET /api/weapons
获取武器列表

**参数：**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| page | number | 否 | 页码，默认1 |
| pageSize | number | 否 | 每页数量，默认12 |

**返回示例：**
```json
{
  "code": 200,
  "data": {
    "list": [
      {
        "id": 1,
        "name": "星徽引擎",
        "image": "https://...",
        "type": "引擎",
        "rarity": "5"
      }
    ],
    "total": 20,
    "page": 1,
    "pageSize": 12
  }
}
```

## 阵营列表

| 阵营 | 角色数量 | 说明 |
|------|----------|------|
| 🐰 狡兔屋 | 5 | 新艾利都的「灰色」代理人 |
| 🏭 白祇重工 | 4 | 重工制造与空洞探索 |
| 🧹 维多利亚家政 | 4 | 高端家政服务 |
| 🕊️ 罗斯凯利法·外务筹策局 | 2 | 外交与情报机构 |
| 🎯 对空六课 | 4 | 空中防御部队 |
| 🔍 刑侦特勤组 | 4 | 刑侦调查团队 |
| 📚 达识结社 | 1 | 学术组织 |
| ⛰️ 云岿山 | 4 | 山中修行者 |
| 🎪 怪啖屋 | 5 | 表演组织 |
| 🐦 反舌鸟 | 2 | 怪盗组织 |
| 🦊 防卫军·白狐小队 | 0 | 防卫部队 |
| 🎵 天琴座 | 2 | 明星经纪组织 |
| 💪 卡吕冬之子 | 6 | 格斗组织 |
| 🎖️ 奥波勒斯小队 | 4 | 特种部队 |
| 🌟 法厄同 | 1 | 神秘组织 |
| 🏛️ 都市秩序部 | 1 | 城市管理机构 |
| 🎤 妄想天使 | 3 | 偶像组合 |
| 🌿 坎卜斯黑枝 | 4 | 裁决组织 |

## 角色属性

| 属性 | 说明 |
|------|------|
| 物理 | 物理属性伤害 |
| 火 | 火属性伤害 |
| 冰 | 冰属性伤害 |
| 电 | 电属性伤害 |
| 风 | 风属性伤害 |
| 以太 | 以太属性伤害 |
| 凛刃 | 凛刃属性伤害 |
| 烈霜 | 烈霜属性伤害 |

## 角色职业

| 职业 | 说明 |
|------|------|
| 强攻 | 高输出主力 |
| 击破 | 擅长打破敌人防御 |
| 异常 | 擅长施加异常状态 |
| 支援 | 提供增益和回复 |
| 防护 | 保护队友 |
| 命破 | 命途击破特化 |

## 部署说明

### 本地开发

```bash
npm install
npm run dev
```

### 生产部署

```bash
npm install
npm run build
# 将 dist 目录部署到静态服务器
```

### 环境变量

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| VITE_USE_MOCK | true | 是否使用 Mock 数据 |

## 更新日志

### v1.2.0 (2026-07-17)

- ✨ 新增资讯《绝区零》「嗯呢快乐!」
- 🎨 统一阵营页面与资讯页面背景风格（暗色主题）
- 🖼️ 更新导航栏 Logo 图标为官方风格
- 🔗 更新下载链接为最新官方地址
- 📝 修正 README.md 角色数量统计（56位角色）

### v1.1.0 (2026-07-16)

- ✨ 新增怪啖屋阵营角色（伊德海莉·墨菲、卢西娅·艾洛温、爱丽丝·泰姆菲尔德、浮波柚叶、狛野真斗）
- ✨ 新增奥波勒斯小队角色（「席德」、「扳机」、「11号」）
- ✨ 新增卡吕冬之子阵营角色（露西亚娜·德·蒙特夫、派派·韦尔等）
- 🎨 优化技能动画显示比例（1000×600）并居中

### v1.0.0 (2026-07-15)

- 🎉 初始版本发布
- 🎭 角色展示功能
- ⚔️ 技能数据展示
- 🎨 阵营系统
- 📱 响应式设计

## 许可证

MIT
