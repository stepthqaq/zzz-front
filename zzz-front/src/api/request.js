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
    birthday: '9/29',
    height: '158cm',
    quote: '准备好了吗？',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/102162/eecdce796ddabd20b80ab942dc49b754_6877946544895812021.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/102162/eecdce796ddabd20b80ab942dc49b754_6877946544895812021.png',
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
    birthday: '6/21',
    height: '152cm',
    quote: '没有什么是钱解决不了的，如果有，那就加钱！',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/102169/62512dd00e05045759ec3521dddbdef5_8800873235300323298.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/102169/62512dd00e05045759ec3521dddbdef5_8800873235300323298.png',
    story: '万能事务所「狡兔屋」的老大，承接各种空洞调查相关的委托。在新艾利都街头摸爬滚打多年的「老江湖」，在同行间享有「狡兔有三窟，妮可三百窟」的「美誉」。因其圆滑狡黠、黑白通吃的作风，也被很多委托人拉入了黑名单。喜欢钱，但「狡兔屋」常年在赤字边缘徘徊，还背了不少债务。',
    weapon_rec: '聚宝箱',
    weapon_image:'https://act-upload.mihoyo.com/nap-obc-indep/2024/05/27/11536806/1e501eb6d186edb508944520bcca4aad_4555735835165953401.png',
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
    birthday: '2/14',
    height: '165cm',
    quote: '好戏开场了！',
    avatar: 'https://webstatic.mihoyo.com/upload/op-public/2022/05/20/a54460842077b4ca7ce6f04ce8fcea32_2255897375504950444.png',
    portrait: 'https://webstatic.mihoyo.com/upload/op-public/2022/05/20/a54460842077b4ca7ce6f04ce8fcea32_2255897375504950444.png',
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
    birthday: '4/15',
    height: '185cm',
    quote: '有我在，没人能伤害我的队友！',
    avatar: 'https://webstatic.mihoyo.com/upload/op-public/2022/08/23/15b460d611ddea2b83ce16d7ab601af1_7759236297099696876.png',
    portrait: 'https://webstatic.mihoyo.com/upload/op-public/2022/08/23/15b460d611ddea2b83ce16d7ab601af1_7759236297099696876.png',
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
    birthday: '3/8',
    height: '162cm',
    quote: '科技的力量，无可匹敌！',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/113451/0e4a2f50886d5d9dfffcc6029adc6b5e_6984290895133478797.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/113451/0e4a2f50886d5d9dfffcc6029adc6b5e_6984290895133478797.png',
    story: '白祇重工工程师，电属性异常输出，机械改造专家。她的科技装备让敌人闻风丧胆。',
    weapon_rec: '雷霆核心',
    is_featured: 1,
    sort_order: 5
  },
  {
    id: 9,
    name: '简·杜',
    name_en: 'Jane Doe',
    slug: 'jane',
    faction_id: 6,
    faction_name: '刑侦特勤组',
    attribute: '冰',
    role_type: '强攻',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/124678/e0bf1cb7547cbc89b67226ec9bfc9acd_553574231696496548.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/124678/e0bf1cb7547cbc89b67226ec9bfc9acd_553574231696496548.png',
    story: '刑侦特勤组的王牌探员，冰属性强攻型代理人。冷静睿智，是团队的领导者。',
    weapon_rec: '深海访客',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/08/27/160824341/15a02c67d9bcb3ba4b5727280adfb8fe_5211590432320608838.png',
    is_featured: 1,
    sort_order: 9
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
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/113456/ac73015ad575dd0093228a46eebd79d9_882160339076120706.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/113456/ac73015ad575dd0093228a46eebd79d9_882160339076120706.png',
    story: '维多利亚家政的王牌，冰属性鲨鱼女仆，战斗优雅致命。她将家政服务与战斗完美结合。',
    weapon_rec: '深海访客',
    is_featured: 1,
    sort_order: 6
  },
  {
    id: 7,
    name: '维琳娜·艾嘉德',
    name_en: 'Velin Aigard',
    slug: 'velin',
    faction_id: 4,
    faction_name: '罗斯凯利法·外务筹策局',
    attribute: '风',
    role_type: '异常',
    birthday: '9/22',
    height: '172cm',
    quote: '欢迎来到罗斯凯利法，我是外务筹策局总务官，也是诸位此行的向导。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/163769/81a1ed69aa0f5c922796b394cfbe14f6_4187109950906221987.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/163769/81a1ed69aa0f5c922796b394cfbe14f6_4187109950906221987.png',
    story: '维琳娜，外务筹策局的总务官，统筹着罗斯凯利法与新艾利都的往来协作事宜。作为名门艾嘉德家族的后人，维琳娜承袭了一丝不苟的家风，以近乎无懈可击的执行效率与控场能力著称，是诺姆技术官口中能够「应付开会签字和麻烦的大人」的可靠大人。她行事干练、条理分明，待人接物温和得体，优雅从容的微笑下隐含着不容忽视的威慑性。无论是多么棘手的对外事务、荒唐祸端，她都能游刃有余地摆平，但向她求助的代价，却不一定是求助者能够承受的。维琳娜对各类红茶情有独钟，也经常在闲暇时邀请朋友、举行茶会。特别提醒：需要留意她以总务官身份发出的茶会邀请——那往往不止于消遣，更是她用于斡旋局势、悄然推进事态的绝佳场合。作为玛瑟尔集团的管理机构，外策局需要负责处理邦布的退役审批事宜，因此在邦布市民眼中，维琳娜就是传说中的「告死的魔女」，令布遍体生寒的茶会主人。实际上，维琳娜的真实身份，正是邦布世界中耳口相传的「首席天使」。但她并不介意蒙受恶名，魔女的名号在邦布相关事务中也能提供诸多便利，比起成为邦布们口中的天使，她更习惯作为他们沉默的守护者。此外，维琳娜似乎在一些生活细节上出人意料的笨拙，尤其不擅长动植物饲养，有着「绿植杀手」的称号。提议：或许可以作为快速拉近距离的思路之一。',
    weapon_rec: '琳琅鎏心',
    is_featured: 1,
    sort_order: 7
  },
  {
    id: 22,
    name: '诺姆·霍洛维尔',
    name_en: 'Nome Hollowell',
    slug: 'nome',
    faction_id: 4,
    faction_name: '罗斯凯利法·外务筹策局',
    attribute: '火',
    role_type: '击破',
    birthday: '7/26',
    height: '150cm',
    quote: '质量相同的盗洞客和邦布从罗斯凯利法同时坠落，谁会先着地呢~',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/163770/021b182cab019a84305f17c22cef1f43_1209191059516581098.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/163770/021b182cab019a84305f17c22cef1f43_1209191059516581098.png',
    story: '诺姆，外务筹策局首席技术官，亦是玛瑟尔集团技术中枢的核心人物。无论头衔如何冗长或复杂，年轻的诺姆小姐毋庸置疑都是当下邦布技术领域的泰斗级人物，就算是挽昼女士本人，也未必比诺姆更加了解邦布机体中的每一个齿轮和芯片。符合人们对于天才科学家的刻板印象，工程学的精湛技艺与待人接物的水平成反比，认真对待维琳娜制定的《礼仪手册》，也认真地从来不执行。性能至上主义，由于激进的邦布改造技术和站有些缺乏布文关怀的行事作风，一度遭到邦布们的畏惧，被视为是不择手段的可怕科学家。——抱有相仿观点的或许还有外策局实验室的安全工程师们。与其说是「首席专家」的头衔为诺姆戴上了邦布技术的皇冠，不如说诺姆本身就是玛瑟尔集团技术高峰的象征。',
    weapon_rec: '燃狱齿轮',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/07/02/233874762/b2d14a6d726de1b081746fcd86cb6895_6258142348053510809.png',
    is_featured: 1,
    sort_order: 22
  },
  {
    id: 8,
    name: '蕾米埃尔',
    name_en: 'Remiel',
    slug: 'remiel',
    faction_id: 7,
    faction_name: '达识结社',
    attribute: '火',
    role_type: '强攻',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/164847/58722549a77e88c1c1a140aebdc45887_628146939979442711.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/164847/58722549a77e88c1c1a140aebdc45887_628146939979442711.png',
    story: '达识结社的战斗执行官，火属性强攻型代理人。她以绝对的力量和优雅的战斗风格著称，是团队中的核心战力。',
    weapon_rec: '燃狱齿轮',
    is_featured: 1,
    sort_order: 8
  },
  {
    id: 10,
    name: '仪玄',
    name_en: 'Yixuan',
    slug: 'yixuan',
    faction_id: 8,
    faction_name: '云岿山',
    attribute: '物理',
    role_type: '强攻',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/155445/72d22b01e56074b0c69b86f952e64a19_1117254457194153961.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/155445/72d22b01e56074b0c69b86f952e64a19_1117254457194153961.png',
    story: '云岿山的师父，物理属性强攻型代理人。天资与术法兼备，那单薄的肩头承载着无人知晓的砥砺。她的眼神令弟子们敬畏，却也默默守护着每一位弟子的成长。',
    quote: '既入山门，那些俗务繁礼便留在山下吧。',
    weapon_rec: '星徽引擎',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/05/28/15559334/0bf748f38b6ad45058c14ae64590cc50_6056881382473725382.png',
    is_featured: 1,
    sort_order: 10
  },

  {
    id: 12,
    name: '可琳',
    name_en: 'Corin',
    slug: 'corin',
    faction_id: 3,
    faction_name: '维多利亚家政',
    attribute: '电',
    role_type: '异常',
    avatar: 'https://webstatic.mihoyo.com/upload/op-public/2022/07/11/62797155403e116e2e4bf55a90e31506_6231077478078331945.png',
    portrait: 'https://webstatic.mihoyo.com/upload/op-public/2022/07/11/62797155403e116e2e4bf55a90e31506_6231077478078331945.png',
    story: '维多利亚家政的电器专家，电属性异常型代理人。擅长各类电气设备的操作和改造。',
    weapon_rec: '雷霆核心',
    is_featured: 1,
    sort_order: 12
  },


  {
    id: 16,
    name: '伊德海莉',
    name_en: 'Idhay',
    slug: 'idhay',
    faction_id: 9,
    faction_name: '怪啖屋',
    attribute: '冰',
    role_type: '命破',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/158876/08f75c27c495115214021d3f1490b290_6148685139200233765.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/158876/08f75c27c495115214021d3f1490b290_6148685139200233765.png',
    story: '伊德海莉是S级冰属性命破代理人，她可在降低一定血量后获得增伤效果，同时处于以太帷幕中时也可获得多种增益。实战中，伊德海莉的输出方式主要围绕蓄力攻击展开。蓄力期间可触发格挡并获得增益效果，也可通过蓄力衔接特殊技等操作打出更强力的招式。',
    weapon_rec: '深海访客',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/10/31/76099754/9f57c94721f0822d7f94fc5a8403dd62_3014210163675024966.png',
    is_featured: 1,
    sort_order: 16
  },
  {
    id: 18,
    name: '狛野真斗',
    name_en: 'Komano Shinto',
    slug: 'shinto',
    faction_id: 9,
    faction_name: '怪啖屋',
    attribute: '物理',
    role_type: '强攻',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/158864/da2df60f3301effcdb2cce40a1bb8908_4607282289498899812.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/158864/da2df60f3301effcdb2cce40a1bb8908_4607282289498899812.png',
    story: '怪啖屋的精英特工，物理属性强攻型代理人。擅长近身格斗，是团队中的战斗先锋。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 18
  },
  {
    id: 19,
    name: '卢西娅',
    name_en: 'Lucia',
    slug: 'lucia',
    faction_id: 9,
    faction_name: '怪啖屋',
    attribute: '火',
    role_type: '异常',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/158875/014903bb6d6083bc8975aa90e20d936a_6461815687505801445.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/158875/014903bb6d6083bc8975aa90e20d936a_6461815687505801445.png',
    story: '怪啖屋的火焰专家，火属性异常型代理人。能够操控火焰进行范围攻击，让敌人无处可逃。',
    weapon_rec: '燃狱齿轮',
    is_featured: 1,
    sort_order: 19
  },
  {
    id: 20,
    name: '爱丽丝·泰姆菲尔德',
    name_en: 'Alice Tempfield',
    slug: 'alice',
    faction_id: 9,
    faction_name: '怪啖屋',
    attribute: '以太',
    role_type: '支援',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/155981/89dc2b52ab90b5e3553ba108ffef6ce2_8341057295992283188.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/155981/89dc2b52ab90b5e3553ba108ffef6ce2_8341057295992283188.png',
    story: '怪啖屋的舞台策划师，以太属性支援型代理人。擅长创造梦幻般的战斗场景，为队友提供强力增益。',
    weapon_rec: '虚空回响',
    is_featured: 1,
    sort_order: 20
  },
  {
    id: 21,
    name: '浮波柚叶',
    name_en: 'Fubuki Yuzuha',
    slug: 'yumemi',
    faction_id: 9,
    faction_name: '怪啖屋',
    attribute: '物理',
    role_type: '支援',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/155983/d199623f93344770295bb5fe5bdbf59f_1590067043750521175.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/155983/d199623f93344770295bb5fe5bdbf59f_1590067043750521175.png',
    story: '浮波柚叶是S级物理属性支援代理人，拥有独特的染色机制，异常强力辅助，可提供攻击与多种增伤增益。通过强化特殊技或终结技给敌人施加甜蜜惊吓状态，浮波柚叶可以通过独特的染色机制，根据队友的属性，在后台打出相应的属性攻击，配合前台异常属性c，加速积蓄速度，加快异常出伤频率。此外，在甜蜜惊吓状态下，全队角色还会基于柚叶的初始攻击力获得攻击力加成，同时提升全队角色造成的伤害。',
    weapon_rec: '星徽引擎',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/07/09/15559334/d02bc114b91b0a8b9b34fda67c5fd527_1372687956577332606.png',
    is_featured: 1,
    sort_order: 21
  },
  {
    id: 23,
    name: '叶瞬光',
    name_en: 'Ye Shunguang',
    slug: 'shunguang',
    faction_id: 8,
    faction_name: '云岿山',
    attribute: '凛刃',
    role_type: '强攻',
    birthday: '1/20',
    height: '162cm',
    quote: '我愿执剑，碎尽万般因果。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/160752/969653ea3e021389846c42b3c4f27ab4_6855945976697123603.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/160752/969653ea3e021389846c42b3c4f27ab4_6855945976697123603.png',
    story: '「虚狩」代表着新艾利都最高的荣誉与最强的守护之力。市长会在每一位虚狩的名前，冠以一个独一无二的称号。这些称号不仅是为了表彰他们无可替代的功绩，更是为了让世人永远铭记每一位虚狩独一无二的意志。而于叶瞬光而言，她的称号是——「青溟司命」。这寓意着叶瞬光早已不再是被剑所束缚的受害者，而是真正能够驾驭这股力量的剑主。它不仅指代叶瞬光拥有执掌青溟剑的能力，更是要让所有人时刻铭记：这份荣耀的背后，是永恒的，正在进行着的牺牲。它见证着每一次剑光闪耀背后，都有着记忆的流沙在无声滑落。它铭记着每一次成功守护背后，都有着感官的世界在悄然褪色。这就是新艾利都的「青溟司命」。她不是神，却执掌着超乎寻常的力量，也背负着连神明都为之动容的代价。所以，当你看见那道耀眼的剑光划破长夜时，请不要忘记——那是一位少女通过燃烧自己而点燃的，守护的光芒。',
    weapon_rec: '星徽引擎',
    weapon_image: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/12/25/233874762/9291b80daf543dcd16a843649599552e_3888721966228477071.png',
    is_featured: 1,
    sort_order: 23
  },
  {
    id: 24,
    name: '潘引壶',
    name_en: 'Pan Yinhuhu',
    slug: 'yinhuhu',
    faction_id: 8,
    faction_name: '云岿山',
    attribute: '物理',
    role_type: '防护',
    birthday: '5/10',
    height: '192cm',
    quote: '草木尚知食尘饮露，修炼术法断不可饿着肚子呀。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/155425/9addb3fb69ed17ec48fed8a65cd7abfa_8616291384884159001.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/155425/9addb3fb69ed17ec48fed8a65cd7abfa_8616291384884159001.png',
    story: '潘引壶，云岿山门下弟子，随便观的首席大厨兼财务管理人，使得一手好拳法，精通点穴术。作为随便观里管钱的人，他深谙节流生财之道，5000丁尼的肉他能讲价到500丁尼，能在家自己做出来的物品他绝不会到外面购买，各大超市商店的优惠券他都能随手从身上掏出来。拜他所赐，随便观的成员每天都能吃到美味而实惠的饭菜。作为掌勺大厨，他对于菜品的口味要求严格，且高度重视同伴们的评价。此外，推测由于他长期的省钱行为，无论是随便观的总经费还是他自己的私人小金库，其数额都已经积攒到了能让人两眼一直的程度。作为放眼整个新艾利都也极为罕见的熊猫希人，潘引壶自儿时起便无任何亲人帮衬，独自在新艾利都摸爬滚打。没真正被饿过的人不会知道饥饿有多可怕，为了混口饭吃，潘引壶把自己能尝试的职业都做了一遍，最终因以太适性良好而成为了盗洞客。成为盗洞客的他因一次偶然遇到了仪玄，在被暴打及点化后选择拜入云岿山门下，通过修炼术法净化自己日渐暴戾的心性。由于拜入门下的时间较晚，他的师弟师妹实际上很少，主人，您就是其中之一，因此他会用给您开小灶、塞给您商店优惠券等方式来表达身为师兄对您的关爱。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 24
  },
  {
    id: 25,
    name: '橘福福',
    name_en: 'Ju Fufu',
    slug: 'fufu',
    faction_id: 8,
    faction_name: '云岿山',
    attribute: '火',
    role_type: '击破',
    birthday: '1/6',
    height: '142cm',
    quote: '云岿山上有猛虎，仗义行侠好威风！',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/155411/dbbf26de8101c4e37e36eeaac7eacca8_2394560732779416390.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/155411/dbbf26de8101c4e37e36eeaac7eacca8_2394560732779416390.png',
    story: '橘福福，新艾利都少见的虎希人，个子和年纪小小却是随便观的大师姐，最早拜入仪玄门下的弟子之一。「什么事情都能办妥」、「甚至能让师父乖乖听话」、「指导课业最为耐心细致」、「团建餐厅的选择总是很有品味」。——云岿山修者考评档案，弟子互评页。「师父交代的差事总是出纰漏」、「不管说话还是打架都没有气势」、「不会跟反派放狠话」、「诸位师弟师妹都比我更成器」。——云岿山修者考评档案，弟子自评页。「神通广大大师姐，仗义行侠好威风一一路过寝舍的时候，我听她自己这么念叨的。不过，我很赞同。」——云岿山修者考评档案，师父评价页。另外：建议您建议云岿山加强网络安全建设工作，减少弟子隐私泄露风险。虎希人，曾群聚在远离新艾利都城区的山林中定居的希人种族，据我以雅努斯区数个街区监控记录为样本进行的推算，目前于新艾利都范围内活动的虎希人市民不超过二十位。旧都陷落事件中，零号空洞的次生空洞灾害亦在虎希人聚居地爆发。据档案记载，突然形成并吞没了聚居地的空洞中出现了复数头恶名以骸，98%登记在册的虎希人市民在此空洞灾害中丧生，幸存者多为老病幼弱者——若非所属云岿山的修者小队在半小时内抵达聚居地开展救灾工作，「橘福福」的名字大概并不会出现在您的代理人档案中。结合修者组织云岿山档案所记录之日期，可以推测橘福福在旧都陷落时期即已拜入现任云岿山领袖仪玄门下。',
    weapon_rec: '燃狱齿轮',
    is_featured: 1,
    sort_order: 25
  },
  {
    id: 26,
    name: '琉音',
    name_en: 'Liuyin',
    slug: 'liuyin',
    faction_id: 19,
    faction_name: '坎卜斯黑枝',
    attribute: '物理',
    role_type: '击破',
    birthday: '5/28',
    height: '145cm',
    quote: '投诉?别生气呀~考虑到您气色不好，刚才那是特地为您准备的「红温」服务呢~',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/160147/b7808860e5bf066a6cb3acf54d6c1bc9_8466808847992282540.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/160147/b7808860e5bf066a6cb3acf54d6c1bc9_8466808847992282540.png',
    story: '琉音，TOPS「跨部门响应客服中心」的客服人员，更鲜为人知的身份则是坎卜斯黑枝的「裁决官」。虽然自诩是TOPS的金牌客服，收到的投诉却是部门之中最多的那一位。虽然从不声张自己作为裁决官的权力，却总能做出最接近真相的裁断。琉音天生便能听到空洞中人类濒死前的声音，对于亡者之语的聆听是一种无双的天赋——对年幼的琉音来说却也是痛苦的诅咒。但无论是天赋还是诅咒，琉音都已经将其化为裁决真相的利器，无论背负了怎样的命运和劫难，她都已行路至此。「诅咒」—不只是对于空洞中无处不在的亡者之声对身心折磨的形容，也用于描述这份「不详」的天赋所带来的厄运。某次次生空洞灾害爆发的前夕，琉音所在街区的民众在城建公司的蛊惑下，将身怀「不详」的年幼琉音作为「祭品」送入了空洞，希图保全自己的性命。对人性之恶知之甚少，却身怀天生的善良的少女，甘愿用自己的性命换来大家的性命。但当她迈入空洞，这份受诅咒的天赋却让她得知了残酷的真相：一切皆是城建公司的阴谋，被购买了巨额保单的居民们注定要死在空洞中，而琉音只是被利用为诱骗居民们留下的工具。她听到自己的不详隐秘如何被出卖，听到身死居民们对她的怨恨，听到了所有亡者的心声和生者的谎言…她已经忘记自己是如何跋涉过那片荒原，但当她被黑枝所接纳的那一日起，她已经做好了万全的准备：在谎言与真相的无休挣扎之间，她将学会用自己的方式裁决善恶。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 26
  },
  {
    id: 27,
    name: '般岳',
    name_en: 'Banyue',
    slug: 'banyue',
    faction_id: 19,
    faction_name: '坎卜斯黑枝',
    attribute: '火',
    role_type: '命破',
    birthday: '7/24',
    height: '200cm',
    quote: '我所护佑之地，岂容尔等邪祟踏足!',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/160148/571c11b813124451065413f16b75122e_2157431896260881852.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/160148/571c11b813124451065413f16b75122e_2157431896260881852.png',
    story: '般岳，一位在卫非地开设武馆、门下学徒众多的智能构造体，存活于世已有很长时间，人称「般岳师父」。他有着如石狮子般威严的外表，武艺高强，与云岿山现任门主仪玄有着多年的交情。作为武术高手，般岳寡言而可靠，行事风格与观念古朴，对门下习武的学徒严以管教，是因材施教、授人以渔的武学宗师。他有着名为「怒相」的战斗特殊形态，一旦开启，可将眼前邪祟尽皆诛伏。作为长期居住于卫非地的普通居民，平日的般岳则性格温和沉稳，不善情感表达，言辞举止颇有古人之风。他自知跟不上人类时尚潮流的发展，私下正学习着各类网络新潮用语中，然而因为理解不到位，时常会造成一些让人哭笑不得的误会。此外，般岳似乎很喜欢石墩子等球状物体。若与其独处因其沉默而陷入冷场，推荐以球状物来唤起其好奇心。般岳的真实身份，是多年前由TOPS秘密开发的、专门用于镇压秽息的杀戮机械，代号「肃灭单元·零型」。其所植入的算法指令会使其基于消灭秽息的最合理方案进行行动，这往往意味着他会无差别抹杀连同秽息与受灾民众在内的视线内所有可动目标。在某次行动失败后，作为杀戮机械的般岳被TOPS所遗弃，却又被某位莅临莱姆尼安空洞的智者遇到，改写了他的核心，为他构筑了新的智能逻辑，这也使得般岳逐渐拥有了自我意识。后面般岳被卫非地矿区旧址当时的居民们所接纳，让他融入了「为人」的生活。十年前矿区旧址秽息大爆发那次浩劫，般岳赶往救援民众，但在绝对合理化的算法逻辑的作用下舍弃了部分被判断为无法得救的居民。他救出了年幼的叶瞬光与叶释渊，却也种下了对自身「见死不救」罪孽的心结。般岳也因此未能主动接受禁果测试，哪怕其已经符合广义上智能构造体的特征，却仍未被正式认定为智能构造体。在接受来自坎卜斯黑枝的裁决官琉音的裁定后，般岳决心以未来的守护，弥补往昔的悔意。经琉音引荐，现今他已经成为坎卜斯黑枝裁决官的一员，开启了全新的旅程。',
    weapon_rec: '燃狱齿轮',
    is_featured: 1,
    sort_order: 27
  },
  {
    id: 28,
    name: '照',
    name_en: 'Zhao',
    slug: 'zhao',
    faction_id: 19,
    faction_name: '坎卜斯黑枝',
    attribute: '冰',
    role_type: '防护',
    birthday: '10/14',
    height: '118cm',
    quote: '既然来了，不妨和我做个交易?',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/160754/95e9f42f1bdb9c52d71867aeabf24d50_5158550196748352648.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/160754/95e9f42f1bdb9c52d71867aeabf24d50_5158550196748352648.png',
    story: '照，坎卜斯黑枝的裁决官，早期加入黑枝的精锐成员之一。外表看起来单纯可爱，其实心思细腻缜密，有原则。重视「价值」与「等价交换」。并非指用金钱来衡量某个单位的价格，而是分析目标的能力与潜力，对其能产生的作用进行更客观与长远的评估。据说这并不是照进入黑枝之后因为工作原因树立的观念，而是在孩童时代便已萌生的想法。照不仅对他人会做出评估，对自己也是这么要求的。「只有存在价值的人才能被看见。」虽然不会明显表露，但照对没有缘由的外来善意抱有警惕心。因为这有悖于她「等价交换」的观点，会认为对方是有更深层的目的所以才提供帮助。因此与照打交道时，建议以实现共同利益为首要考量，如果想要以纯粹的善意与热忱打破她的防备，恐怕需要花费很大的精力。另有一条无法明确证实的情报：照很喜欢吃蔬菜，并且不喜欢吃肉类食物，但她似乎在假装自己也爱吃肉。照从小生活在一个贫穷困顿又人数众多的家族中，大部分时候，亲情与信任加起来都敌不过一句「谁能带来利益，谁就能有更多食物。」照的长相讨喜，但也会让人觉得好欺负。在那种弱肉强食的环境中容易被一眼判定为「低价值」的存在。因此在家族中，照被长辈们判定为无法派上用场的人，难逃被轻视和抛弃的命运。直到她遇到了某位来自黑枝的掌权人，她潜藏的能力被一眼发掘了出来。自此，她将家族的过往密封起来，加入了黑枝，立志要展现真正的价值。「只要你有价值，就能在泥沼中被看见。」',
    weapon_rec: '深海访客',
    is_featured: 1,
    sort_order: 28
  },
  {
    id: 29,
    name: '普罗米娅',
    name_en: 'Promia',
    slug: 'promia',
    faction_id: 19,
    faction_name: '坎卜斯黑枝',
    attribute: '冰',
    role_type: '异常',
    birthday: '12/23',
    height: '174cm',
    quote: '我早已做好折断的准备了。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/163311/2e5bccbbb3750090c44d2f7250bdfd1f_3992712527932497389.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/163311/2e5bccbbb3750090c44d2f7250bdfd1f_3992712527932497389.png',
    story: '普罗米娅，坎卜斯黑枝的裁决官，主要负责「处刑」的工作。相比于黑枝里其他性格鲜明的裁决官，普罗米娅更像是一座隐藏在水面下的冰山。她沉默寡言，几乎没有出于个人生活爱好的活动。对于TOPS财联的大部分人而言，他们不希望自己的与普罗米娅产生任何交集。倘若不幸东窗事发、被坎卜斯黑枝盯上，那些战战兢兢的违规者们祈祷的第一件事便是负责审查案件的裁决官不是普罗米娅。公司内部私下流传着一条传闻，但没人敢公开讨论。在进入坎卜斯黑枝以前，普罗米娅出身于恶名昭著的清道夫，一个效力于卡吕冬、负责清扫「不稳定因素」的外环组织。普罗米娅的手铐是在加入黑枝时被赋予的，这是她主动提出的，加入黑枝唯一的条件。黑枝并没有收走手铐的钥匙，但在任务以外，普罗米娅几乎不就会主动解开手铐。对她而言，这是束缚，亦是审判。传闻是对的。对于身为清道夫的普罗米娅而言，曾经的她最主要的工作，便是处理那些遭到不可逆侵蚀症的「以骸」，了结他们的生命与痛苦。她本以为，这是为了某种宏大的使命，是为了脚下的土地。她颤抖着，接受了这样沉重的命运。直到真相大白。那个自负的、锋芒毕露的杀手死去了。幸存下来的，不过是一个背负命运与愧疚的囚徒。',
    weapon_rec: '深海访客',
    is_featured: 1,
    sort_order: 29
  },
  {
    id: 30,
    name: '星徽·比利·奇德',
    name_en: 'Star Badge Billy Kid',
    slug: 'star-billy',
    faction_id: 1,
    faction_name: '狡兔屋',
    attribute: '物理',
    role_type: '命破',
    birthday: '11/25',
    height: '188cm',
    quote: '只是个路过的一一星徽骑士!',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/163303/6b788347b8b8df5f8ade26670948d4f1_927850052542582572.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/163303/6b788347b8b8df5f8ade26670948d4f1_927850052542582572.png',
    story: '啊？比利的新装备？他最近确实常和我提起想预支工资买个大家伙，肯定又是什么限量啦、绝版啦、等身周边之类的，反正别放在狡兔屋的客厅就行。我现在也没空管这个啦，等我搞完手头的大单子再——」电话那头，妮可断断续续的语音戛然而止。「他的新形态？算是意料之中吧…不，还是有一点挺出人意料的——他还记得那条红围巾。」莱特。「你的意思是，你的新装备可以变出枪，也能变出炮…什么都能变？真的吗？那能变出青花鱼吗？！…果然不行啊，我就知道，没劲。」猫又给比利的「武备宣讲会」测试反馈打了0分。「你以为星徽骑士，只诞生于被选中的名字之中吗？你错了，只要在黑暗面前仍怀抱勇气——星徽，便会回应你的呼唤！」《星徽骑士》第二季第七集。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 30
  },
  {
    id: 31,
    name: '佩洛伊斯',
    name_en: 'Pelois',
    slug: 'pelois',
    faction_id: 16,
    faction_name: '法厄同',
    attribute: '以太',
    role_type: '强攻',
    quote: '攥紧天光淬过的缰绳，被灼伤的事物不曾隐没于皮肤--直到重新踏上被允诺的金车。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/163758/c012ad90d1208ae8af8720a480c525f2_735955790455611988.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/163761/ffd8d102dd14599857d971a93116f0a3_8620963032912252782.png',
    story: '佩洛伊斯是以太属性的强攻特性代理人，他可以通过不同的攻击回复资源条来打出强化普攻；佩洛伊斯喧响值满2000点便可施放终结技，通过施放上下左右四种终结技，他能获得不同的战斗增益，以此对敌人造成高额伤害。若队友满足条件，还能使佩洛伊斯的暴击伤害获得提升，在施放连携技时，获得一定点数的喧响值。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 31
  },
  {
    id: 32,
    name: '南宫羽',
    name_en: 'Nangong Yu',
    slug: 'nangongyu',
    faction_id: 18,
    faction_name: '妄想天使',
    attribute: '以太',
    role_type: '击破',
    birthday: '9/29',
    height: '156cm',
    quote: '接下来，是只有乖孩子才能拥有的惩、罚、时、间一一哇哦，你好像已经开始期待了?',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/161823/80341212d20fc50549ad4ce34aa97da0_8019290178284766871.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/162659/d3c6e69268a368cb5a95fffb526d1949_6722580277650049303.png',
    story: '南宫羽，偶像团体「妄想天使」的队长与编舞担当，拥有罕见以太适性体质、敏锐商业嗅觉和卓越偶像才能的「天才」。虽然总以一副慵懒神态示人，调侃队友、玩笑不断，收到的恶评却往往是团队中最少的。虽然总宣称自己的梦想是「借来的」，却为这个小小的舞台倾注了超越常人的心血与感情。南宫拥有一种举重若轻的天赋——无论是舞蹈、说唱、投资，还是洞察人心。这份天赋曾是支撑她轻松扮演「队长」角色的面具，却也一度让她与内心真实的渴望隔阂相望。但无论最初是出于对挚友的责任，还是后来对舞台难以割舍的眷恋，她都已在灯光与观众的注视下，将借来的星火淬炼成了属于自己的光芒。「天赋」是令南宫游刃有余的光环，也曾是遮蔽她感知真实心意的雾障。她善于为一切事物估值与规划，却唯独无法为「梦想」这个看似虚无的概念标价。在妄想天使成立之初，面对那个抠门到需要向练习生倒收教学费的事务所，南宫羽第一次感到自己那套「总能抓住商机」的天赋失效了。她可以计算出最优的舞步编排，能预判哪支股票会涨，却无法算出如何让这个承载千夏梦想的脆弱组合活下去。当最后的积蓄见底，而唯一的主唱即将因经济压力退出时，一个危险的「机会」找上了门——利用她们未被登记的以太适性体质，进入空洞，为一笔高额报酬执行一次「物资回收」委托。那并非舞蹈练习室，而是真正的生死场。手中用于防身的简陋武器，其重量与舞台道具天差地别；而身边千夏因恐惧而急促的呼吸声，比任何观众的欢呼都更揪紧她的神经。那次委托，她们最终侥幸完成了任务，带回了足以维系组合存续的报酬。但当她们跌跌撞撞地回到安全区，看着手中沾满尘垢的酬金时，南宫感到的并非喜悦。她意识到，自己愿意为之赌上性命、承受恐惧的，早已不再是「帮助朋友实现梦想」这个抽象的责任。而是在那个破旧练习室里，千夏写下的旋律，爱芮唱出的歌声，是尚未到来的、属于她们自己的歌声与舞台。那份渴望本身，已经有了无法用任何投资回报率来衡量的重量。从那天起，她依然会计算：如何用最小的代价，守护住这个由她亲手拉入局、并已无法割舍的「廉价梦想」。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 32
  },
  {
    id: 33,
    name: '爱芮',
    name_en: 'Airi',
    slug: 'airi',
    faction_id: 18,
    faction_name: '妄想天使',
    attribute: '以太',
    role_type: '异常',
    birthday: '6/7',
    height: '150cm',
    quote: '让我们一起，创造世界上最一一美好的舞台!',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/161825/1638cc9d66e2a69dff75423f15e6316c_8451519298098096624.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/161825/1638cc9d66e2a69dff75423f15e6316c_8451519298098096624.png',
    story: '爱芮，「妄想天使」组合的主唱和门面担当。阳光元气的她总能在舞台上闪闪发光，为「梦想家」们带来治愈和能量。爱芮有着近乎完美的声线，但其实她几乎没有受到过专业训练；曾经的爱芮只是出于对自己的偶像——隐退歌后「瑟汐」——的喜爱，开始模仿和跟唱对方的作品，但也由此发现了自己的歌唱天赋。虽然爱芮的歌唱水平非常专业，但她在舞蹈方面却有些缺乏基础；虽然进行了努力练习，但面对一些复杂动作还是会手足无措。好在粉丝们十分认可她「即便跳不好，也要努力跳」的态度。「拼劲全力，也要驯服自己跟不上节奏的四肢，这就是我们『妄想天使』的主唱大人！」——某位「梦想家」在演唱会后涕泪横流地说道。和舞台上光鲜亮丽的形象不同，爱芮的本体其实是为作战而生的「A-H0L0」型高智能战术构造体；但随着一次次战斗行动，她逐渐开始抗拒这种「给他人带去痛苦」的感觉。在和同型号的战友们一起被遗弃在空洞中后，她又因为瑟汐的歌声而苏醒；在艾利都，她看到那样的歌声能让人们萌生出「希望」、沉醉于「妄想」，于是逐渐萌生了自己唱歌的想法；机缘巧合下，她担任过瑟汐的「替声」，又在瑟汐隐退后回归人群。直到因为南宫和千夏的邀请加入妄想天使，爱芮才真正站到了台前，与热爱她声音的「梦想家」面对面互动。也许是出于过去经历的影响，爱芮对自己的构造体身份深感自卑；切换到构造体形态后，她会变得胆小怕生，说话也慢吞吞的。然而，一旦开启元气偶像的虚拟投影，她又会马上回归热情开朗、充满活力的状态，像小太阳一般照耀身边的队友与台下的「梦想家」们。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 33
  },
  {
    id: 34,
    name: '千夏',
    name_en: 'Chinatsu',
    slug: 'chinatsu',
    faction_id: 18,
    faction_name: '妄想天使',
    attribute: '物理',
    role_type: '击破',
    birthday: '6/7',
    height: '150cm',
    quote: '啊啊啊!好、好紧张...好想找条地缝一一把所有观众都捶进去!',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/161826/b9b035a1078de47cbb193bd74c6d5e0e_1368826831814538977.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/161826/b9b035a1078de47cbb193bd74c6d5e0e_1368826831814538977.png',
    story: '千夏是「妄想天使」偶像组合的成员之一，同时也是团队发行所有音乐的作曲人。既要保证高质量的音乐创作，又要跟上大家的练习进度、配合舞台演出，这对千夏并不是什么容易的事情。面对难以承受的压力，她有时会行使「三十六计跑为上计」的谋略，以逃避队长南宫羽的魔鬼排期。备注：据可靠情报推测，大部分时间该谋略得以施行，都多亏了南宫羽本人的故意放水。与同为「妄想天使」组合一员的南宫羽自小认识，与对方相伴一同长大，二人虽然看似喜欢互相打闹，其实十分依赖彼此。与另一位成员爱芮则在音乐话题上颇有共同语言，据爱芮所言，她们经常在录音棚讨论一整天新歌的曲调处理方式，直到不觉间头挨着头沉沉睡去。千夏性格较为内向，相比团体活动更喜欢一人独处。不过，她的两位队友深谙她「难以拒绝他人」和「经不起夸赞」的性格弱点，正在通过脱敏训练逐步帮她克服社交恐惧症（进度约为25%）。虽然在大部分粉丝看来，千夏的「废柴」属性是个不可多得的萌点，但她本人似乎很想撕下这一标签，成为自信满满的「合格偶像」。作为乐曲的幕后创作者，她时常想逃下舞台，但千夏事实上又并非像她声称的那样对台前演出毫无眷恋。证据：千夏床头的便利签，上面写着如下内容——绝对不可以让粉丝失望，要给他们最好的舞台！千夏喜欢看上去可爱的甜食，因此经常会买到徒有其表、糖度超标的食物，而这一点总是遭到南宫的嘲笑。即便如此，南宫和爱芮在为千夏挑选礼物时，仍然会心照不宣地选择外形花哨的小蛋糕。千夏还喜欢气味馨香的东西，会亲手制作香薰蜡烛，因为这些东西会帮她收凝神思、激发灵感。在进入自己的「音乐王国」时，千夏会格外专注，以至于难以听到外界的任何声音。备注：据爱芮所说，千夏曾因为写歌而烧干了南宫的限量版茶壶，并为了向后者道歉，为其端茶送水超过两周时间。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 34
  },
  {
    id: 35,
    name: '希希芙',
    name_en: 'Hixifu',
    slug: 'hixifu',
    faction_id: 17,
    faction_name: '都市秩序部',
    attribute: '电',
    role_type: '强攻',
    birthday: '1/10',
    height: '156cm',
    quote: '你们说的「爱」和「责任」可真复杂。我只知道一一喜欢的，就咬住不放~',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/162662/21b34b51b613b2cf1bcc703633643c18_4470122491424768966.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/162663/d9f56330c5f7d6816fcb39d12538eaa3_5339370129160018679.png',
    story: '希希芙，新艾利都治安局秩序督察麾下的案件专员，正在积极竞选「Random Play」二楼的新室友中。比起来自行动和任务本身的危险，更害怕的是来自长官的来电。行动中的专业素养比外表和言语表现出来的可靠得多，仅凭五感和直觉便能做出正确的判断。虽然自称是只遵循本能、自私任性的「坏蛋」，做出的选择却时常闪烁着超越利益的人性微光。虽然对秩序与正义嗤之以鼻，却能成为追猎恶性罪犯最锋利的匕首。但无论是用于自保的谎言、用以反水的獠牙，还是那套「趋利避害」的野生哲学，希希芙都已将其化为保护仅存之物的盾牌。无论背负着怎样的过往与枷锁，她已决心在此立足。「本能」是希希芙赖以生存的基石，却也成了将她拖入更深处漩涡的引力。她过于信赖那些从气味、痕迹与肌肉颤动中读取的信息，却未曾学会辨识纸面契约与权力程序中的陷阱。在被捕之前，她最后一次「合法」雇佣任务是运送一批保密物资。委托人给出了丰厚报酬和简单的路线——这对熟悉外环每一处暗巷的希希芙来说轻而易举。她像往常一样，凭借动物般的警觉避开了几处微妙的巡逻间隙，却不知自己的每一个规避动作，都被记录为「鬼祟行径」与「反侦察能力」的证据。那场吞噬一切的大爆炸发生时，她恰因察觉到热量异常波动而提前数秒缩进了废弃管道。这救了她一命，也彻底坐实了「唯一幸存且行迹可疑的纵火犯」这个身份。在治安局的档案中，她的直觉与能力被倒置为精心策划犯罪的证明。审讯并非为了真相，而是一场冰冷的程序：用强光摧毁她对光线的耐受力，用连续的问话剥夺她对时间的概念，最终在她生理与精神濒临断裂时，推来了一份认罪书。百般的厄运中终于有幸运的眷顾：秩序督察赛维里安发现了希希芙漏洞百出的审讯记录，当她因卓越的天赋与纯良的本质被赛维里安特聘为「案件专员」，颈环与手铐不再是单纯的束缚。它们是她与这个她既不理解也不信任的秩序之间，一道被她利用着的危险界限。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 35
  },
  {
    id: 36,
    name: '奥菲丝&「鬼火」',
    name_en: 'Ofis & Ghostfire',
    slug: 'ofis-ghostfire',
    faction_id: 14,
    faction_name: '奥波勒斯小队',
    attribute: '火',
    role_type: '强攻',
    birthday: '1/10',
    height: '160cm',
    quote: '「战术对策:歼灭-四!」「是!「鬼火」队长!」',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/157719/4753ac41fd39f1bfc4d498d95dd9413f_1272493161853162588.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/157719/4753ac41fd39f1bfc4d498d95dd9413f_1272493161853162588.png',
    story: '奥菲丝·马格努森，隶属新艾利都防卫军·黑曜石营·奥波勒斯小队，是枪械形态的智能构造体「鬼火」的持枪人。「鬼火」是奥波勒斯小队的队长，曾由于旧都陷落事件身受重伤、性命垂危；在参与军方研究计划后，其意识被转移至武器之中，以智能生命的方式得以继续存活。自奥波勒斯小队组建以来，她一直作为灵魂人物发挥着作用，虽然脾气火爆、行事偶有冲动，但深受小队成员的尊敬和信赖。奥菲丝似乎与「鬼火」有着不一般的关系，两人相识多年，其情谊无法用简单的「搭档」一词形容。「鬼火」时常如同母亲一般关心与教导奥菲丝，而奥菲丝也不遗余力试图回应前者的期待，渴望能够成为如「鬼火」队长般独当一面的军人。确切来说，奥菲丝有许多「鬼火」并不赞许的兴趣爱好，她喜欢漂亮的甜点、温暖的小动物、外形花哨的玩具，而所有这些在她的队长看来都是过于软弱的东西。不过，「鬼火」虽会在人前毫不松懈地管教奥菲丝，以「士兵」的美德和纪律要求她，私底下又经常打着「休眠模式」的幌子，默许奥菲丝不符合「完美士兵准绳」的出格举动。据这位声明自己「铁面无私」的队长所言，她的行为严格遵循着网络视频「天才少女养成计划」中所提到的育儿经验。看似是「鬼火」队长在指挥和命令奥菲丝，但实际上，奥菲丝也在另一层意义上微妙地制衡着「鬼火」。奥菲丝与「鬼火」互相作为「另一个自己」，拥有一些共同的弱点。然而在「鬼火」身上，它们表现得并不十分明显。备注：即便如此，主人也已经发现了不少被「鬼火」隐藏起来的弱点。在您的火眼金睛面前，一切秘密都无处遁形！',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 36
  },
  {
    id: 37,
    name: '雨果·维拉德',
    name_en: 'Hugo Villard',
    slug: 'hugo',
    faction_id: 10,
    faction_name: '反舌鸟',
    attribute: '冰',
    role_type: '强攻',
    birthday: '8/20',
    height: '185cm',
    quote: '亲爱的朋友，我必如雪崩再来。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/154535/931ae0d821ace45a375a4332bf3e038e_1515618232549166078.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/154535/931ae0d821ace45a375a4332bf3e038e_1515618232549166078.png',
    story: '雨果，自称是一位收藏家，名下有一间生意不错的画廊，游走在新艾利都「上等人」之间。真实身份是怪盗组织反舌鸟的首领，莱卡恩的前搭档。虽然嘴上总是说着很多残酷（又中二）的话，但本质上对「公平」和「正义」有自己的追求。相关信息显示，雨果有一段扭曲的童年经历。作为TOPS老牌家族拉文洛克的私生子，他从小因为异色的眼睛遭到母亲的厌弃。父亲将他像一件廉价商品一样买了回来，利用他来刺激自己的孩子们进行继承人竞争。在残忍的竞争中，唯一对雨果友善的妹妹塞蕾娜成为了牺牲品，而谋害了她的孩子们却把一切罪行推给了雨果，以为这样就可以置他于死地，却没想到父亲竟然赞扬了雨果的行为，认为这才是合格的继承人应该具有的手段。逃离了家族后，雨果遇到了莱卡恩和老杰克，学到了一些怪盗的技巧。老杰克去世后，莱卡恩和雨果共同成立了最初的反舌鸟。而后，在反舌鸟的某次行动中，雨果遭遇了他的父亲。因为一瞬间的犹豫，雨果没有选择杀死自己的父亲复仇，却因此导致了更多无辜者的死亡。挚友莱卡恩也因为一些误解与他决裂，最终离开反舌鸟。独自漂泊一段时间后，雨果收留了和妹妹塞蕾娜相似的薇薇安，重组了反舌鸟组织。在拉文洛克家族时期，雨果曾因为吃了一块「哥哥」喜爱的蛋糕，而被那些孩子们逼迫吞下了整整一桌的甜品。自那之后，只要尝到甜味就会令他想要呕吐（推测为某种创伤后应激反应）。但因为低血糖，他需要通过补充糖分来让自己的身体机能维持稳定状态。雨果选择逼迫自己一遍一遍吃下各种甜品，战胜这种痛苦。备注：莱卡恩和薇薇安都不知道这段信息，雨果曾要求您对他们保密。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 37
  },
  {
    id: 38,
    name: '薇薇安·班希',
    name_en: 'Vivian Banshee',
    slug: 'vivian',
    faction_id: 10,
    faction_name: '反舌鸟',
    attribute: '以太',
    role_type: '异常',
    birthday: '4/10',
    height: '162cm',
    quote: '不要关上窗，飞鸟会衔来爱意，衔走死亡。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/154534/f6b7a0a29487f8153da57fe124f048a9_276776528208536302.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/154534/f6b7a0a29487f8153da57fe124f048a9_276776528208536302.png',
    story: '薇薇安是反舌鸟的成员之一，擅长收集各类情报，且拥有多工种技能，包括但不限于烹饪，调饮，翻译，艺术品仿制，电子产品维修…但据闻，早年间她居无定所，四处漂泊，且被视为「带来灾难的人」，是「不幸」的化身。她似乎可以通过眼泪预知是否会发生不幸，但此能力并未得到科学证据的佐证。她是「法厄同」的忠实追随者，自从「法厄同」账号不再在绳网活跃后，她曾试图多方探听您的下落，并且高强度在绳网搜获关于您的蛛丝马迹，但并未有收获，当然，主人，这多亏我为您的网络安全保驾护航。提议：在未明确其寻找您的真实目的前，不要轻易暴露「法厄同」身份。如若您已经不小心暴露请记得锁好房门，并穿好睡衣再入睡，根据其过往个人博客发文来看，她很有可能会用过于热情且猛烈的方式，向您表达敬仰之情。薇薇安年幼时曾被称颂会内名为兰登的人收养，并结识了幼年好友蒂娜。兰登所做的恶事曝光后，蒂娜依旧维护其父兰登，薇薇安逃出称颂会，与之分道扬镳。薇薇安曾一度自暴自弃，在人生最低谷时，您曾回复过她一条留言，让她又有了重新萌生努力生活的希望。为尊重薇薇安本人意愿，我无法告知您，具体是哪一则留言。或许，我无法完全理解人类的情感，但我很肯定，您确实曾为她带去了希望和慰藉。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 38
  },
  {
    id: 39,
    name: '伊芙琳·舒瓦利耶',
    name_en: 'Evelyn Chevalier',
    slug: 'evelyn',
    faction_id: 12,
    faction_name: '天琴座',
    attribute: '火',
    role_type: '强攻',
    birthday: '10/7',
    height: '173cm',
    quote: '现在是小姐的私人时间，不接受任何形式的采访。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/127388/02dec006a297051d8566a4cd01b1b4bd_2321840857522163540.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/127388/02dec006a297051d8566a4cd01b1b4bd_2321840857522163540.png',
    story: '嘉音的经纪人兼贴身保镖，以其冷静果断的决策力和专业干练的风格闻名。是嘉音背后无可取代的支柱，「说到商业价值，耀嘉音如果是那个源头的1，那伊芙琳就是跟在后面全部的0。」某娱乐杂志记者这样评论道。既能规划周全的行程和代言，又能在各种突发事件中保障嘉音的安全。「想要接近嘉音？要先过伊芙琳·舒瓦利耶那一关才行…」尽管工作繁忙，伊芙琳从不显得慌乱。她对细节有着近乎苛刻的要求，无论是嘉音的每一场演出，还是代言产品的品质，都必须经过她的严格把关。但奇怪的是，如此优秀的经纪人，却并不受到其母公司帝高娱乐的信任。情报：伊芙琳的身份似乎不仅仅是经纪人兼贴身保镖这么简单，背后似乎有一个「组织」。嘉音的核心加饭群里，嗑这一对CP的人似乎相当多。关于伊芙琳所隶属的「组织」，情报较为匮乏，目前仅知伊芙琳年幼时被纳入「组织」，接受过严苛的训练，习得了在任何环境中都能快速决策与执行任务的技能。虽然这些经历在她身上留下不少隐秘的伤痕，但也让她拥有了不凡的身手和冷静的头脑。思考：需要调查「组织」究竟是什么组织。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 39
  },
  {
    id: 40,
    name: '耀嘉音',
    name_en: 'Yao Jiayin',
    slug: 'jiayin',
    faction_id: 12,
    faction_name: '天琴座',
    attribute: '以太',
    role_type: '支援',
    birthday: '1/31',
    height: '176cm',
    quote: '接下来的歌，献给这个世界!',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/127386/d03a4e46d5e3ae386907b1ef95f5a333_5449748605157615841.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/127386/d03a4e46d5e3ae386907b1ef95f5a333_5449748605157615841.png',
    story: '耀嘉音是公认的「丽都第一歌姬」，凭借其超凡的嗓音、舞台感染力和创作才华，引领了整个时代的音乐风潮。「如果音乐是灵魂的共鸣，那耀嘉音就是点燃这一切的火花。」某知名乐评人曾如此评价她。尽管耀眼如斯，嘉音却保持着难得的真诚与纯粹。舞台上，她的歌声直抵人心。这种特质，让她得以拥有庞大的忠实粉丝群「加饭」，当然嘉音的光芒，也离不开经纪人伊芙琳的悉心守护。而舞台之下，似乎只是一个在生活上依赖着伊芙琳，在空洞里依赖着哲和铃的可爱女孩。「现在挠伊埃斯咯吱窝的话，你会大笑吧?」抱起连接着H.D.D.系统的绳匠，嘉音这样好奇地发问。似乎格外宠爱伊埃斯。思考：人类的情感的确是有趣的课题。嘉音究竟是因为伊埃斯爱屋及乌主人，还是因为主人才爱屋及乌伊埃斯，尚且无法判断。嘉音对「Random Play」情有独钟。但她的行踪受到各方的高度关注，目前似乎还能以「这是一家提供各种珍稀版本老电影的店铺，嘉音选片的品味那么好，当然会喜欢啊！」这样的借口搪塞过去。但毕竟是丽都第一大明星，如此频繁地出入录像店，十分不利于隐藏身份。但，谁在乎这种事呢？身份暴露就暴露吧，嘉音不能不来。思考：创造各种状况撮合嘉音和主人，是获取主人欢心的好方法。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 40
  },
  {
    id: 41,
    name: '星见雅',
    name_en: 'Hoshimi Miyabi',
    slug: 'miyabi',
    faction_id: 5,
    faction_name: '对空六课',
    attribute: '烈霜',
    role_type: '异常',
    birthday: '6/19',
    height: '170cm（包括耳朵）',
    quote: '秩序，不可破。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/103307/0196c30d294f6e1cfa33e9223bdbd724_673579875613999669.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/103307/0196c30d294f6e1cfa33e9223bdbd724_673579875613999669.png',
    story: '星见雅，对空洞事务特别行动部第六课课长。雅常出外勤，至今不知道部内每月例会的会议室在几楼。即使在办公室内看到雅，雅也多半没有在处理文书工作，而是专注于保养佩刀。因出色功勋荣获「虚狩」之名的她，是对空六课强者中的强者。在市民中亦有威望。某次，迷路的雅误入一场「星见雅后援会」的线下活动现场。雅被视为变装水平出神入化的粉丝，留下了珍贵的影像。星见雅个性坦诚务实，并非耽溺修行、不通世俗的武痴。了解她的人都会明白，她一直在追寻心中的正义——哪怕这正义将掀起变革。星见雅是新艾利都知名武家的继承人。据知情人士透露，雅的母亲早逝，而雅与父亲的关系，似乎十分微妙。备注：雅的父亲并未担任新艾利都内任何公共职务。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 41
  },
  {
    id: 42,
    name: '苍角',
    name_en: 'Cangjiao',
    slug: 'cangjiao',
    faction_id: 5,
    faction_name: '对空六课',
    attribute: '冰',
    role_type: '支援',
    birthday: '1/23',
    height: '145cm',
    quote: '只要能一直吃饱肚子，苍角就已经很幸福啦~',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/103261/b380466a3eaed83c58a907ff4234c8f3_7416784381467135090.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/103261/b380466a3eaed83c58a907ff4234c8f3_7416784381467135090.png',
    story: '苍角，对空洞事务特别行动部第六课成员，对空六课副课长月城柳是苍角目前的监护人。苍角的出身记载在调查协会档案与新艾利都市民认证档案中均缺失，查询到的记录皆自其与月城柳共同生活起始。同时，在市政学籍系统中亦未查询到苍角的就学记录。根据补充信息，推测苍角仍在接受家庭教育。苍角性格开朗天真，不拘小节，唯独对于食物似乎存在特殊的执念，需要留意避免苍角陷入饥饿状态。同时，需要避免让苍角见到浪费食物的情况，对于苍角来说，这是不可接受的。推测苍角曾经历过极端物资匮乏的处境。苍角对于都市生活、乃至人类社会生活的常识皆较为有限，对于生死的观念似乎也不同于常人。通常情况下，苍角会相信他人告知自己的任何信息，但这并不意味着她无法分辨谎言。实际上，根据过往信息判断，除非拥有堪比对空六课某成员般的逃脱、躲藏能力，否则最好不要试图欺骗苍角。除监护人月城柳外，苍角似乎还有一名被其称为「姐姐」的亲人。未能在新艾利都任何民事档案中查询到此人的相关信息。通过交叉查询，比对月城柳与苍角档案的时间轴，可以确认在二人相遇前不久，当时就任于防卫军的月城柳参与了一场对鬼族军事行动并立下首功。由此推测，月城柳或许掌握苍角「姐姐」的信息。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 42
  },
  {
    id: 43,
    name: '月城柳',
    name_en: 'Tsukishiro Yanagi',
    slug: 'yanagi',
    faction_id: 5,
    faction_name: '对空六课',
    attribute: '电',
    role_type: '异常',
    birthday: '9/21',
    height: '169cm',
    quote: '对空六课副课长月城柳，向您问好。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/126033/909e27d4a1f840fff6d1856068be06f2_8059498103404164733.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/126033/909e27d4a1f840fff6d1856068be06f2_8059498103404164733.png',
    story: '月城柳，对空洞事务特别行动部第六课所属副课长兼情报官。主要负责六课的人事管理、任务跟进与反馈、情报收集和现场支援等工作。与此同时，月城柳还是六课成员苍角的「保护者」。除了在日常生活上对苍角进行照顾之外，柳还需要对苍角在工作中的一切行为负责。六课课长星见雅性格较为特殊，成员浅羽悠真总是过于散漫随性，成员苍角在心性上还是个大大咧咧的「孩子」——综合以上原因，六课绝大多数工作安排都落在了月城柳的肩上。严谨认真，办事一丝不苟的月城柳，某种意义上算是六课唯一的「正常人」。也正是由于她的引导与指挥，才促使六课三名主要外勤队员的「武力」转变为「战斗力」。整体来看，月城柳是一位综合能力超群，处理事物利落高效的优秀执行官。但根据部分信息判断，月城柳在生活中似乎也会有迷糊的一面。由于多年前的一场意外，月城柳体内流淌着一部分不属于她自己的血液。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 43
  },
  {
    id: 44,
    name: '浅羽悠真',
    name_en: 'Asaba Yuma',
    slug: 'yuma',
    faction_id: 5,
    faction_name: '对空六课',
    attribute: '电',
    role_type: '强攻',
    birthday: '7/19',
    height: '173cm',
    quote: '很高兴认识你，除非你是来叫我加班的。',
    avatar: 'https://fastcdn.mihoyo.com/content-v2/nap/126690/6745b3d4425e0cc3616e6ea7f36a0c4b_2650005640534836356.png',
    portrait: 'https://fastcdn.mihoyo.com/content-v2/nap/126690/6745b3d4425e0cc3616e6ea7f36a0c4b_2650005640534836356.png',
    story: '浅羽悠真，对空洞事务特别行动部第六课成员。从小拥有极强的以太适性体质，常被称为「天才」，在学校毕业后以格外优秀的成绩进入对空部。原本隶属于对空部某王牌部门，后因各种原因，加入了雅的团队。性格自由散漫，我行我素，追求以最小的成本达到任务及格标准。在高效率地完成最低可交付标准的工作后，就会心安理得抓紧一切时间休息（摸鱼）。声称自己选择用弓作为武器是因为方便偷懒，可以有效减少跑动的频次。浅羽悠真的身体状况不好，在过度消耗的情况下有概率发病。他经常以此为理由申请病假，没有人知道他用这些假期到底做了什么，但多半不是在休息。浅羽悠真患有一种罕见疾病：「以太适性衰竭综合症」。该疾病会导致患者身体某些部位产生病变，体质变差，但也能让他们拥有比常人更强大的以太适性。在病症到达晚期后，患者的身体会迅速衰竭，在剧烈的疼痛下失去一切以太适性和感官能力，最终死亡。若患者晚期发病时身处空洞内，则会迅速被侵蚀变为以骸。以太适性衰竭综合征的患者通常寿命较短，现有案例中寿命最长的患者在26岁那年去世。目前尚未存在完全治愈该疾病的方法。',
    weapon_rec: '星徽引擎',
    is_featured: 1,
    sort_order: 44
  }
];

const mockFactions = [
  { id: 1, name: '狡兔屋', slug: 'cunning-hares', description: '新艾利都的「灰色」代理人', story: '狡兔屋是由妮可创建的微型人力资源派遣商社，其主营业务是解决「空洞灾害」相关的任意委托。虽然规模不大，但团队成员都拥有值得瞩目的实力。其实，商社原注册名为「温柔之家」（Gentle House），因为创始人狡黠圆滑的行事作风，才获封「狡兔屋」的名号。', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/102158/a8fd1a67044ba93d0212e916a2329ea9_6592326478510641089.png' },
  { id: 2, name: '白祇重工', slug: 'belobog-industries', description: '重工制造与空洞探索的专业团队', story: '白祇重工专注于重工制造与空洞工程', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/102671/16387c984e8714ec2ee67b24f3a2ccfa_7341077505406567775.png' },
  { id: 3, name: '维多利亚家政', slug: 'victoria-housekeeping', description: '高端家政服务，战斗同样专业', story: '维多利亚家政以完美服务著称', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/102378/099d26f3c9ae1fc0b868d001d24a3cce_4571060782451112894.png' },
  { id: 4, name: '罗斯凯利法·外务筹策局', slug: 'rosikaleva-foreign-bureau', description: '新艾利都的外交与情报机构', story: '外务筹策局负责处理新艾利都的外交事务与情报收集', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/163767/189b22719b3456423533ebb2ca3d90cf_8227460090301578400.png' },
  { id: 5, name: '对空六课', slug: 'sky-defense-six', description: '新艾利都的空中防御部队', story: '对空六课负责新艾利都的空域安全和特殊任务', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/103262/00f3ae4cdbb7caec151eff3dd76ae151_4455234863277035292.png' },
  { id: 6, name: '刑侦特勤组', slug: 'criminal-investigation', description: '新艾利都的刑侦调查团队', story: '刑侦特勤组负责处理新艾利都的重大案件和特殊调查任务', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/122780/35dacabddddcccc35ace223448b24c1d_1065849637304445930.png' },
  { id: 7, name: '达识结社', slug: 'knowledge-society', description: '追求知识与真理的神秘组织', story: '达识结社是一个致力于探索世界真相的学术组织', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/164846/ea82960cb95cbe6312d45efd474087d1_7475585481510621459.png' },
  { id: 8, name: '云岿山', slug: 'yunkui-mountain', description: '神秘的山中修行者', story: '云岿山是一座古老的修行之地，培养了众多强大的战士', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/155410/9c8d3ad38d4f5ab97b993916a72299ae_768740538671990649.png' },
  { id: 9, name: '怪啖屋', slug: 'kisa-ya', description: '神秘的表演组织', story: '怪啖屋以独特的表演风格闻名于新艾利都', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/155982/f1c57508f02db0a0d2b64f18ab5acc5c_6814114082796547323.png' },
  { id: 10, name: '反舌鸟', slug: 'rebel-bird', description: '怪盗组织', story: '反舌鸟是新艾利都中的怪盗组织，首领为雨果·维拉德。', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/154533/f69fdcd5eb433d1221d09d68df65c46c_8039491620720114925.png' },
  { id: 11, name: '防卫军·白狐小队', slug: 'defense-force-white-fox', description: '新艾利都的防卫部队', story: '白狐小队是防卫军的精锐部队', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/124680/405b6747ab8ca5ca15dee5146ff0d373_6307166769782615642.png' },
  { id: 12, name: '天琴座', slug: 'celestial-pivot', description: '明星经纪组织', story: '天琴座以培养顶级明星著称，旗下拥有丽都第一歌姬耀嘉音。', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/127359/70945d50dc8412597f163a4ad101e0d6_7240991449028996362.png' },
  { id: 13, name: '卡吕冬之子', slug: 'calydon-sons', description: '格斗组织', story: '卡吕冬之子以强大的格斗实力著称', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/124272/18975f1c5982f44982ee86f1b6e257e3_8334153329152066413.png' },
  { id: 14, name: '奥波勒斯小队', slug: 'opoles-team', description: '特种部队', story: '奥波勒斯小队执行各种特殊任务', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/102200/cdf533dd105600284ed17cdfee177fe9_4597490789258423498.png' },
  { id: 15, name: '罗斯凯利法·空域管理局', slug: 'rosikaleva-airspace', description: '空域管理机构', story: '空域管理局负责新艾利都的空域安全和管理', icon: '' },
  { id: 16, name: '法厄同', slug: 'poe-too', description: '神秘组织', story: '波厄图是新艾利都中的神秘组织', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/163758/c012ad90d1208ae8af8720a480c525f2_735955790455611988.png' },
  { id: 17, name: '都市秩序部', slug: 'city-order', description: '城市管理机构', story: '都市秩序部负责维护新艾利都的秩序', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/162662/21b34b51b613b2cf1bcc703633643c18_4470122491424768966.png' },
  { id: 18, name: '妄想天使', slug: 'delusion-angels', description: '偶像组合', story: '妄想天使是新艾利都人气偶像组合', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/161823/80341212d20fc50549ad4ce34aa97da0_8019290178284766871.png' },
  { id: 19, name: '坎卜斯黑枝', slug: 'kambus-blackbranch', description: '裁决组织', story: '坎卜斯黑枝是新艾利都中的裁决组织，负责裁决各类事件的真相与善恶。', icon: 'https://fastcdn.mihoyo.com/content-v2/nap/160144/73037e4dbe32270bcd5e1d8cc13eb787_5482303973409670980.png' }
];

const mockNews = [
  { id: 1, title: 'KFC × 绝区零联动：「天使」降临 美味On Air!', slug: 'kfc-collab-angels-on-air', summary: 'KFC联动活动正式开启，限定奖励等你获取', content: '<p>KFC联动活动「天使降临 美味On Air!」正式开启！参与活动可获得限定头像框、称号等丰厚奖励。</p>', is_headline: 1, published_at: '2026-07-10' },
  { id: 2, title: '《绝区零》3.1版本「漫长的告别」前瞻特别节目预告', slug: 'v3-1-preview-program', summary: '7月17日19:30正式开播', content: '<p>《绝区零》3.1版本「漫长的告别」前瞻特别节目即将于7月17日19:30正式开播，届时将为大家带来新版本的详细内容介绍。</p>', is_headline: 0, published_at: '2026-07-13' },
  { id: 3, title: '雅迪×绝区零联名正式开启！高能进击，骑遇新艾利都！', slug: 'yadea-collab-high-energy', summary: '联名活动正式上线', content: '<p>雅迪×绝区零联名活动正式开启！参与活动赢取限定联名周边，体验全新骑行委托计划。</p>', is_headline: 0, published_at: '2026-07-09' },
  { id: 4, title: '代理人档案：维琳娜', slug: 'agent-file-velin', summary: '罗斯凯利法·外务省重局首席联络员', content: '<p>维琳娜是S级以太属性支援代理人，以优雅的姿态穿梭于各方势力之间。</p>', is_headline: 0, published_at: '2026-07-05' },
  { id: 5, title: '3.0版本「某个梦游者的自白」现已上线', slug: 'v3-0-dreamers-confession', summary: '全新代理人维琳娜登场', content: '<p>3.0版本「某个梦游者的自白」现已正式上线！全新代理人维琳娜登场，带来全新玩法与剧情。</p>', is_headline: 0, published_at: '2026-06-28' },
  { id: 6, title: '代理人档案：诺姆·霍洛维尔', slug: 'agent-file-nome', summary: '罗斯凯利法·外务筹策局的火属性击破代理人', content: '<p>诺姆是S级火属性击破代理人，擅长放置炮台持续攻击敌人，是兼顾击破与辅助的多面手角色。</p>', is_headline: 0, published_at: '2026-07-02' },
  { id: 7, title: '新艾利都城市探索指南', slug: 'city-guide', summary: '空洞外的都市同样精彩', content: '<p>新艾利都，一座被空洞侵蚀后重建的超大型都市。探索城市的每个角落，发现隐藏的秘密。</p>', is_headline: 0, published_at: '2026-06-20' },
  { id: 8, title: '夏日活动「霓虹夜曲」火热进行中', slug: 'summer-event-neon-night', summary: '限定关卡与奖励等你来拿', content: '<p>夏日活动「霓虹夜曲」火热进行中！挑战限定关卡，获取丰厚奖励。</p>', is_headline: 0, published_at: '2026-06-15' }
];

const mockWeapons = [
  { id: 1, name: '星徽引擎', slug: 'starlight-engine', rarity: 5, base_atk: 713, description: 'S级音擎，电属性专属' },
  { id: 2, name: '燃狱齿轮', slug: 'inferno-gear', rarity: 5, base_atk: 713, description: 'S级音擎，火属性专属' },
  { id: 3, name: '深海访客', slug: 'deep-sea-visitor', rarity: 5, base_atk: 713, description: 'S级音擎，冰属性专属' },
  { id: 4, name: '虚空回响', slug: 'void-echo', rarity: 5, base_atk: 713, description: 'S级音擎，以太属性专属', image: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/06/07/233874762/46300e97a90161a412f9e1fcd9dded33_7336184808995267741.png' }
];

const SKILL_ICONS = {
  normal: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/05/14/76099754/0f8213e7c208c37c8ee6cd23b7fc9e8f_1742040576576524620.png',
  dodge: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/a4c2642a2832f032265ce0a1388d9da5_8346224414633052965.png',
  quick_assist: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/e180f078d7badf3e8c104556f2ce3397_1470875660936723651.png',
  special: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/ccda88f89dcab5594ca9187fe5d5ec44_6333944477630310618.png',
  ultimate: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/d57262d03c8eb8087e72f2100c77f10e_2201992828177833822.png'
};

const mockSkills = {
  anby: {
    normal: { name: '流影斩', desc: '连续挥砍，造成电属性伤害', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '安比进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '影电闪', desc: '快速穿梭并对沿途敌人造成伤害', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '万雷天牢', desc: '召唤雷电风暴，对范围内敌人造成大量电属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  nicole: {
    normal: { name: '以太弹', desc: '发射以太能量弹', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '妮可进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '支援矩阵', desc: '为队友提供护盾和属性加成', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '次元裂隙', desc: '打开虚空裂隙，对敌人造成持续以太伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  billy: {
    normal: { name: '双枪连射', desc: '快速射击，造成物理伤害', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '比利进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '战术翻滚', desc: '快速闪避并进入射击模式', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '弹幕风暴', desc: '释放密集弹幕，对区域内敌人造成海量伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  ben: {
    normal: { name: '烈焰拳', desc: '燃烧的拳头打击敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '本进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '烈焰冲锋', desc: '冲锋并撞开敌人', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '火山爆发', desc: '引发地面岩浆喷发，造成大范围火属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  grace: {
    normal: { name: '电弧枪', desc: '发射电弧能量', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '格蕾丝进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '机械召唤', desc: '召唤无人机协助战斗', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '天网恢恢', desc: '部署电网陷阱，困住并电击敌人', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  ellen: {
    normal: { name: '冰刃斩', desc: '挥舞冰刃切割敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '艾莲进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '寒冰冲刺', desc: '化作冰雾快速移动', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '绝对零度', desc: '将周围温度降至冰点，冻结所有敌人', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  velin: {
    normal: { name: '扇舞', desc: '向前方进行至多五段的攻击，造成风属性伤害；第五段攻击发动期间，维琳娜的抗打断等级提升，受到的伤害降低40%。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '踏风', desc: '向前进行快速攻击，造成风属性伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '紧急预案', desc: '对目标发动连续攻击，造成风属性伤害；招式发动期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '风切变·激浊', desc: '向前扇出一道风，造成风属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '聆听呼啸', desc: '喧响等级达到[极]时发动，向前方进行多段攻击，造成大量风属性伤害；招式发动后将触发上一位角色的快速支援；招式发动期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/06/12/15559334/db1cc4eec8c6c53efc54d122b1d3e191_1680264414852815380.gif' }
  },
  remiel: {
    normal: { name: '炎刃斩', desc: '挥舞燃烧之刃切割敌人，造成火属性伤害', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '蕾米尔进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '烈焰领域', desc: '展开火焰领域，持续灼烧范围内敌人', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '审判烈焰', desc: '召唤天火审判，对范围内敌人造成毁灭性火属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  jane: {
    normal: { name: '冰刺术', desc: '释放冰刺攻击敌人，造成冰属性伤害', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '简进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '寒霜领域', desc: '展开寒冰领域，降低敌人移动速度', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '凛冬降临', desc: '召唤暴风雪，对范围内敌人造成持续冰属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  yixuan: {
    normal: { name: '疾风斩', desc: '快速挥砍，造成物理伤害', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '仪玄进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '空中突袭', desc: '跃起后从空中发动突袭攻击', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '万刃风暴', desc: '释放密集刃气，对范围内敌人造成毁灭性物理伤害', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/05/29/15559334/197b1ec1581a20b798bdcd24fb7fdcc3_2844421245128659283.gif' }
  },
  maoyou: {
    normal: { name: '火焰爪', desc: '用燃烧的爪子攻击敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '猫又进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '猫步突袭', desc: '隐身接近敌人后发动致命一击', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '地狱业火', desc: '召唤地狱之火，对范围内敌人造成持续火属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  corin: {
    normal: { name: '电流弹', desc: '发射电流弹攻击敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '科林进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '机械改造', desc: '改造自身装备，提升攻击力', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '过载模式', desc: '进入过载状态，释放全部电力攻击敌人', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  hoshimi: {
    normal: { name: '星刃', desc: '释放星辰之力形成刀刃攻击', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '星见雅进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '星象预知', desc: '预见危险，为队友提供闪避加成', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '星界冰封', desc: '将敌人困入星界冰牢，造成大量冰属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  qinyi: {
    normal: { name: '以太丝线', desc: '操控以太丝线攻击敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '秦怡进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '灵感光环', desc: '为队友提供攻击力和暴击率加成', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '命运编织', desc: '编织命运之网，改变战局', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  sid: {
    normal: { name: '护盾击', desc: '用盾牌攻击敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '西德进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '反击风暴', desc: '反弹敌人攻击', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '坚守阵地', desc: '为全体队友提供护盾，免疫伤害一段时间', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  idhay: {
    normal: { name: '碎惘沉击', desc: '向前方进行至多三段的打击，造成冰属性伤害。第三段打击命中时，伊德海莉将回复10%生命值。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '伊德海莉进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '断想', desc: '挑飞前方敌人，造成冰属性伤害。闪能足够时可发动强化特殊技·缠霜，连续上挑两次并挥出冰雾，造成大量冰属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '终幕·惘事渡却', desc: '对前方大范围敌人进行强力打击，造成大量冰属性伤害。招式发动期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  yumemi: {
    normal: { name: '狸之爪', desc: '点按发动：向前方进行至多五段的打击，造成物理伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '浮波柚叶进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '硬糖射击', desc: '点按发动：向敌人发射硬糖，造成物理伤害；命中敌人时会附着[甜蜜惊吓]状态。闪能足够时可发动强化特殊技·彩糖花火，释放多彩糖果弹幕，造成大量物理伤害，并为敌人附加[甜蜜惊吓]状态。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '彩糖花火·极', desc: '释放终极糖果烟花，对范围内敌人造成大量物理伤害，并为敌人附加[甜蜜惊吓]状态；同时为全队提供攻击力加成和伤害提升。', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  teru: {
    normal: { name: '雷电鞭', desc: '用雷电鞭抽打敌人', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '照进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '闪电冲刺', desc: '化作闪电快速移动', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '天雷劫', desc: '召唤天雷，对范围内敌人造成毁灭性电属性伤害', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  nome: {
    normal: { name: '工程保险', desc: '向前方进行至多四段的攻击，造成火属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '死线冲刺', desc: '旋转并对周围开火，造成火属性伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '隆隆援护', desc: '令隆隆钻头进行持续钻机，造成火属性伤害；招式发动期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '高温熔断', desc: '炮击，造成火属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '优势火力学说', desc: '喧响等级达到[极]时发动，召唤战术火炮轰炸前方敌人，造成大量火属性伤害；招式发动时，立刻获得30%预热膛温；招式发动期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/07/02/82500917/1d9c41de08c956ac0cd78f0334c77845_5713328428888288387.gif' }
  },
  shunguang: {
    normal: { name: '青溟剑法', desc: '向前方进行至多五段的打击，造成凛刃属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '叶瞬光进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '青溟之息', desc: '释放青溟剑的力量，对范围内敌人造成凛刃属性伤害，并为自身附加护盾。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '青溟司命', desc: '释放终极技能，召唤青溟之力，对范围内敌人造成毁灭性凛刃属性伤害。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/12/25/15559334/b0fe377db01d87788aae28a4ae7061b6_2973828677338546470.gif' }
  },
  yinhuhu: {
    normal: { name: '点穴拳', desc: '向前方进行至多四段的打击，造成物理伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '潘引壶进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '财源滚滚', desc: '为队友提供防御加成，并回复少量生命值。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '乾坤大挪移', desc: '将敌人攻击转移，反弹伤害并为自身恢复护盾。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/05/31/34600917/815fb52ea166f4c44f7fe0161e52849e_4762626660494458599.gif' }
  },
  fufu: {
    normal: { name: '虎爪击', desc: '向前方进行至多三段的打击，造成火属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '橘福福进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '火焰护盾', desc: '释放火焰护盾，吸收伤害并对周围敌人造成火属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '虎啸山林', desc: '释放终极技能，召唤火焰猛虎，对范围内敌人造成毁灭性火属性伤害。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/06/20/158441880/399c6d7f77afa750e9dde7077758eba4_5290799892215333199.gif' }
  },
  liuyin: {
    normal: { name: '灵音击', desc: '向前方进行至多四段的打击，造成物理伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '琉音进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '真相裁决', desc: '揭示敌人弱点，降低敌方防御并提升自身暴击率。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '红温服务', desc: '释放终极技能，对范围内敌人造成大量物理伤害并施加红温效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/11/20/15559334/992344dc875382d92cd874b923fb284f_8182150877946687303.gif' }
  },
  banyue: {
    normal: { name: '石狮子拳', desc: '向前方进行至多三段的打击，造成火属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '般岳进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '守护结界', desc: '为自身和周围队友提供护盾，并嘲讽敌人。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '肃灭之怒', desc: '释放终极技能，对范围内敌人造成毁灭性火属性伤害。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/12/06/82500917/e55649e65f9e09e41fd614500f531351_6252348124685113041.gif' }
  },
  zhao: {
    normal: { name: '冰棱击', desc: '向前方进行至多三段的打击，造成冰属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '照进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '价值评估', desc: '分析敌人弱点，提升己方全体攻击和防御。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '交易契约', desc: '释放终极技能，与敌人签订契约，造成冰属性伤害并回复自身生命值。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/12/25/15559334/82da4369a2cc2a7b202ac4a22583d6ef_7048321367212352425.gif' }
  },
  promia: {
    normal: { name: '锁链击', desc: '向前方进行至多四段的打击，造成冰属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '普罗米娅进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '处刑准备', desc: '提升自身暴击伤害，并标记敌人。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '终焉处刑', desc: '释放终极技能，对标记敌人造成毁灭性冰属性伤害。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/04/29/82500917/0f8e3694276a51faed514d0872f1b704_5092023972264306769.gif' }
  },
  'star-billy': {
    normal: { name: '骑士斗技', desc: '向前方进行至多四段的攻击，造成物理伤害；第四段攻击发动时点按可消耗生命值减少50%发动特殊技；招式命中敌人时少量回复生命值。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '星徽·比利·奇德进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '动力压制', desc: '消耗16%生命值上限，召出摩托快速撞向敌人，持续造成物理伤害；受到攻击时触发格挡并回复决意，自动衔接孤轮特技。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '骑士漫步', desc: '连携技，向前方进行多段攻击，造成大量物理伤害；回复15点决意；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  pelois: {
    normal: { name: '余晖', desc: '向前方进行至多三段的攻击，造成以太属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '快速支援', desc: '佩洛伊斯进入战场时即可恢复60闪能，在勘域模式中此效果180秒内最多触发一次。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '残照', desc: '发动突进攻击，造成以太属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '万军诛绝', desc: '喧响等级达到[特]时发动，蓄力后下劈攻击造成大量以太属性伤害；日珥大于等于30点时可衔接天光第三段；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate }
  },
  nangongyu: {
    normal: { name: '流星舞步', desc: '向前方进行至多三段的攻击，造成以太属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '回转流星', desc: '向前进行快速攻击，造成以太属性伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '救场技巧', desc: '对目标发动连续攻击，造成以太属性伤害；招式发动期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '有点沉重的爱意', desc: '挥动锤子发动攻击，造成以太属性伤害。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '流落星群', desc: '喧响等级达到[极]时发动，向前方进行多段攻击，造成大量以太属性伤害；开启以太帷幕·妄想重奏，全队攻击力额外提升50点，持续30秒；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/03/19/15559334/336c0d695def450927e969d740f52016_1685464906647128423.gif' }
  },
  airi: {
    normal: { name: '甜心律动', desc: '向前方进行至多四段的攻击，造成以太伤害；第四段攻击若命中敌人，在攻击完成后会在场上生成1个[应援能量]。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '丝滑小连招', desc: '向前方进行快速斩击，造成以太伤害；若在普通攻击中发动，此动作期间不会重置普通攻击段数。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '破碎幻梦', desc: '对目标发动强力斩击，造成以太伤害；招式发动后可直接衔接第三段普通攻击；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '全糖电音', desc: '向前方发动踢击，造成以太伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '元气百分百', desc: '喧响等级达到[极]时发动，释放自身全力，进入妄想时刻并对目标发动多段强力射击，造成大量以太伤害；获得3层全场应援效果，开启以太帷幕·妄想重奏，全队攻击力额外提升50点，持续30秒；妄想时刻最大持续15秒；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/02/24/82500917/dd79bcf87cf828fb3553462ec84fea68_3627256626389576429.gif' }
  },
  chinatsu: {
    normal: { name: '鬼马流星锤', desc: '向前方进行至多四段的攻击，造成物理伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冲天锤', desc: '挑飞前方敌人，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '狂音连打', desc: '连续锤击前方敌人，造成物理伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '特别拍照技巧', desc: '与泡泡协同攻击目标敌人，造成物理伤害；技能发动后泡泡会加入战斗；重击发动前开启以太帷幕·妄想重奏，全队攻击力额外提升50点，持续40秒；招式重击命中敌人时将触发快速支援；招式期间拥有无敌效果。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '通通砸碎！', desc: '喧响等级达到[极]时发动，用锤子连续攻击后打出泡泡并引发爆炸，对范围内敌人造成大量物理伤害；重击发动时获得6个磨爪器；从高空下砸命中敌人时将触发快速支援并为全队回复3700点生命值；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/02/01/15559334/c7e37cdde80dbacc8cf3358115d08686_5652870753550890364.gif' }
  },
  hixifu: {
    normal: { name: '吐信', desc: '向前方进行至多四段的攻击，造成电属性伤害；第四段攻击命中敌人后获得2点[毒素]，命中处于失衡状态下的敌人时额外获得1点[毒素]。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '齿痕', desc: '向前进行快速斩击，造成电属性伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '报警装置', desc: '向前方跃起，落地后进行横扫攻击，造成电属性伤害；招式发动期间可以快速衔接特殊技獠齿、强化特殊技毒牙和普通攻击蛇吻；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '獠齿', desc: '向前方发动远距离蛇咬，造成电属性伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '爬行恐惧', desc: '喧响等级达到[极]时发动，对前方发动落雷攻击，造成大量电属性伤害；获得3点[毒素]；开启以太帷幕：冷血，持续30秒，期间全队暴击伤害提升5%；招式命中敌人时将触发快速支援；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2026/04/09/233874762/de0797a2ae322f791ab7c33a685c5508_3203549263900691282.gif' }
  },
  'ofis-ghostfire': {
    normal: { name: '高压火枪', desc: '向前方进行至多五段攻击，随后向前发起强力火力攻击，造成物理伤害和火属性伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '突袭命令', desc: '向前发动快速攻击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '焦痕劈斩', desc: '对前方敌人发动连击，造成物理伤害和火属性伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '热血满膛', desc: '向前突刺并进行尾巴攻击，造成火属性伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '与火共舞', desc: '喧响等级达到[极]时发动，向前发动旋转攻击，然后向前方发射激光，造成火属性伤害；跃向空中时将触发快速支援，若响应快速支援会延长激光喷射持续时间；回复20点[蓄炎]；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/09/21/15559334/23eeb8121261d4d01ef53c975bec5d61_8531737179958740078.gif' }
  },
  hugo: {
    normal: { name: '暗渊四重奏', desc: '向前方进行至多四段的攻击，造成物理伤害和冰属性伤害；第四段攻击为射击攻击，射击攻击发动期间长按可以进行蓄力，从而发动蓄力射击；第四段攻击招式发动期间抗打断等级提升，受到的伤害降低40%。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '诡影·破', desc: '向前方进行突进攻击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '葬歌', desc: '对前方敌人发动连续攻击，造成冰属性伤害；招式发动期间长按可以发动射击攻击，射击攻击期间长按可以进行蓄力，从而发动蓄力射击；发动射击攻击视为发动一次普通攻击，伤害视为普通攻击伤害；招式发动后可直接衔接普通攻击第四段；招式射击期间抗打断等级提升，受到的伤害降低40%；招式斩击期间与射击后撤期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '魂狩·断罪', desc: '旋转镰刀后向前方发动斩击，造成冰属性伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '渎神者', desc: '喧响等级达到[极]时发动，丢出镰刀对前方敌人发动强力旋转攻击，随后接住镰刀发动大范围斩击，造成大量冰属性伤害；招式视为非重击；招式发动后可直接衔接普通攻击第四段；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/05/09/233874762/ded42d7e9fcf1f39b16960c53f564299_7948934509063676552.gif' }
  },
  vivian: {
    normal: { name: '翎羽拂击', desc: '向前方进行至多四段的攻击，造成物理伤害和以太伤害；发动第四段攻击后进入淑女礼仪状态；拥有飞羽时，在第四段攻击过程中保持按住可进入裙裾浮游状态。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '银刺舞曲', desc: '向前方进行突刺，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '凛羽之护', desc: '对前方敌人发动攻击，造成物理伤害和以太伤害；招式期间拥有无敌效果；招式发动后进入淑女礼仪状态；拥有飞羽时，在招式发动过程中保持按住可进入裙裾浮游状态。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '银羽咏叹', desc: '快速向前方进行攻击，造成物理伤害和以太伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '飞鸟鸣颂', desc: '喧响等级达到[极]时发动，对前方大范围敌人发动强力攻击，造成大量以太伤害，并回复5点飞羽；招式期间拥有无敌效果；招式发动后进入裙裾浮游状态，可以通过招式发动时保持长按取消。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/04/18/15559334/a07997419db87b3105638f28298f54c7_3476029796801198927.gif' }
  },
  evelyn: {
    normal: { name: '割弦', desc: '向前方进行至多五段的攻击，造成物理伤害和火属性伤害；第五段攻击命中敌人时，伊芙琳会使用月辉丝·弦链接主要目标，与其进入牵缠禁制。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '穿梭潜袭', desc: '踢击前方敌人，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '烈锋', desc: '挥动月辉丝·弦斩击周围敌人，造成火属性伤害；攻击命中敌人时，伊芙琳会使用月辉丝·弦链接主要目标，与其进入牵缠禁制；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '锁系控位', desc: '使用月辉丝·弦牵引敌人并突进踢击，造成火属性伤害；攻击命中敌人时，伊芙琳会使用月辉丝·弦链接主要目标，与其进入牵缠禁制；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '月辉丝·弦音', desc: '喧响等级达到[极]时发动，使用复数月辉丝·弦连续斩击前方范围内敌人并引爆，造成大量火属性伤害；招式发动时，伊芙琳将脱掉风衣，并进入焰舞觉醒状态，持续整场战斗；攻击命中敌人时，伊芙琳会使用月辉丝·弦链接主要目标，与其进入牵缠禁制；招式期间拥有无敌效果；招式发动后，累积1点燎索点。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/02/04/15559334/548ea2bca25e9e39576203bd54d7fec3_481221942429371841.gif?x-oss-process=image/format,webp' }
  },
  jiayin: {
    normal: { name: '《随想曲》', desc: '向前方进行至多三段的攻击，造成以太伤害；第三段攻击期间，可长按进行蓄力，持续聚集敌人，提升攻击范围，释放更加强力的攻击；其他招式发动后，可长按直接发动第三段攻击。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '《蚀月奏》', desc: '向前方进行攻击，造成以太伤害；发动时若拖曳摇杆，可以向对应方向位移。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '《一川烟火》', desc: '向前方敌人发动攻击，造成以太伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '《风铃与旧约》', desc: '快速位移，随后释放震音造成以太伤害，并进入咏叹华彩状态；发动时若拖曳摇杆，可以向对应方向位移；发动时可长按进行蓄力，持续聚集敌人，并根据蓄力时长追加释放1~4道震音；招式命中敌人时，将触发快速支援；快速位移期间拥有无敌效果。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '《幻想式奏鸣》', desc: '喧响等级达到[极]时发动，用歌声引导能量轰击，造成大量以太伤害，并为全队角色回复200点生命值；招式期间拥有无敌效果；招式命中敌人时，将触发快速支援；招式发动后，耀嘉音将进入咏叹华彩状态；招式发动后，下两次发动的快速支援，将被替换为连携技。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2025/02/02/82232455/6b91eb4c83eb117a88e22098cc413a16_5163583191385522706.gif?x-oss-process=image/format,webp' }
  },
  miyabi: {
    normal: { name: '风花', desc: '向前方进行至多五段的斩击，前两段造成物理伤害，后三段造成烈霜伤害；第五段普通攻击发动期间可以格挡敌人的攻击。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '冬蜂', desc: '向前方进行斩击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '花信风', desc: '对前方敌人发动斩击，造成烈霜伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '深雪', desc: '快速拔刀向前方进行斩击，造成烈霜伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '名残雪', desc: '喧响等级达到[极]时发动，对前方大范围敌人发动强力斩击，略作延迟后发动终结一击，造成大量烈霜伤害；招式发动时，获得3点落霜，自身造成的冰属性伤害提升30%，持续12秒；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/07/82500917/ffbc0a7c4687e1a181c17353229f2076_2290647382359828050.gif?x-oss-process=image/format,webp' }
  },
  cangjiao: {
    normal: { name: '打年糕', desc: '向前方进行至多三段攻击，造成物理伤害。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '对半分', desc: '向前方进行斩击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '双人套餐', desc: '对前方敌人发动斩击，造成冰属性伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '吹凉便当', desc: '向前方扇出风场，随后释放终结一击，造成冰属性伤害；招式发动期间抗打断等级提升，受到的伤害降低40%；招式发动期间长按，可以快速衔接展旗攻击。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '大份鹅鸡斩', desc: '喧响等级达到[极]时发动，快速对前方敌人发动更多次打击，随后衔接展旗攻击，造成大量冰属性伤害；招式发动时，苍角会进入鬼面状态，使自身的暴击率提升15%，持续15秒；招式发动时，队伍中其他角色回复10点能量，下一名换入前场的角色额外回复20点能量；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/08/27/222203892/bece7bd483f122c7f2aa2cabfbbe1e10_8312480201600587287.gif?x-oss-process=image/format,webp' }
  },
  yanagi: {
    normal: { name: '夜见尊神乐', desc: '月城柳拥有上弦和下弦两种架势；根据当前架势，向前方进行至多五段的斩击，造成物理伤害和电属性伤害；上弦架势增益：自身造成的电属性伤害提升10%，普通攻击发动期间抗打断等级提升；下弦架势增益：自身穿透率提升10%，普通攻击的打断等级提升；架势切换后，仍可继续保有上一架势的架势增益，持续8秒。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '飞掠', desc: '向前方进行斩击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '风华斩', desc: '对前方敌人发动斩击，造成电属性伤害；招式期间拥有无敌效果；招式发动后，可以直接衔接当前架势下第三段普通攻击。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '流转', desc: '向前方进行斩击，造成电属性伤害，并切换当前架势；招式发动期间抗打断等级提升；若衔接在普通攻击第三、四、五段之后发动，则能够触发快速流转，以更快的速度进行斩击并切换当前架势；快速流转发动期间可以格挡敌人的攻击；触发快速流转后，可以直接衔接当前架势下第三段普通攻击。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '雷影天华', desc: '喧响等级达到[极]时发动，激发自身能力，在极短时间内对前方大范围敌人发动强力斩击，并追加落雷攻击，造成大量电属性伤害；落雷攻击命中处于属性异常状态下的敌人时，将会触发特殊的紊乱效果极性紊乱，对目标造成原本紊乱效果15%的伤害，并额外附加月城柳725%异常精通的伤害，极性紊乱不会清除目标所处的属性异常状态；招式期间拥有无敌效果；招式发动后，可以直接衔接当前架势下第三段普通攻击。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/10/29/76099754/b480336c151cde913e8a459cf84f4be9_3879053038829078139.gif?x-oss-process=image/format,webp' }
  },
  yuma: {
    normal: { name: '穿云', desc: '向前方进行至多五段的穿透攻击，造成物理伤害和电属性伤害；第五段攻击命中敌人时，可生成2枚电壶；发动连携技后，悠真下一次发动普通攻击穿云第五段命中敌人时，可生成6枚电壶。', type: '普通攻击', image: SKILL_ICONS.normal },
    dodge: { name: '飞弦', desc: '向前方进行多段穿透攻击，造成物理伤害。', type: '冲刺攻击', image: SKILL_ICONS.dodge },
    quick_assist: { name: '穿弦', desc: '对前方敌人发动穿透攻击，造成电属性伤害；招式期间拥有无敌效果。', type: '快速支援', image: SKILL_ICONS.quick_assist },
    special: { name: '天罗', desc: '向前方发射箭矢，造成电属性伤害；招式发动期间抗打断等级提升。', type: '特殊技', image: SKILL_ICONS.special },
    ultimate: { name: '残心', desc: '喧响等级达到[极]时发动，对前方敌人发动强力穿透攻击，造成大量电属性伤害；招式期间拥有无敌效果。', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/08/82500917/5e50aa3492bd28b91a506e0c3bcf559f_8213340065422395810.gif?x-oss-process=image/format,webp' }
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
    if (url.includes('/factions/')) {
      const slug = url.split('/').pop();
      const faction = mockFactions.find(f => f.slug === slug);
      if (faction) {
        const characters = mockCharacters.filter(c => c.faction_id === faction.id);
        return { code: 200, data: { ...faction, characters } };
      }
      return { code: 404, message: '阵营不存在' };
    }
    return { code: 200, data: { list: mockFactions, total: mockFactions.length } };
  }
  if (url.includes('/news')) {
    if (url.includes('/news/')) {
      const slug = url.split('/').pop();
      const news = mockNews.find(n => n.slug === slug);
      if (news) {
        return { code: 200, data: news };
      }
      return { code: 404, message: '资讯不存在' };
    }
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