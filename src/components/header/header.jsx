import { useEffect, useRef, useState } from 'react';
import { navLinks, profile, socials } from '../../data/site';
import { Icon, SocialLinks } from '../icons/icons';
import ThemeToggle from './themeToggle';

const supportsPopover = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

export function Logo({ className = 'h-14 lg:h-16' }) {
    return (
        <a href="#top" className="flex shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600">
            <img className={`w-auto dark:hidden ${className}`} src={profile.logos.light} alt={profile.brand} width="200" height="80" />
            <img className={`hidden w-auto dark:block ${className}`} src={profile.logos.dark} alt={profile.brand} width="200" height="80" />
        </a>
    );
}

function Header() {
    const menuRef = useRef(null);
    // Only used in browsers without the Popover API.
    const [fallbackOpen, setFallbackOpen] = useState(false);
    // Transparent over the hero while at the very top; solid + blurred once the page scrolls.
    const [atTop, setAtTop] = useState(true);

    useEffect(() => {
        const sentinel = document.getElementById('top');
        if (!sentinel) return undefined;
        const observer = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting));
        observer.observe(sentinel);
        return () => observer.disconnect();
    }, []);

    const closeMenu = () => {
        const menu = menuRef.current;
        if (supportsPopover && menu?.matches(':popover-open')) menu.hidePopover();
        setFallbackOpen(false);
    };

    const linkClass =
        'block px-4 py-3 text-base font-medium text-gray-800 rounded-lg lg:px-3 lg:py-2 hover:text-blue-700 hover:bg-gray-100 lg:hover:bg-transparent dark:text-gray-100 dark:hover:text-blue-400 dark:hover:bg-gray-800 lg:dark:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600';

    return (
        <header className={`sticky top-0 z-40 transition-[background-color,box-shadow,padding] duration-300 ${atTop ? 'pt-3 bg-transparent' : 'py-1.5 bg-white/80 shadow-sm shadow-gray-900/5 backdrop-blur-md dark:bg-gray-950/80 dark:shadow-black/20'}`}>
            <nav aria-label="Primary" className="flex items-center justify-between h-20 gap-4 px-4 mx-auto max-w-7xl">
                <Logo />

                <ul
                    id="site-menu"
                    ref={menuRef}
                    {...(supportsPopover ? { popover: 'auto' } : {})}
                    className={`${!supportsPopover && !fallbackOpen ? 'hidden' : ''}
                        site-menu fixed inset-x-4 bottom-auto m-0 p-2 w-auto h-auto rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-xl dark:bg-gray-900 dark:border-gray-800
                        lg:static lg:flex lg:items-center lg:gap-1 lg:p-0 lg:ml-auto lg:border-0 lg:bg-transparent lg:shadow-none lg:overflow-visible dark:lg:bg-transparent`}
                >
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} onClick={closeMenu} className={linkClass}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="px-4 pt-2 pb-1 lg:hidden">
                        <SocialLinks
                            items={socials}
                            className="flex gap-4"
                            linkClassName="text-gray-500 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400"
                        />
                    </li>
                </ul>

                <div className="flex items-center gap-2 ml-auto lg:ml-0">
                    <SocialLinks
                        items={socials.slice(0, 2)}
                        className="items-center hidden gap-1 sm:flex"
                        linkClassName="inline-flex items-center justify-center w-10 h-10 text-gray-700 rounded-full hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                    />
                    <ThemeToggle />
                    <a
                        href="#book"
                        className="hidden px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-full sm:inline-flex hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Book a call
                    </a>
                    <button
                        type="button"
                        className="menu-button inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-full lg:hidden dark:text-gray-100 dark:border-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                        aria-controls="site-menu"
                        {...(supportsPopover
                            ? { popovertarget: 'site-menu' }
                            : { 'aria-expanded': fallbackOpen, onClick: () => setFallbackOpen((o) => !o) })}
                    >
                        <Icon name="menu" />
                        <span>Menu</span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Header;
