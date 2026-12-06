import { navLinks, profile, socials } from '../../data/site';
import { Logo } from '../header/header';
import { SocialLinks } from '../icons/icons';

function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-950">
            <div className="px-4 py-10 mx-auto max-w-7xl">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <Logo className="h-14" />
                    <nav aria-label="Footer">
                        <ul className="flex flex-wrap gap-x-8 gap-y-2">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="text-sm font-medium text-gray-600 hover:text-blue-700 dark:text-gray-400 dark:hover:text-blue-400">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <hr className="my-8 border-gray-200 dark:border-gray-800" />
                <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        © {new Date().getFullYear()} <a href="#top" className="hover:underline">{profile.brand}</a>. All Rights Reserved.
                    </p>
                    <SocialLinks
                        items={socials}
                        className="flex gap-5"
                        linkClassName="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    />
                </div>
            </div>
        </footer>
    );
}

export default Footer;
