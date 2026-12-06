import { Icon } from '../icons/icons';

// Two-state toggle: "follow system" <-> "opposite of system".
// Picking the scheme that matches the system clears the override instead of pinning it.
const STORAGE_KEY = 'color-scheme';
const systemScheme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function readStored() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

function applyScheme(stored) {
    document.querySelector('meta[name="color-scheme"]').content = stored || 'light dark';
}

function toggleScheme() {
    const rendered = readStored() || systemScheme();
    const target = rendered === 'dark' ? 'light' : 'dark';
    const next = target === systemScheme() ? null : target;
    try {
        if (next) localStorage.setItem(STORAGE_KEY, next);
        else localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Storage blocked: still switch the theme for this visit.
    }
    applyScheme(next);
}

// Keep tabs in sync when the override changes elsewhere.
if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) applyScheme(e.newValue);
    });
}

function ThemeToggle() {
    // Icons and labels switch purely through CSS (dark: variant), so no React state is needed.
    return (
        <button
            type="button"
            onClick={toggleScheme}
            className="inline-flex items-center justify-center w-10 h-10 text-gray-700 transition-colors rounded-full hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            <span className="dark:hidden">
                <Icon name="moon" />
                <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="hidden dark:inline">
                <Icon name="sun" />
                <span className="sr-only">Switch to light theme</span>
            </span>
        </button>
    );
}

export default ThemeToggle;
