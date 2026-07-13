import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import characterRoutes from './routes/characters.js';
import factionRoutes from './routes/factions.js';
import weaponRoutes from './routes/weapons.js';
import newsRoutes from './routes/news.js';
import messageRoutes from './routes/messages.js';
import uploadRoutes from './routes/upload.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const uploadDir = process.env.UPLOAD_DIR || 'uploads';

// 确保上传目录存在
['characters', 'news', 'weapons'].forEach(sub => {
  fs.mkdirSync(path.join(uploadDir, sub), { recursive: true });
});

app.use(cors({ origin: ['http://localhost:5173'], credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态资源托管
app.use('/uploads', express.static(path.resolve(uploadDir)));

// API 路由
app.use('/api/auth', authRoutes);
app.use('/api/characters', characterRoutes);
app.use('/api/factions', factionRoutes);
app.use('/api/weapons', weaponRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/api/health', (_, res) => res.json({ ok: true, message: 'ZZZ Server is running' }));

// 全局错误处理
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ code: 500, message: err.message || '服务器错误' });
});

app.listen(PORT, () => {
  console.log(`ZZZ Server running at http://localhost:${PORT}`);
});
