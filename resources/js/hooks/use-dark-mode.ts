import { useState } from 'react';

/** Frontend dark-mode switch that starts from the saved/system theme (set in initializeTheme) and remembers the choice across pages. */
export function useDarkMode() {
    const [dark, setDark] = useState(() => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'));

    const set = (value: boolean) => {
        localStorage.setItem('appearance', value ? 'dark' : 'light');
        setDark(value);
    };

    return [dark, set] as const;
}
