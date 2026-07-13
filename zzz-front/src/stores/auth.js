import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { adminLogin } from '@/api/auth';

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('zzz_token') || '');
  const user = ref(null);

  const isLoggedIn = computed(() => !!token.value);

  const login = async (username, password) => {
    try {
      const res = await adminLogin({ username, password });
      token.value = res.data.token;
      user.value = res.data.user;
      localStorage.setItem('zzz_token', token.value);
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    token.value = '';
    user.value = null;
    localStorage.removeItem('zzz_token');
  };

  const initFromStorage = () => {
    if (token.value) {
      user.value = { username: 'admin' };
    }
  };

  return { token, user, isLoggedIn, login, logout, initFromStorage };
});