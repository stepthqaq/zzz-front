import { Router } from 'express';
import pool from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

/** POST /api/messages — 公开提交留言 */
router.post('/', async (req, res) => {
  const { nickname, content } = req.body;
  if (!nickname?.trim() || !content?.trim()) return fail(res, '昵称和内容必填');
  const [r] = await pool.query(
    'INSERT INTO messages (nickname, content) VALUES (?, ?)',
    [nickname.trim(), content.trim()]
  );
  ok(res, { id: r.insertId }, '留言已提交，等待审核');
});

/** GET /api/messages — 公开已审核留言 */
router.get('/', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Number(req.query.limit) || 20);
  const offset = (page - 1) * limit;
  const [list] = await pool.query(
    'SELECT id, nickname, content, created_at FROM messages WHERE status = "approved" ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );
  ok(res, { list });
});

/** GET /api/messages/admin — 管理员查看全部（含待审核） */
router.get('/admin', authRequired, async (req, res) => {
  const [list] = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
  ok(res, list);
});

/** PUT /api/messages/:id/status — 审核留言 */
router.put('/:id/status', authRequired, async (req, res) => {
  const { status } = req.body;
  if (!['approved', 'rejected', 'pending'].includes(status)) return fail(res, '无效状态');
  await pool.query('UPDATE messages SET status = ? WHERE id = ?', [status, req.params.id]);
  ok(res, null);
});

/** DELETE /api/messages/:id */
router.delete('/:id', authRequired, async (req, res) => {
  await pool.query('DELETE FROM messages WHERE id=?', [req.params.id]);
  ok(res, null);
});

export default router;
