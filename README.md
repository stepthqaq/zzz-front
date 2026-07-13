# 绝区零同人官网

前后端分离的同人官网项目，视觉风格复刻绝区零官方网站。

## 技术栈

- **前端**: Vue3 + Vite + Pinia + Axios + GSAP + SCSS
- **后端**: Node.js + Express + MySQL + Multer + JWT

## 快速开始

### 1. 数据库

```bash
# 登录 MySQL 后执行建表脚本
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
├── zzz-front/    # Vue3 前端
└── zzz-server/   # Express 后端
```
