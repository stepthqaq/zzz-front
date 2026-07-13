import { Router } from 'express';
import pool from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

const FIELDS = ['name', 'slug', 'logo', 'banner', 'description', 'story', 'sort_order'];

/** GET /api/factions — 全部阵营 */
router.get('/', async (req, res) => {
  const [list] = await pool.query('SELECT * FROM factions ORDER BY sort_order, id');
  ok(res, list);
});

/** GET /api/factions/:slug — 阵营详情 + 所属角色 */
router.get('/:slug', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM factions WHERE slug = ?', [req.params.slug]);
  if (!rows[0]) return fail(res, '阵营不存在', 404);
  const [chars] = await pool.query(
    'SELECT id, name, slug, avatar, attribute, role_type FROM characters WHERE faction_id = ? ORDER BY sort_order',
    [rows[0].id]
  );
  ok(res, { ...rows[0], characters: chars });
});

/** POST /api/factions */
router.post('/', authRequired, async (req, res) => {
  const vals = FIELDS.map(f => req.body[f] ?? null);
  const [r] = await pool.query(
    `INSERT INTO factions (${FIELDS.join(',')}) VALUES (${FIELDS.map(() => '?').join(',')})`, vals
  );
  ok(res, { id: r.insertId });
});

/** PUT /api/factions/:id */
router.put('/:id', authRequired, async (req, res) => {
  const sets = [];
  const vals = [];
  FIELDS.forEach(k => { if (req.body[k] !== undefined) { sets.push(`${k}=?`); vals.push(req.body[k]); } });
  if (!sets.length) return fail(res, '无更新字段');
  vals.push(req.params.id);
  await pool.query(`UPDATE factions SET ${sets.join(',')} WHERE id=?`, vals);
  ok(res, null);
});

/** DELETE /api/factions/:id */
router.delete('/:id', authRequired, async (req, res) => {
  await pool.query('DELETE FROM factions WHERE id=?', [req.params.id]);
  ok(res, null);
});

export default router;
