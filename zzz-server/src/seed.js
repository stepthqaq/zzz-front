import bcrypt from 'bcryptjs';
import pool from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
  const hash = await bcrypt.hash('admin123', 10);
  await pool.query(
    'INSERT INTO admins (username, password) VALUES (?, ?) ON DUPLICATE KEY UPDATE password = ?',
    ['admin', hash, hash]
  );

  const characters = [
    {
      name: '安比',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20white%20hair%20and%20blue%20eyes%20holding%20katana%20sword%20cyberpunk%20style%20neon%20lights&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20character%20female%20swordsman%20white%20hair%20blue%20cyberpunk%20outfit%20dynamic%20pose%20neon%20city%20background&image_size=portrait_16_9'
    },
    {
      name: '妮可',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20woman%20with%20purple%20hair%20wearing%20business%20suit%20confident%20smile%20cyberpunk%20style&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20businesswoman%20purple%20hair%20elegant%20cyberpunk%20attire%20standing%20in%20neon%20office&image_size=portrait_16_9'
    },
    {
      name: '比利',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=robot%20anime%20character%20male%20with%20dual%20guns%20silver%20metallic%20body%20glowing%20eyes%20cyberpunk&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20robot%20warrior%20anime%20style%20silver%20armor%20twin%20pistols%20cyberpunk%20city%20night&image_size=portrait_16_9'
    },
    {
      name: '本',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20man%20with%20red%20hair%20wearing%20heavy%20industrial%20armor%20fiery%20aura%20strong%20build&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20male%20heavy%20armor%20red%20flames%20industrial%20cyberpunk%20style%20powerful%20stance&image_size=portrait_16_9'
    },
    {
      name: '格莉丝',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20green%20hair%20wearing%20goggles%20holding%20wrench%20engineer%20outfit%20tech%20style&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20engineer%20green%20hair%20mechanic%20outfit%20electrical%20effects%20industrial%20background&image_size=portrait_16_9'
    },
    {
      name: '艾莲',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20blue%20hair%20wearing%20maid%20outfit%20elegant%20ice%20powers%20shark%20theme&image_size=square_hd',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20maid%20warrior%20blue%20hair%20ice%20effects%20elegant%20pose%20snowy%20castle&image_size=portrait_16_9'
    }
  ];

  for (const char of characters) {
    await pool.query(
      'UPDATE characters SET avatar = ?, portrait = ? WHERE name = ?',
      [char.avatar, char.portrait, char.name]
    );
  }

  console.log('数据初始化完成');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });