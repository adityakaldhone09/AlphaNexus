import { create } from 'zustand';

type Theme = 'dark' | 'light';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

function applyTheme(theme: Theme) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}

// Support ?theme=light or ?theme=dark in URL query param for instant preview
const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const queryTheme = urlParams?.get('theme') as Theme | null;

const initialTheme: Theme =
  queryTheme === 'light' || queryTheme === 'dark'
    ? queryTheme
    : (typeof localStorage !== 'undefined' && (localStorage.getItem('alphanexus-theme') as Theme)) || 'dark';

applyTheme(initialTheme);

export const useThemeStore = create<ThemeState>((set) => ({
  theme: initialTheme,
  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === 'dark' ? 'light' : 'dark';
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('alphanexus-theme', next);
      }
      applyTheme(next);
      return { theme: next };
    }),
  setTheme: (theme: Theme) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('alphanexus-theme', theme);
    }
    applyTheme(theme);
    set({ theme });
  },
}));
