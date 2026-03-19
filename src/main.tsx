import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from './store/themeStore';
import { useEffect } from 'react';
import './index.css';
import App from './App.tsx';

function Root() {
  const { isDark } = useThemeStore();

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      <App />
      <Toaster position="top-center" />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Root />);