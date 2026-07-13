-- 绝区零同人官网数据库初始化脚本
CREATE DATABASE IF NOT EXISTS zzz_fan DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE zzz_fan;

-- 管理员表
CREATE TABLE IF NOT EXISTS admins (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  username    VARCHAR(50)  NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL COMMENT 'bcrypt 哈希',
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 阵营表
CREATE TABLE IF NOT EXISTS factions (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(50)  NOT NULL,
  slug        VARCHAR(50)  NOT NULL UNIQUE,
  logo        VARCHAR(255) DEFAULT NULL,
  banner      VARCHAR(255) DEFAULT NULL,
  description TEXT,
  story       TEXT COMMENT '完整剧情设定',
  sort_order  INT DEFAULT 0,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 角色表
CREATE TABLE IF NOT EXISTS characters (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(50)  NOT NULL,
  slug        VARCHAR(50)  NOT NULL UNIQUE,
  faction_id  INT DEFAULT NULL,
  attribute   ENUM('物理','火','冰','电','以太') DEFAULT '物理',
  role_type   ENUM('强攻','击破','异常','支援','防护') DEFAULT '强攻',
  avatar      VARCHAR(255) DEFAULT NULL COMMENT '半身立绘',
  portrait    VARCHAR(255) DEFAULT NULL COMMENT '详情全屏立绘',
  skills      JSON DEFAULT NULL COMMENT '技能 JSON',
  story       TEXT,
  weapon_rec  VARCHAR(255) DEFAULT NULL COMMENT '推荐音擎',
  sort_order  INT DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0 COMMENT '首页推荐',
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (faction_id) REFERENCES factions(id) ON DELETE SET NULL
);

-- 音擎武器表
CREATE TABLE IF NOT EXISTS weapons (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(50)  NOT NULL,
  slug        VARCHAR(50)  NOT NULL UNIQUE,
  rarity      TINYINT DEFAULT 4 COMMENT '4=A 5=S',
  image       VARCHAR(255) DEFAULT NULL,
  base_atk    INT DEFAULT 0,
  stats       JSON DEFAULT NULL COMMENT '副属性等',
  description TEXT,
  sort_order  INT DEFAULT 0,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 资讯表
CREATE TABLE IF NOT EXISTS news (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  title       VARCHAR(200) NOT NULL,
  slug        VARCHAR(200) NOT NULL UNIQUE,
  cover       VARCHAR(255) DEFAULT NULL,
  summary     VARCHAR(500) DEFAULT NULL,
  content     LONGTEXT,
  is_headline TINYINT(1) DEFAULT 0 COMMENT '头条',
  published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 玩家留言表
CREATE TABLE IF NOT EXISTS messages (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  nickname    VARCHAR(50)  NOT NULL,
  content     TEXT NOT NULL,
  status      ENUM('pending','approved','rejected') DEFAULT 'pending',
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 示例阵营
INSERT INTO factions (name, slug, description, story, sort_order) VALUES
('狡兔屋', 'cunning-hares', '新艾利都的「灰色」代理人，游走在规则边缘。', '狡兔屋是新艾利都最神秘的代理人组织之一，成员各怀绝技，在空洞与都市之间游刃有余。', 1),
('白祇重工', 'belobog-industries', '重工制造与空洞探索的专业团队。', '白祇重工专注于重工制造与空洞工程，是城市重建的中坚力量。', 2),
('维多利亚家政', 'victoria-housekeeping', '高端家政服务，战斗同样专业。', '维多利亚家政以完美服务著称，每一位成员都是战斗与家务的双料精英。', 3);

-- 示例角色
INSERT INTO characters (name, slug, faction_id, attribute, role_type, avatar, portrait, is_featured, story, sort_order) VALUES
('安比', 'anby', 1, '电', '强攻', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20white%20hair%20and%20blue%20eyes%20holding%20katana%20sword%20cyberpunk%20style%20neon%20lights&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20character%20female%20swordsman%20white%20hair%20blue%20cyberpunk%20outfit%20dynamic%20pose%20neon%20city%20background&image_size=portrait_16_9', 1, '狡兔屋成员，沉默寡言的剑士。手持长刀，电属性攻击迅猛凌厉。', 1),
('妮可', 'nicole', 1, '以太', '支援', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20woman%20with%20purple%20hair%20wearing%20business%20suit%20confident%20smile%20cyberpunk%20style&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20businesswoman%20purple%20hair%20elegant%20cyberpunk%20attire%20standing%20in%20neon%20office&image_size=portrait_16_9', 1, '狡兔屋老大，精明能干的商人。擅长以太属性支援与资源调配。', 2),
('比利', 'billy', 1, '物理', '强攻', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=robot%20anime%20character%20male%20with%20dual%20guns%20silver%20metallic%20body%20glowing%20eyes%20cyberpunk&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20robot%20warrior%20anime%20style%20silver%20armor%20twin%20pistols%20cyberpunk%20city%20night&image_size=portrait_16_9', 1, '狡兔屋的机器人成员，双枪射击手，战斗风格华丽。', 3),
('本', 'ben', 2, '火', '防护', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20man%20with%20red%20hair%20wearing%20heavy%20industrial%20armor%20fiery%20aura%20strong%20build&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20male%20heavy%20armor%20red%20flames%20industrial%20cyberpunk%20style%20powerful%20stance&image_size=portrait_16_9', 1, '白祇重工的防护型代理人，火焰属性，坚如磐石。', 4),
('格莉丝', 'grace', 2, '电', '异常', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20green%20hair%20wearing%20goggles%20holding%20wrench%20engineer%20outfit%20tech%20style&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20engineer%20green%20hair%20mechanic%20outfit%20electrical%20effects%20industrial%20background&image_size=portrait_16_9', 1, '白祇重工工程师，电属性异常输出，机械改造专家。', 5),
('艾莲', 'ellen', 3, '冰', '强攻', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20blue%20hair%20wearing%20maid%20outfit%20elegant%20ice%20powers%20shark%20theme&image_size=square_hd', 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=full%20body%20anime%20female%20maid%20warrior%20blue%20hair%20ice%20effects%20elegant%20pose%20snowy%20castle&image_size=portrait_16_9', 1, '维多利亚家政的王牌，冰属性鲨鱼女仆，战斗优雅致命。', 6);

-- 示例武器
INSERT INTO weapons (name, slug, rarity, base_atk, description, sort_order) VALUES
('星徽引擎', 'starlight-engine', 5, 713, 'S级音擎，电属性代理人专属，大幅提升暴击率。', 1),
('燃狱齿轮', 'inferno-gear', 5, 713, 'S级音擎，火属性专属，攻击附带灼烧效果。', 2),
('深海访客', 'deep-sea-visitor', 5, 713, 'S级音擎，冰属性专属，提升冰伤与穿透。', 3);

-- 示例资讯
INSERT INTO news (title, slug, summary, content, is_headline) VALUES
('1.4版本「虚拟杀机」现已开启', 'v1-4-virtual-killer', '全新代理人登场，空洞异变加剧。', '<p>1.4版本「虚拟杀机」正式上线，全新S级代理人加入阵容，空洞区域扩展，敬请期待。</p>', 1),
('代理人档案：安比', 'agent-file-anby', '深入了解狡兔屋的沉默剑士。', '<p>安比，狡兔屋核心成员，电属性强攻型代理人。擅长近身斩击，是团队不可或缺的输出核心。</p>', 0),
('新艾利都城市探索指南', 'city-guide', '空洞外的都市同样精彩。', '<p>新艾利都不只是战斗的舞台，街头巷尾隐藏着无数故事与秘密等待发掘。</p>', 0);
