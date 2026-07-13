import { Router } from 'express';
import pool from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

const FIELDS = ['title', 'slug', 'cover', 'summary', 'content', 'is_headline', 'published_at'];

/** GET /api/news — 分页查询 */
router.get('/', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Number(req.query.limit) || 10);
  const offset = (page - 1) * limit;
  const [list] = await pool.query(
    'SELECT id, title, slug, cover, summary, is_headline, published_at FROM news ORDER BY published_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );
  const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM news');
  ok(res, { list, total, page, limit });
});

/** GET /api/news/:slug — 详情 */
router.get('/:slug', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM news WHERE slug = ?', [req.params.slug]);
  if (!rows[0]) return fail(res, '资讯不存在', 404);
  ok(res, rows[0]);
});

/** POST /api/news */
router.post('/', authRequired, async (req, res) => {
  const vals = FIELDS.map(f => req.body[f] ?? null);
  const [r] = await pool.query(
    `INSERT INTO news (${FIELDS.join(',')}) VALUES (${FIELDS.map(() => '?').join(',')})`, vals
  );
  ok(res, { id: r.insertId });
});

/** PUT /api/news/:id */
router.put('/:id', authRequired, async (req, res) => {
  const sets = [];
  const vals = [];
  FIELDS.forEach(k => { if (req.body[k] !== undefined) { sets.push(`${k}=?`); vals.push(req.body[k]); } });
  if (!sets.length) return fail(res, '无更新字段');
  vals.push(req.params.id);
  await pool.query(`UPDATE news SET ${sets.join(',')} WHERE id=?`, vals);
  ok(res, null);
});

/** DELETE /api/news/:id */
router.delete('/:id', authRequired, async (req, res) => {
  await pool.query('DELETE FROM news WHERE id=?', [req.params.id]);
  ok(res, null);
});

export default router;
