# Prompt 日志

本文件记录项目开发过程中使用AI工具的关键Prompt及对应的AI输出。

---

## 1. 角色数据结构设计

### Prompt
```
请设计一个绝区零角色展示网站的后端API数据结构，包含角色、阵营、武器等信息。
角色需要包含：ID、名称、英文名、阵营、属性、职业、生日、身高、台词、头像、故事、推荐武器等字段。
阵营需要包含：ID、名称、slug、描述、故事、图标等字段。
武器需要包含：ID、名称、图标、类型、稀有度等字段。
```

### AI输出
```javascript
// 角色数据结构
{
  id: 1,
  name: '安比·德玛拉',
  name_en: 'Anby Demara',
  slug: 'anby',
  faction_id: 1,
  faction_name: '狡兔屋',
  attribute: '风',
  role_type: '强攻',
  birthday: '9/29',
  height: '158cm',
  quote: '准备好了吗？',
  avatar: 'https://...',
  portrait: 'https://...',
  story: '...',
  weapon_rec: '星徽引擎',
  weapon_image: 'https://...',
  is_featured: 1
}

// 阵营数据结构
{
  id: 1,
  name: '狡兔屋',
  slug: 'cunning-hares',
  description: '新艾利都的「灰色」代理人',
  story: '...',
  icon: 'https://...'
}

// 武器数据结构
{
  id: 1,
  name: '星徽引擎',
  image: 'https://...',
  type: '引擎',
  rarity: '5'
}
```

### 对应文件
- `src/api/request.js` - 核心数据定义

---

## 2. 角色详情页技能展示组件

### Prompt
```
在角色详情页添加技能展示区域，需要展示普通攻击、重击、特殊技、终结技四种技能。
每个技能需要显示图标、名称和描述。使用SCSS样式，设计现代化的卡片布局。
```

### AI输出
```vue
<!-- CharacterDetailView.vue -->
<div class="character-skills">
  <h3 class="section-title">技能</h3>
  <div class="character-skills__list">
    <div v-for="(skill, index) in skillsList" :key="index" class="character-skill">
      <div class="character-skill__icon">
        <img :src="skill.image" :alt="skill.name" />
      </div>
      <div class="character-skill__content">
        <div class="character-skill__header">
          <span class="character-skill__type">{{ skill.type }}</span>
          <span class="character-skill__name">{{ skill.name }}</span>
        </div>
        <div class="character-skill__desc">{{ skill.desc }}</div>
      </div>
    </div>
  </div>
</div>
```

```scss
.character-skills {
  margin-top: 2rem;

  &__list {
    display: grid;
    gap: 1rem;
  }

  &__icon {
    width: 50px;
    height: 50px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.1);
  }

  &__content {
    flex: 1;
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.3rem;
  }

  &__type {
    font-size: 0.7rem;
    padding: 2px 8px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
  }

  &__name {
    font-weight: 600;
    color: #fff;
  }

  &__desc {
    font-size: 0.85rem;
    color: #999;
    line-height: 1.6;
  }
}
```

### 对应文件
- `src/views/CharacterDetailView.vue` - 技能展示组件

---

## 3. 终结技动画展示功能

### Prompt
```
在角色详情页的终结技中添加动画展示功能。
当技能类型为终结技且存在animation字段时，显示动画图片（GIF格式）。
添加对应的SCSS样式，限制最大高度为300px，添加圆角和边框。
```

### AI输出
```vue
<!-- 在技能展示中添加动画 -->
<div v-if="skill.key === 'ultimate' && skill.animation" class="character-skill__animation">
  <img :src="skill.animation" :alt="skill.name + '动画'" />
</div>
```

```scss
.character-skill {
  &__animation {
    margin-top: 0.5rem;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.2);

    img {
      width: 100%;
      max-height: 300px;
      object-fit: contain;
      display: block;
    }
  }
}
```

### 对应文件
- `src/views/CharacterDetailView.vue` - 终结技动画展示

---

## 4. 技能数据结构统一化

### Prompt
```
统一所有角色的技能数据结构，将技能类型改为：
- normal: 普通攻击
- dodge: 冲刺攻击
- quick_assist: 快速支援
- special: 特殊技
- ultimate: 终结技
为每个技能添加固定的图标URL。
```

### AI输出
```javascript
const SKILL_ICONS = {
  normal: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/05/14/76099754/0f8213e7c208c37c8ee6cd23b7fc9e8f_1742040576576524620.png',
  dodge: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/a4c2642a2832f032265ce0a1388d9da5_8346224414633052965.png',
  quick_assist: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/e180f078d7badf3e8c104556f2ce3397_1470875660936723651.png',
  special: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/ccda88f89dcab5594ca9187fe5d5ec44_6333944477630310618.png',
  ultimate: 'https://act-upload.mihoyo.com/nap-obc-indep/2024/12/03/34600917/d57262d03c8eb8087e72f2100c77f10e_2201992828177833822.png'
};

// 技能示例
'anby': {
  normal: { name: '街头格斗', desc: '...', type: '普通攻击', image: SKILL_ICONS.normal },
  dodge: { name: '闪避', desc: '...', type: '冲刺攻击', image: SKILL_ICONS.dodge },
  quick_assist: { name: '快速支援', desc: '...', type: '快速支援', image: SKILL_ICONS.quick_assist },
  special: { name: '特殊技', desc: '...', type: '特殊技', image: SKILL_ICONS.special },
  ultimate: { name: '终结技', desc: '...', type: '终结技', image: SKILL_ICONS.ultimate, animation: 'https://...' }
}
```

### 对应文件
- `src/api/request.js` - 技能数据结构

---

## 5. 角色列表页筛选功能

### Prompt
```
在角色列表页添加筛选功能，支持按阵营、属性、职业筛选。
使用下拉菜单或标签形式，筛选条件变更时重新加载角色列表。
```

### AI输出
```vue
<!-- CharactersView.vue -->
<div class="characters-filter">
  <div class="filter-group">
    <label>阵营</label>
    <select v-model="filters.faction" @change="fetchCharacters">
      <option value="">全部</option>
      <option v-for="faction in factions" :key="faction.id" :value="faction.slug">
        {{ faction.name }}
      </option>
    </select>
  </div>
  <div class="filter-group">
    <label>属性</label>
    <select v-model="filters.attribute" @change="fetchCharacters">
      <option value="">全部</option>
      <option v-for="attr in attributes" :key="attr" :value="attr">{{ attr }}</option>
    </select>
  </div>
  <div class="filter-group">
    <label>职业</label>
    <select v-model="filters.role_type" @change="fetchCharacters">
      <option value="">全部</option>
      <option v-for="role in roleTypes" :key="role" :value="role">{{ role }}</option>
    </select>
  </div>
</div>
```

### 对应文件
- `src/views/CharactersView.vue` - 筛选功能

---

## 6. 角色卡片组件设计

### Prompt
```
设计一个现代化的角色卡片组件，包含角色头像、名称、阵营、属性、职业等信息。
卡片需要有悬停效果，点击后跳转到角色详情页。
```

### AI输出
```vue
<!-- CharacterCard.vue -->
<router-link :to="`/characters/${character.slug}`" class="character-card">
  <div class="character-card__image">
    <img :src="character.avatar" :alt="character.name" />
    <div class="character-card__attribute">{{ character.attribute }}</div>
  </div>
  <div class="character-card__info">
    <h3 class="character-card__name">{{ character.name }}</h3>
    <p class="character-card__faction">{{ character.faction_name }}</p>
    <div class="character-card__tags">
      <span class="tag tag--role">{{ character.role_type }}</span>
    </div>
  </div>
</router-link>
```

```scss
.character-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.1);
  }

  &__image {
    position: relative;
    height: 200px;
    overflow: hidden;
  }

  &__attribute {
    position: absolute;
    bottom: 10px;
    left: 10px;
    padding: 4px 12px;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.6);
    font-size: 0.75rem;
  }

  &__info {
    padding: 1rem;
  }

  &__name {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.3rem;
  }

  &__faction {
    font-size: 0.85rem;
    color: #999;
    margin-bottom: 0.5rem;
  }

  &__tags {
    display: flex;
    gap: 0.5rem;
  }
}
```

