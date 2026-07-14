# 绝区零同人官网

前后端分离的同人官网项目，视觉风格复刻绝区零官方网站。

## 技术栈

- **前端**: Vue3 + Vite + Pinia + Vue Router + Axios + GSAP + SCSS
- **后端**: Node.js + Express + MySQL + Multer + JWT

## 快速开始

### 1. 数据库

```bash
# 登录 MySQL 后执行建表脚本
cd zzz-server
mysql -u root -p < sql/init.sql

# 初始化管理员账号 (admin / admin123)
npm run seed
```

### 2. 后端

```bash
cd zzz-server
copy .env.example .env
# 编辑 .env，填入 DB_PASSWORD 和 JWT_SECRET

npm install
npm run dev
# → http://localhost:3000
```

### 3. 前端

```bash
cd zzz-front
npm install
npm run dev
# → http://localhost:5173
```

### Mock 模式（无需后端）

前端支持 Mock 数据模式，无需启动后端即可预览：

```bash
cd zzz-front
# 修改 .env 文件，设置 VITE_USE_MOCK=true
npm run dev
```

## 访问地址

| 服务 | 地址 |
|------|------|
| 前端官网 | http://localhost:5173 |
| 后端 API | http://localhost:3000/api |
| 管理后台 | http://localhost:5173/admin/login |
| 健康检查 | http://localhost:3000/api/health |

## 管理员账号

- 用户名: `admin`
- 密码: `admin123`

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /api/auth/login | 管理员登录 |
| GET  | /api/characters | 角色列表（支持筛选分页） |
| GET  | /api/characters/:slug | 角色详情 |
| GET  | /api/factions | 阵营列表 |
| GET  | /api/factions/:slug | 阵营详情 |
| GET  | /api/weapons | 武器列表 |
| GET  | /api/news | 资讯列表 |
| GET  | /api/news/:slug | 资讯详情 |
| POST | /api/messages | 提交留言 |
| POST | /api/upload/:type | 图片上传（需鉴权） |

## 项目结构

```
zzz/
├── zzz-front/          # Vue3 前端
│   ├── src/
│   │   ├── views/      # 页面视图
│   │   ├── components/ # 组件
│   │   ├── api/        # API 接口
│   │   ├── stores/     # 状态管理
│   │   ├── router/     # 路由配置
│   │   └── assets/     # 静态资源
│   └── package.json
├── zzz-server/         # Express 后端
│   ├── src/
│   │   ├── routes/     # 路由模块
│   │   ├── middleware/ # 中间件
│   │   ├── config/     # 配置文件
│   │   └── utils/      # 工具函数
│   ├── sql/            # 数据库脚本
│   └── package.json
└── README.md
```

## 页面功能

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | 轮播图、版本横幅、下载区、阵营展示、资讯预览 |
| 角色列表 | `/characters` | 角色卡片展示，三行五列网格布局，支持阵营筛选 |
| 角色详情 | `/characters/:slug` | 角色档案、故事、技能（含图标）、阵营伙伴（黑白风格+粉色点缀） |
| 阵营列表 | `/factions` | 阵营卡片展示，点击跳转阵营详情 |
| 阵营详情 | `/factions/:slug` | 阵营信息、背景故事、所属角色列表 |
| 资讯列表 | `/news` | 资讯卡片列表，含头条标识和发布日期 |
| 资讯详情 | `/news/:slug` | 资讯详情内容 |
| 音擎列表 | `/weapons` | 武器/音擎展示 |
| 管理后台 | `/admin/login` | 管理员登录和数据管理 |

## 官方下载链接

项目中的下载按钮已链接到米哈游官方下载地址：

| 平台 | 链接 |
|------|------|
| PC下载 | https://download.mihoyo.com/zzz/pc/latest |
| 安卓下载 | https://download.mihoyo.com/zzz/android/latest |
| iOS下载 | https://apps.apple.com/cn/app/id6448017033 |
| 云游戏 | https://cloud.mihoyo.com/zzz |

## 设计风格

- **角色详情页**: 黑白配色风格，粉色(#ff6b9d)作为强调色，与官方网站保持一致；技能展示含官方图标（普通攻击/闪避/快速支援/特殊技/连携技/核心技）
- **首页**: 深色背景配合霓虹蓝/紫/粉色点缀，赛博朋克风格；轮播图展示版本宣传和联动活动
- **阵营页面**: 四列角色卡片布局，hover效果和选中状态，展示阵营图标和所属角色
- **动画效果**: GSAP实现滚动动画和页面切换效果，扫描线和故障特效

## 开发说明

### 前端环境变量

```bash
VITE_API_BASE_URL=http://localhost:3000/api  # 后端API地址
VITE_USE_MOCK=true                            # 是否使用Mock数据
```

### 后端环境变量

```bash
PORT=3000                                    # 服务端口
DB_HOST=localhost                            # 数据库地址
DB_USER=root                                 # 数据库用户名
DB_PASSWORD=                                 # 数据库密码
DB_NAME=zzz_db                               # 数据库名称
JWT_SECRET=your-secret-key                   # JWT密钥
```
