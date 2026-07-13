import axios from 'axios';

const mockCharacters = [
  {
    id: 1,
    name: '安比',
    name_en: 'Anby',
    slug: 'anby',
    faction_id: 1,
    faction_name: '狡兔屋',
    attribute: '电',
    role_type: '强攻',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=1066&fit=crop',
    story: '狡兔屋成员，沉默寡言的剑士。手持长刀，电属性攻击迅猛凌厉。她总是冷静沉着，在战斗中寻找最佳时机。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 1
  },
  {
    id: 2,
    name: '妮可',
    name_en: 'Nicole',
    slug: 'nicole',
    faction_id: 1,
    faction_name: '狡兔屋',
    attribute: '以太',
    role_type: '支援',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=1066&fit=crop',
    story: '狡兔屋老大，精明能干的商人。擅长以太属性支援与资源调配，是团队不可或缺的核心。',
    weapon_rec: '虚空回响',
    is_featured: 1,
    sort_order: 2
  },
  {
    id: 3,
    name: '比利',
    name_en: 'Billy',
    slug: 'billy',
    faction_id: 1,
    faction_name: '狡兔屋',
    attribute: '物理',
    role_type: '强攻',
    avatar: 'https://images.unsplash.com/photo-1556740755-249e1016425c?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1556740755-249e1016425c?w=600&h=1066&fit=crop',
    story: '狡兔屋的机器人成员，双枪射击手，战斗风格华丽。他是团队的火力担当。',
    weapon_rec: '脉冲双枪',
    is_featured: 1,
    sort_order: 3
  },
  {
    id: 4,
    name: '本',
    name_en: 'Ben',
    slug: 'ben',
    faction_id: 2,
    faction_name: '白祇重工',
    attribute: '火',
    role_type: '防护',
    avatar: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=1066&fit=crop',
    story: '白祇重工的防护型代理人，火焰属性，坚如磐石。他总是冲在最前线保护队友。',
    weapon_rec: '燃狱齿轮',
    is_featured: 1,
    sort_order: 4
  },
  {
    id: 5,
    name: '格莉丝',
    name_en: 'Grace',
    slug: 'grace',
    faction_id: 2,
    faction_name: '白祇重工',
    attribute: '电',
    role_type: '异常',
    avatar: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&h=1066&fit=crop',
    story: '白祇重工工程师，电属性异常输出，机械改造专家。她的科技装备让敌人闻风丧胆。',
    weapon_rec: '雷霆核心',
    is_featured: 1,
    sort_order: 5
  },
  {
    id: 6,
    name: '艾莲',
    name_en: 'Ellen',
    slug: 'ellen',
    faction_id: 3,
    faction_name: '维多利亚家政',
    attribute: '冰',
    role_type: '强攻',
    avatar: 'https://images.unsplash.com/photo-1545486332-cf5e347d3957?w=300&h=300&fit=crop',
    portrait: 'https://images.unsplash.com/photo-1545486332-cf5e347d3957?w=600&h=1066&fit=crop',
    story: '维多利亚家政的王牌，冰属性鲨鱼女仆，战斗优雅致命。她将家政服务与战斗完美结合。',
    weapon_rec: '深海访客',
    is_featured: 1,
    sort_order: 6
  }
];

const mockFactions = [
  { id: 1, name: '狡兔屋', slug: 'cunning-hares', description: '新艾利都的「灰色」代理人', story: '狡兔屋是新艾利都最神秘的代理人组织之一' },
  { id: 2, name: '白祇重工', slug: 'belobog-industries', description: '重工制造与空洞探索的专业团队', story: '白祇重工专注于重工制造与空洞工程' },
  { id: 3, name: '维多利亚家政', slug: 'victoria-housekeeping', description: '高端家政服务，战斗同样专业', story: '维多利亚家政以完美服务著称' }
];

const mockNews = [
  { id: 1, title: '1.4版本「虚拟杀机」现已开启', slug: 'v1-4-virtual-killer', summary: '全新代理人登场', content: '<p>新版本上线</p>', is_headline: 1 },
  { id: 2, title: '代理人档案：安比', slug: 'agent-file-anby', summary: '深入了解狡兔屋的沉默剑士', content: '<p>安比档案</p>', is_headline: 0 },
  { id: 3, title: '新艾利都城市探索指南', slug: 'city-guide', summary: '空洞外的都市同样精彩', content: '<p>城市指南</p>', is_headline: 0 }
];

const mockWeapons = [
  { id: 1, name: '星徽引擎', slug: 'starlight-engine', rarity: 5, base_atk: 713, description: 'S级音擎，电属性专属' },
  { id: 2, name: '燃狱齿轮', slug: 'inferno-gear', rarity: 5, base_atk: 713, description: 'S级音擎，火属性专属' },
  { id: 3, name: '深海访客', slug: 'deep-sea-visitor', rarity: 5, base_atk: 713, description: 'S级音擎，冰属性专属' }
];

