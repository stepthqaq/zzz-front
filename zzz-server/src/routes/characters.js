import { Router } from 'express';
import pool from '../config/db.js';
import { authRequired } from '../middleware/auth.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

const FIELDS = [
  'name', 'slug', 'faction_id', 'attribute', 'role_type',
  'avatar', 'portrait', 'skills', 'story', 'weapon_rec', 'sort_order', 'is_featured',
];

/** GET /api/characters — 分页 + 筛选 */
router.get('/', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Number(req.query.limit) || 12);
  const offset = (page - 1) * limit;
  const { faction_id, attribute, role_type, featured } = req.query;

  let where = 'WHERE 1=1';
  const params = [];
  if (faction_id) { where += ' AND c.faction_id = ?'; params.push(faction_id); }
  if (attribute)  { where += ' AND c.attribute = ?'; params.push(attribute); }
  if (role_type)  { where += ' AND c.role_type = ?'; params.push(role_type); }
  if (featured)   { where += ' AND c.is_featured = 1'; }

  const [list] = await pool.query(
    `SELECT c.*, f.name AS faction_name, f.slug AS faction_slug
     FROM characters c LEFT JOIN factions f ON c.faction_id = f.id
     ${where} ORDER BY c.sort_order, c.id DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM characters c ${where}`, params
  );
  ok(res, { list, total, page, limit });
});

/** GET /api/characters/:slug — 单角色详情 */
router.get('/:slug', async (req, res) => {
  const [rows] = await pool.query(
    `SELECT c.*, f.name AS faction_name, f.slug AS faction_slug
     FROM characters c LEFT JOIN factions f ON c.faction_id = f.id
     WHERE c.slug = ?`,
    [req.params.slug]
  );
  if (!rows[0]) return fail(res, '角色不存在', 404);
  ok(res, rows[0]);
});

/** POST /api/characters — 新增（管理员） */
router.post('/', authRequired, async (req, res) => {
  const vals = FIELDS.map(f => req.body[f] ?? null);
  const [r] = await pool.query(
    `INSERT INTO characters (${FIELDS.join(',')}) VALUES (${FIELDS.map(() => '?').join(',')})`,
    vals
  );
  ok(res, { id: r.insertId });
});

/** PUT /api/characters/:id — 编辑 */
router.put('/:id', authRequired, async (req, res) => {
  const sets = [];
  const vals = [];
  FIELDS.forEach(k => {
    if (req.body[k] !== undefined) { sets.push(`${k}=?`); vals.push(req.body[k]); }
  });
  if (!sets.length) return fail(res, '无更新字段');
  vals.push(req.params.id);
  await pool.query(`UPDATE characters SET ${sets.join(',')} WHERE id=?`, vals);
  ok(res, null);
});

/** DELETE /api/characters/:id */
router.delete('/:id', authRequired, async (req, res) => {
  await pool.query('DELETE FROM characters WHERE id=?', [req.params.id]);
  ok(res, null);
});

export default router;
