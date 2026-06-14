import { useEffect } from 'react';
import { View } from '../components/Sidebar';

interface ShortcutConfig {
  [key: string]: () => void;
}

export const useKeyboardShortcuts = (
  onViewChange: (view: View) => void,
  toggleTheme: () => void
) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Search shortcut: Ctrl+K or Cmd+K
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        searchInput?.focus();
      }

      // View shortcuts: Alt + First letter
      if (event.altKey) {
        switch (event.key.toLowerCase()) {
          case 'd':
            onViewChange('dashboard');
            break;
          case 'm':
            onViewChange('members');
            break;
          case 'p':
            onViewChange('plans');
            break;
          case 'y': // paYments
            onViewChange('payments');
            break;
          case 'o':
            onViewChange('orders');
            break;
          case 'r':
            onViewChange('reports');
            break;
          case 's':
            onViewChange('settings');
            break;
          case 't': // Toggle theme
            toggleTheme();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onViewChange, toggleTheme]);
};
