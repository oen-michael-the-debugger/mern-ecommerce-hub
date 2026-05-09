import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  // 1. Consistency: Use 'user', not 'userInfo'
  user: JSON.parse(localStorage.getItem('user')) || null, 
  token: localStorage.getItem('token') || null,

  setAuth: (user, token) => {
    // 2. Consistency: Save as 'user'
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null });
  }
}));