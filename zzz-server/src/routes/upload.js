import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { ok, fail } from '../utils/response.js';

const router = Router();

/** POST /api/upload/:type — type = characters | news | weapons */
router.post('/:type', authRequired, upload.single('file'), (req, res) => {
  if (!req.file) return fail(res, '未收到文件');
  const url = `/uploads/${req.params.type}/${req.file.filename}`;
  ok(res, { url });
});

export default router;