### 对应文件
- `src/components/character/CharacterCard.vue`

---

## 7. 首页轮播组件

### Prompt
```
设计一个首页轮播组件，展示Featured角色。
包含角色头像、名称、阵营、描述等信息，支持自动轮播和手动切换。
```

### AI输出
```vue
<!-- HeroCarousel.vue -->
<div class="hero-carousel">
  <div class="hero-carousel__track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
    <div v-for="character in featuredCharacters" :key="character.id" class="hero-carousel__slide">
      <img :src="character.portrait" :alt="character.name" class="hero-carousel__image" />
      <div class="hero-carousel__content">
        <h2 class="hero-carousel__name">{{ character.name }}</h2>
        <p class="hero-carousel__quote">{{ character.quote }}</p>
        <router-link :to="`/characters/${character.slug}`" class="btn">查看详情</router-link>
      </div>
    </div>
  </div>
  <div class="hero-carousel__indicators">
    <button v-for="(_, index) in featuredCharacters" :key="index" 
            :class="{ active: index === currentIndex }"
            @click="currentIndex = index" />
  </div>
</div>
```

### 对应文件
- `src/components/home/HeroCarousel.vue`

---

## 8. 响应式导航栏

### Prompt
```
设计一个响应式导航栏，支持桌面端和移动端。
移动端需要有汉堡菜单，点击后显示导航链接。
导航栏需要有滚动时的背景变化效果。
```

### AI输出
```vue
<!-- AppNav.vue -->
<nav :class="{ 'nav--scrolled': isScrolled, 'nav--mobile-open': isMobileMenuOpen }">
  <div class="nav__logo">
    <router-link to="/">ZZZ</router-link>
  </div>
  <ul class="nav__links">
    <li><router-link to="/characters">角色</router-link></li>
    <li><router-link to="/factions">阵营</router-link></li>
    <li><router-link to="/weapons">武器</router-link></li>
    <li><router-link to="/news">新闻</router-link></li>
  </ul>
  <button class="nav__mobile-btn" @click="isMobileMenuOpen = !isMobileMenuOpen">
    <span></span>
    <span></span>
    <span></span>
  </button>
</nav>
```

### 对应文件
- `src/components/layout/AppNav.vue`

---

## 9. 页面切换动画

### Prompt
```
为页面切换添加过渡动画效果，使用GSAP实现平滑的页面切换。
```

### AI输出
```javascript
// useGlitchTransition.js
import { gsap } from 'gsap';

export function useGlitchTransition() {
  const transitionEnter = (el, done) => {
    gsap.from(el, {
      opacity: 0,
      x: 50,
      duration: 0.5,
      ease: 'power2.out',
      onComplete: done
    });
  };

  const transitionLeave = (el, done) => {
    gsap.to(el, {
      opacity: 0,
      x: -50,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: done
    });
  };

  return { transitionEnter, transitionLeave };
}
```

### 对应文件
- `src/composables/useGlitchTransition.js`

---

## 10. 管理后台登录页面

### Prompt
```
设计一个管理后台登录页面，包含用户名和密码输入框，登录按钮。
添加表单验证和登录状态管理。
```

### AI输出
```vue
<!-- AdminLogin.vue -->
<div class="admin-login">
  <form @submit.prevent="handleLogin">
    <h2>管理后台登录</h2>
    <div class="form-group">
      <label>用户名</label>
      <input v-model="username" type="text" placeholder="请输入用户名" />
    </div>
    <div class="form-group">
      <label>密码</label>
      <input v-model="password" type="password" placeholder="请输入密码" />
    </div>
    <button type="submit" class="btn btn--primary">登录</button>
  </form>
</div>
```

### 对应文件
- `src/views/admin/AdminLogin.vue`

---

## 总结

本项目使用AI工具完成了以下核心功能：
1. 数据结构设计（角色、阵营、武器）
2. 角色详情页（技能展示、终结技动画）
3. 角色列表页（筛选功能）
4. 角色卡片组件
5. 首页轮播组件
6. 响应式导航栏
7. 页面切换动画
8. 管理后台登录

AI工具极大提升了开发效率，减少了重复劳动，使开发者能够专注于业务逻辑和用户体验。
