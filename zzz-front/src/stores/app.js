import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAppStore = defineStore('app', () => {
  const isNavScrolled = ref(false);
  const isMobileMenuOpen = ref(false);
  const currentSlide = ref(0);

  const setNavScrolled = (scrolled) => {
    isNavScrolled.value = scrolled;
  };

  const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  };

  const setCurrentSlide = (index) => {
    currentSlide.value = index;
  };

  return {
    isNavScrolled,
    isMobileMenuOpen,
    currentSlide,
    setNavScrolled,
    toggleMobileMenu,
    setCurrentSlide,
  };
});