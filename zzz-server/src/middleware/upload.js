import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadRoot = process.env.UPLOAD_DIR || 'uploads';

/** 确保上传子目录存在 */
function ensureDir(sub) {
  const dir = path.join(uploadRoot, sub);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const type = req.params.type || 'misc';
    cb(null, ensureDir(type));
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error('仅支持 jpeg/png/webp/gif 图片'));
  },
});
