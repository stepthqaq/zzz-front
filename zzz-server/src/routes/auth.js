import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

/** POST /api/auth/login — 管理员登录 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return fail(res, '用户名和密码必填');

  const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
  const admin = rows[0];
  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return fail(res, '用户名或密码错误', 401);
  }

  const token = jwt.sign(
    { id: admin.id, username: admin.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  ok(res, { token, username: admin.username });
});

export default router;