const mockSkills = {
  anby: {
    normal: { name: '流影斩', desc: '连续挥砍，造成电属性伤害', type: '普通攻击' },
    heavy: { name: '雷霆一击', desc: '蓄力后释放强力斩击，附带麻痹效果', type: '重击' },
    special: { name: '影电闪', desc: '快速穿梭并对沿途敌人造成伤害', type: '特殊技' },
    ultimate: { name: '万雷天牢', desc: '召唤雷电风暴，对范围内敌人造成大量电属性伤害', type: '终结技' }
  },
  nicole: {
    normal: { name: '以太弹', desc: '发射以太能量弹', type: '普通攻击' },
    heavy: { name: '虚空牵引', desc: '将敌人拉向自身并造成以太伤害', type: '重击' },
    special: { name: '支援矩阵', desc: '为队友提供护盾和属性加成', type: '特殊技' },
    ultimate: { name: '次元裂隙', desc: '打开虚空裂隙，对敌人造成持续以太伤害', type: '终结技' }
  },
  billy: {
    normal: { name: '双枪连射', desc: '快速射击，造成物理伤害', type: '普通攻击' },
    heavy: { name: '爆裂弹', desc: '发射高爆弹药，造成范围伤害', type: '重击' },
    special: { name: '战术翻滚', desc: '快速闪避并进入射击模式', type: '特殊技' },
    ultimate: { name: '弹幕风暴', desc: '释放密集弹幕，对区域内敌人造成海量伤害', type: '终结技' }
  },
  ben: {
    normal: { name: '烈焰拳', desc: '燃烧的拳头打击敌人', type: '普通攻击' },
    heavy: { name: '熔岩护盾', desc: '展开火焰护盾，吸收伤害并反弹', type: '重击' },
    special: { name: '烈焰冲锋', desc: '冲锋并撞开敌人', type: '特殊技' },
    ultimate: { name: '火山爆发', desc: '引发地面岩浆喷发，造成大范围火属性伤害', type: '终结技' }
  },
  grace: {
    normal: { name: '电弧枪', desc: '发射电弧能量', type: '普通攻击' },
    heavy: { name: '电磁脉冲', desc: '释放电磁脉冲，造成麻痹和伤害', type: '重击' },
    special: { name: '机械召唤', desc: '召唤无人机协助战斗', type: '特殊技' },
    ultimate: { name: '天网恢恢', desc: '部署电网陷阱，困住并电击敌人', type: '终结技' }
  },
  ellen: {
    normal: { name: '冰刃斩', desc: '挥舞冰刃切割敌人', type: '普通攻击' },
    heavy: { name: '冰霜护盾', desc: '生成冰盾抵挡攻击', type: '重击' },
    special: { name: '寒冰冲刺', desc: '化作冰雾快速移动', type: '特殊技' },
    ultimate: { name: '绝对零度', desc: '将周围温度降至冰点，冻结所有敌人', type: '终结技' }
  }
};

function getMockResponse(url, params) {
  if (url.includes('/characters')) {
    if (url.includes('/characters/')) {
      const slug = url.split('/').pop();
      const char = mockCharacters.find(c => c.slug === slug);
      if (char) {
        return { code: 200, data: { ...char, skills: mockSkills[slug] || mockSkills.anby } };
      }
      return { code: 404, message: '角色不存在' };
    }
    let list = [...mockCharacters];
    if (params.faction_id) list = list.filter(c => c.faction_id === Number(params.faction_id));
    if (params.attribute) list = list.filter(c => c.attribute === params.attribute);
    if (params.role_type) list = list.filter(c => c.role_type === params.role_type);
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 12;
    const total = list.length;
    list = list.slice((page - 1) * limit, page * limit);
    return { code: 200, data: { list, total } };
  }
  if (url.includes('/factions')) {
    return { code: 200, data: { list: mockFactions, total: mockFactions.length } };
  }
  if (url.includes('/news')) {
    return { code: 200, data: { list: mockNews, headline: mockNews.find(n => n.is_headline) } };
  }
  if (url.includes('/weapons')) {
    return { code: 200, data: { list: mockWeapons, total: mockWeapons.length } };
  }
  return null;
}

const useMock = import.meta.env.VITE_USE_MOCK === 'true';

let request;

if (useMock) {
  request = {
    get: (url, config = {}) => {
      const res = getMockResponse(url, config.params || {});
      return Promise.resolve(res);
    },
    post: () => Promise.resolve({ code: 200, data: {} }),
    put: () => Promise.resolve({ code: 200, data: {} }),
    delete: () => Promise.resolve({ code: 200, data: {} })
  };
} else {
  request = axios.create({
    baseURL: '/api',
    timeout: 10000,
  });

  request.interceptors.request.use(config => {
    const token = localStorage.getItem('admin_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  request.interceptors.response.use(
    res => res.data,
    err => {
      if (err.code === 'ECONNREFUSED' || err.code === 'ERR_NETWORK') {
        const mockRes = getMockResponse(err.config.url, err.config.params || {});
        if (mockRes) {
          return mockRes;
        }
      }
      return Promise.reject(err.response?.data || err);
    }
  );
}

export default request;