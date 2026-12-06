import { useEffect, useRef, useState } from 'react';
import { booking } from '../../data/site';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

const CAL_NAMESPACE = 'portfolio';

// Height (px) of Cal.com's "Cal.com" footer that is clipped off the bottom of the embed.
// Increase it if the logo still peeks through, decrease it if the calendar gets cut.
const CAL_FOOTER_CLIP = 56;

// Cal.com colours matched to the site's Tailwind palette (gray + blue).
const CAL_COLORS = {
    light: {
        'cal-brand': '#1d4ed8', // blue-700
        'cal-brand-emphasis': '#1e40af', // blue-800
        'cal-brand-text': '#ffffff',
        'cal-bg': '#ffffff',
        'cal-bg-muted': '#f9fafb', // gray-50
        'cal-bg-subtle': '#f3f4f6', // gray-100
        'cal-bg-emphasis': '#e5e7eb', // gray-200
        'cal-border': '#e5e7eb',
        'cal-border-subtle': '#f3f4f6',
        'cal-border-booker': 'transparent', // the wrapper card draws the border
        'cal-text': '#374151', // gray-700
        'cal-text-emphasis': '#111827', // gray-900
        'cal-text-subtle': '#6b7280', // gray-500
        'cal-text-muted': '#9ca3af', // gray-400
    },
    dark: {
        'cal-brand': '#2563eb', // blue-600
        'cal-brand-emphasis': '#3b82f6', // blue-500
        'cal-brand-text': '#ffffff',
        'cal-bg': '#111827', // gray-900
        'cal-bg-muted': '#1f2937', // gray-800
        'cal-bg-subtle': '#1f2937',
        'cal-bg-emphasis': '#374151', // gray-700
        'cal-border': '#1f2937',
        'cal-border-subtle': '#1f2937',
        'cal-border-booker': 'transparent',
        'cal-text': '#d1d5db', // gray-300
        'cal-text-emphasis': '#f9fafb', // gray-50
        'cal-text-subtle': '#9ca3af', // gray-400
        'cal-text-muted': '#6b7280', // gray-500
    },
};

