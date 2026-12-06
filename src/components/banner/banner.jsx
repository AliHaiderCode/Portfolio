import { useState, useEffect, useRef } from 'react';
import { profile, socials } from '../../data/site';
import { cdnSrcSet, cdnUrl } from '../../utils/image';
import { Icon } from '../icons/icons';

const TYPING_SPEED = 110;
const DELETING_SPEED = 55;
const PAUSE_AFTER_TYPING = 1600;

function useTypewriter(words) {
    const [text, setText] = useState(words[0]);
    const wordIndex = useRef(0);
    const charIndex = useRef(words[0].length);
    const deleting = useRef(true);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let timeout;
        const tick = () => {
            const word = words[wordIndex.current];
            charIndex.current += deleting.current ? -1 : 1;
            setText(word.slice(0, charIndex.current));

            if (!deleting.current && charIndex.current === word.length) {
                deleting.current = true;
                timeout = setTimeout(tick, PAUSE_AFTER_TYPING);
                return;
            }
            if (deleting.current && charIndex.current === 0) {
                deleting.current = false;
                wordIndex.current = (wordIndex.current + 1) % words.length;
            }
            timeout = setTimeout(tick, deleting.current ? DELETING_SPEED : TYPING_SPEED);
        };

        timeout = setTimeout(tick, PAUSE_AFTER_TYPING);
        return () => clearTimeout(timeout);
    }, [words]);

    return text;
}

const iconLinks = socials.filter((s) => s.icon === 'linkedin');

function FloatingCard({ icon, title, text, className = '', delay = '' }) {
    return (
        <div
            aria-hidden="true"
            className={`absolute z-20 hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 shadow-xl shadow-blue-900/10 ring-1 ring-gray-200/80 backdrop-blur dark:bg-gray-900/90 dark:ring-gray-700/60 motion-safe:animate-float ${delay} ${className}`}
        >
            <span className="inline-flex items-center justify-center w-10 h-10 text-white bg-blue-700 rounded-xl shrink-0">
                <Icon name={icon} className="w-5 h-5" />
            </span>
            <span className="leading-tight">
                <span className="block text-sm font-bold text-gray-900 dark:text-white">{title}</span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">{text}</span>
            </span>
        </div>
    );
}

const Banner = () => {
    const title = useTypewriter(profile.rotatingTitles);
    const { heroImage } = profile;

    return (
        <section className="relative pt-[5.75rem] -mt-[5.75rem] overflow-hidden bg-white dark:bg-gray-950">
            {/* Background: soft blue glows */}
            <div aria-hidden="true" className="absolute rounded-full pointer-events-none -top-48 -left-40 w-[32rem] h-[32rem] bg-blue-400/15 blur-3xl dark:bg-blue-600/15" />
            <div aria-hidden="true" className="absolute rounded-full pointer-events-none top-20 -right-40 w-[40rem] h-[40rem] bg-indigo-400/15 blur-3xl dark:bg-indigo-600/15" />

            <div className="relative grid items-center gap-12 px-4 pt-12 mx-auto max-w-7xl lg:grid-cols-12 lg:gap-6 lg:pt-14">
                <div className="lg:col-span-6 lg:pb-28">
                    <p className="inline-flex items-center gap-2 py-1 pl-1 pr-4 mb-7 text-sm font-medium text-gray-700 bg-white rounded-full shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:text-gray-300 dark:ring-gray-800">
                        <span className="px-2.5 py-0.5 text-xs font-semibold text-white bg-blue-700 rounded-full">Shopify Plus</span>
                        Web &amp; App Development Expert
                    </p>

                    <p className="text-lg font-medium text-gray-600 dark:text-gray-400">{profile.greeting}</p>
                    <h1 className="mt-1 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl xl:text-8xl dark:text-white">
                        {profile.name}
                        <span className="text-blue-700 dark:text-blue-500">.</span>
                    </h1>
                    <p className="mt-5 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl xl:text-5xl dark:text-white">
                        Top rated{' '}
                        <span className="sr-only">{profile.rotatingTitles.join(', ')}</span>
                        <span
                            aria-hidden="true"
                            className="inline-flex items-center px-3 py-1 leading-tight text-white rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 typing-caret min-h-[1.5em] md:px-4"
                        >
                            {/* Zero-width space keeps the text baseline while the title is empty, so the pill doesn't jump. */}
                            {title || '\u200b'}
                        </span>
                    </p>
                    <p className="max-w-xl mt-7 text-lg leading-relaxed text-gray-600 text-pretty lg:text-xl dark:text-gray-400">{profile.summary}</p>

                    <div className="flex flex-wrap items-center gap-3 mt-9">
                        <a
                            href="#book"
                            className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-blue-700 rounded-xl shadow-lg shadow-blue-700/25 hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            <Icon name="calendar" />
                            Book a call
                        </a>
                        {iconLinks.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center w-12 h-12 text-gray-700 bg-white rounded-xl ring-1 ring-gray-300 hover:text-blue-700 dark:bg-gray-900 dark:text-gray-200 dark:ring-gray-700 dark:hover:text-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >
                                <Icon name={s.icon} />
                                <span className="sr-only">{s.name}</span>
                            </a>
                        ))}
                    </div>

                </div>

                <div className="relative w-full max-w-lg mx-auto lg:max-w-none lg:col-span-6 lg:self-end xl:-mr-6">
                    {/* Gradient disc + dashed orbit behind the photo */}
                    <div aria-hidden="true" className="absolute inset-x-[6%] bottom-0 aspect-square rounded-full bg-gradient-to-b from-blue-500 via-blue-700 to-indigo-900 shadow-2xl shadow-blue-700/30" />
                    <div aria-hidden="true" className="absolute inset-x-0 -bottom-[4%] aspect-square rounded-full border-2 border-dashed border-blue-300/60 dark:border-blue-700/50 motion-safe:animate-[spin_60s_linear_infinite]" />

                    <img
                        src={cdnUrl(heroImage.src, 900)}
                        srcSet={cdnSrcSet(heroImage.src, [500, 700, 900, 1200, 1600])}
                        sizes="(min-width: 1024px) 40vw, (min-width: 448px) 448px, 100vw"
                        width={heroImage.width}
                        height={heroImage.height}
                        alt={heroImage.alt}
                        fetchpriority="high"
                        className="relative z-10 w-full h-auto"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 z-10 h-20 bg-white -bottom-10 rounded-3xl blur-[12px] dark:bg-gray-950" />

                    <FloatingCard icon="store" title="Shopify Plus" text="Expert developer" className="top-[18%] -left-4 xl:-left-10" />
                    <FloatingCard icon="bolt" title="Performance-first" text="Core Web Vitals" className="top-[56%] right-0 xl:top-[46%] xl:-right-12" delay="[animation-delay:-2s]" />
                    <FloatingCard icon="code" title="Custom apps" text="& integrations" className="bottom-[14%] left-0 xl:-left-6" delay="[animation-delay:-4s]" />
                </div>
            </div>
        </section>
    );
};

export default Banner;