// The site theme lives in <meta name="color-scheme"> ("light", "dark" or "light dark" for system).
function currentTheme() {
    const content = document.querySelector('meta[name="color-scheme"]')?.content ?? '';
    if (content === 'dark' || content === 'light') return content;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Official Cal.com embed loader (queues calls until https://app.cal.com/embed/embed.js has loaded).
function loadCal() {
    if (window.Cal) return window.Cal;
    const queue = (api, args) => api.q.push(args);
    const Cal = function (...args) {
        if (!Cal.loaded) {
            Cal.ns = {};
            Cal.q = Cal.q || [];
            const script = document.createElement('script');
            script.src = 'https://app.cal.com/embed/embed.js';
            script.async = true;
            document.head.appendChild(script);
            Cal.loaded = true;
        }
        if (args[0] === 'init') {
            const api = (...a) => queue(api, a);
            const namespace = args[1];
            api.q = api.q || [];
            if (typeof namespace === 'string') {
                Cal.ns[namespace] = Cal.ns[namespace] || api;
                queue(Cal.ns[namespace], args);
                queue(Cal, ['initNamespace', namespace]);
            } else {
                queue(Cal, args);
            }
            return;
        }
        queue(Cal, args);
    };
    window.Cal = Cal;
    return Cal;
}

// Cal.com inline booking calendar. Set `booking.calLink` in src/data/site.js.
function Booking() {
    const calLink = booking.calLink.replace(/^https?:\/\/cal\.com\//, '').replace(/\/+$/, '');
    const containerRef = useRef(null);
    const [calReady, setCalReady] = useState(false);

    useEffect(() => {
        const el = containerRef.current;
        if (!calLink || !el) return undefined;

        let theme = currentTheme();
        const syncTheme = () => {
            const next = currentTheme();
            if (next === theme) return;
            theme = next;
            if (el.dataset.calLoaded) window.Cal?.ns?.[CAL_NAMESPACE]?.('ui', { theme });
        };
        const meta = document.querySelector('meta[name="color-scheme"]');
        const metaObserver = new MutationObserver(syncTheme);
        if (meta) metaObserver.observe(meta, { attributes: true, attributeFilter: ['content'] });
        const media = window.matchMedia('(prefers-color-scheme: dark)');
        media.addEventListener('change', syncTheme);

        // Only load the third-party script when the visitor gets near the calendar.
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                if (el.dataset.calLoaded) return;
                el.dataset.calLoaded = 'true';
                const Cal = loadCal();
                Cal('init', CAL_NAMESPACE, { origin: 'https://cal.com' });
                Cal.ns[CAL_NAMESPACE]('inline', { elementOrSelector: el, calLink, config: { layout: 'month_view', theme } });
                // Once the iframe has sized itself to its content, drop the placeholder height so the footer can be clipped.
                Cal.ns[CAL_NAMESPACE]('on', { action: 'linkReady', callback: () => setCalReady(true) });
                Cal.ns[CAL_NAMESPACE]('ui', {
                    theme,
                    layout: 'month_view',
                    hideEventTypeDetails: false,
                    cssVarsPerTheme: CAL_COLORS,
                });
            },
            { rootMargin: '600px 0px' }
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            metaObserver.disconnect();
            media.removeEventListener('change', syncTheme);
        };
    }, [calLink]);

    return (
        <section id="book" aria-labelledby="book-heading" className="py-20 bg-white scroll-mt-20 dark:bg-gray-950 lg:py-28">
            <div className="grid gap-10 px-4 mx-auto max-w-7xl lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                    <SectionHeading
                        id="book-heading"
                        eyebrow="Availability"
                        title={booking.heading}
                        text={booking.text}
                        align="left"
                        className="!mb-8"
                    />
                    <ul className="space-y-4">
                        {booking.points.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                                <span className="inline-flex items-center justify-center w-6 h-6 mt-0.5 text-white bg-blue-700 rounded-full shrink-0">
                                    <Icon name="check" className="w-4 h-4" />
                                </span>
                                {point}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
                        Prefer writing?{' '}
                        <a href="#contact" className="font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-400">
                            Send me a message
                        </a>
                        .
                    </p>
                </div>

                <div className="lg:col-span-8">
                    {calLink ? (
                        <div className="overflow-hidden bg-white rounded-3xl ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
                            {/* color-scheme: light matches Cal's iframe document, so the browser keeps the iframe transparent instead of painting a white backdrop in dark mode. */}
                            {/* Before Cal is ready it holds a 600px placeholder; afterwards a negative bottom margin lets the card clip the Cal.com footer. */}
                            <div
                                ref={containerRef}
                                className={`w-full [color-scheme:light] ${calReady ? '' : 'min-h-[600px]'}`}
                                style={calReady ? { marginBottom: -CAL_FOOTER_CLIP } : undefined}
                                aria-label="Booking calendar"
                                role="region"
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full px-6 py-16 text-center rounded-3xl bg-gray-50 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800 min-h-[24rem]">
                            <span className="inline-flex items-center justify-center w-16 h-16 text-blue-700 bg-blue-100 rounded-2xl dark:bg-blue-950 dark:text-blue-300">
                                <Icon name="calendar" className="w-8 h-8" />
                            </span>
                            <p className="mt-6 text-xl font-bold text-gray-900 dark:text-white">Online booking is coming soon</p>
                            <p className="max-w-md mt-2 text-gray-600 dark:text-gray-400">
                                In the meantime, send me a message and I’ll share times that work for both of us.
                            </p>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-6 py-3 mt-8 text-base font-semibold text-white bg-blue-700 rounded-xl hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >
                                <Icon name="mail" />
                                Send a message
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Booking;
