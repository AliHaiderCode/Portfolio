import { useDeferredValue, useMemo, useState } from 'react';
import projects from '../../data/projects';
import { cdnSrcSet, cdnUrl } from '../../utils/image';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

const ALL = 'All Projects';
const PAGE_SIZE = 6;

const domainOf = (url) => {
    try {
        return new URL(url).hostname.replace(/^www\./, '');
    } catch {
        return url;
    }
};

// Pre-compute search text once; the list can grow large.
const indexed = projects.map((p) => ({
    ...p,
    domain: domainOf(p.url),
    haystack: [p.title, domainOf(p.url), p.category, ...(p.tags || [])].join(' ').toLowerCase(),
}));
const featuredProject = indexed.find((p) => p.featured) || indexed[0];
const categories = [
    [ALL, indexed.length],
    ...Object.entries(indexed.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {})),
];

const Portfolio = () => {
    const [active, setActive] = useState(ALL);
    const [query, setQuery] = useState('');
    const [limit, setLimit] = useState(PAGE_SIZE);
    const search = useDeferredValue(query.trim().toLowerCase());

    const showFeatured = active === ALL && !search && indexed.length > 3;

    const results = useMemo(() => {
        let list = active === ALL ? indexed : indexed.filter((p) => p.category === active);
        if (search) list = list.filter((p) => p.haystack.includes(search));
        if (showFeatured) list = [featuredProject, ...list.filter((p) => p !== featuredProject)];
        return list;
    }, [active, search, showFeatured]);

    const visible = results.slice(0, limit);
    const remaining = results.length - visible.length;

    const selectCategory = (category) => {
        setActive(category);
        setLimit(PAGE_SIZE);
    };

    return (
        <section id="portfolio" aria-labelledby="portfolio-heading" className="py-20 bg-white scroll-mt-20 dark:bg-gray-950 lg:py-28">
            <div className="px-4 mx-auto max-w-7xl">
                <div className="flex flex-col gap-8 mb-10 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        id="portfolio-heading"
                        eyebrow="Portfolio"
                        title="My Recent Projects"
                        text="Bringing innovative ideas to life through code. Crafting seamless and engaging digital experiences with creativity and precision."
                        align="left"
                        className="!mb-0"
                    />
                    <p className="flex items-baseline gap-2 shrink-0">
                        <span className="text-5xl font-extrabold tracking-tight text-blue-700 tabular-nums dark:text-blue-400">
                            {String(indexed.length).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">live stores showcased</span>
                    </p>
                </div>

                {/* Toolbar: category filters + search */}
                <div className="flex flex-col gap-4 mb-10 lg:flex-row lg:items-center lg:justify-between">
                    {categories.length > 2 ? (
                        <div
                            role="group"
                            aria-label="Filter projects by category"
                            className="flex gap-2 pb-1 -mx-4 px-4 overflow-x-auto [scrollbar-width:none] lg:flex-wrap lg:mx-0 lg:px-0 lg:overflow-visible"
                        >
                            {categories.map(([category, count]) => (
                                <button
                                    key={category}
                                    type="button"
                                    aria-pressed={active === category}
                                    onClick={() => selectCategory(category)}
                                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors bg-gray-100 rounded-full whitespace-nowrap shrink-0 hover:text-blue-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:text-blue-400 aria-pressed:bg-blue-700 aria-pressed:text-white dark:aria-pressed:bg-blue-600 dark:aria-pressed:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                >
                                    {category}
                                    <span className="text-xs tabular-nums opacity-70">{count}</span>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <span />
                    )}

                    {indexed.length > PAGE_SIZE && (
                        <div className="relative w-full lg:w-72 shrink-0">
                            <label htmlFor="project-search" className="sr-only">
                                Search projects
                            </label>
                            <Icon name="search" className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none left-3.5 top-1/2" />
                            <input
                                id="project-search"
                                type="search"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setLimit(PAGE_SIZE);
                                }}
                                placeholder="Search by name, domain or tag"
                                className="w-full py-2.5 pr-4 text-sm text-gray-900 bg-gray-100 border-0 rounded-full pl-11 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-600 focus:outline-none dark:bg-gray-900 dark:text-white"
                            />
                        </div>
                    )}
                </div>

                <p className="sr-only" aria-live="polite">
                    Showing {visible.length} of {results.length} projects
                </p>

                {results.length === 0 ? (
                    <div className="px-6 py-16 text-center rounded-2xl bg-gray-50 dark:bg-gray-900">
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">No projects match “{query}”</p>
                        <button
                            type="button"
                            onClick={() => {
                                setQuery('');
                                selectCategory(ALL);
                            }}
                            className="mt-4 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline dark:text-blue-400"
                        >
                            Clear search
                        </button>
                    </div>
                ) : (
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {visible.map((project, i) => (
                            <ProjectCard
                                key={project.url}
                                project={project}
                                number={indexed.indexOf(project) + 1}
                                featured={showFeatured && i === 0}
                            />
                        ))}
                    </ul>
                )}

                {remaining > 0 && (
                    <div className="flex flex-col items-center gap-3 mt-12">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Showing {visible.length} of {results.length}
                        </p>
                        <button
                            type="button"
                            onClick={() => setLimit((n) => n + PAGE_SIZE)}
                            className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-gray-900 rounded-full ring-1 ring-gray-300 hover:bg-gray-100 dark:text-white dark:ring-gray-700 dark:hover:bg-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Load more projects
                            <Icon name="chevronDown" className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

function ProjectImage({ project, featured }) {
    if (!project.image) {
        // No screenshot yet: branded placeholder with the project's initial.
        return (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-900">
                <span className={`font-extrabold text-white/90 ${featured ? 'text-9xl' : 'text-7xl'}`}>{project.title.charAt(0)}</span>
            </div>
        );
    }
    return (
        <img
            src={cdnUrl(project.image, featured ? 1200 : 800)}
            srcSet={cdnSrcSet(project.image, [400, 600, 800, 1200, 1600])}
            sizes={featured ? '(min-width: 1024px) 800px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'}
            width="1200"
            height="900"
            loading="lazy"
            decoding="async"
            alt={`${project.title} website screenshot`}
            className="absolute inset-0 object-cover object-top w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
    );
}

function ProjectCard({ project, number, featured }) {
    const { title, url, category, description, tags, domain } = project;

    return (
        <li
            className={`group relative flex flex-col overflow-hidden rounded-2xl bg-gray-50 ring-1 ring-gray-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/10 dark:bg-gray-900 dark:ring-gray-800 focus-within:ring-2 focus-within:ring-blue-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${featured ? 'sm:col-span-2 lg:row-span-2' : ''}`}
        >
            {/* Browser-window frame around the screenshot */}
            <div className="flex items-center gap-3 px-4 py-2.5 bg-white dark:bg-gray-950" aria-hidden="true">
                <span className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </span>
                <span className="flex-1 px-3 py-1 text-xs text-center text-gray-500 truncate bg-gray-100 rounded-md dark:bg-gray-900 dark:text-gray-400">
                    {domain}
                </span>
            </div>

            <div className={`relative overflow-hidden bg-gray-200 dark:bg-gray-800 ${featured ? 'aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[22rem]' : 'aspect-[4/3]'}`}>
                <ProjectImage project={project} featured={featured} />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-end justify-center pb-6 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent group-hover:opacity-100 group-focus-within:opacity-100"
                >
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-900 bg-white rounded-full shadow-lg">
                        View live site
                        <Icon name="arrowUpRight" className="w-4 h-4" />
                    </span>
                </div>
                {featured && (
                    <span className="absolute px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase bg-blue-700 rounded-full shadow top-4 left-4">
                        Featured
                    </span>
                )}
            </div>

            <div className={`flex items-start justify-between gap-4 ${featured ? 'p-6 lg:p-8' : 'p-6'}`}>
                <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">{category}</p>
                    <h3 className={`mt-2 font-bold text-gray-900 dark:text-white ${featured ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
                        <a href={url} target="_blank" rel="noreferrer" className="focus:outline-none after:absolute after:inset-0">
                            {title}
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </h3>
                    {description && <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{description}</p>}
                    {tags?.length > 0 && (
                        <ul className="flex flex-wrap gap-2 mt-4">
                            {tags.map((tag) => (
                                <li key={tag} className="px-2.5 py-1 text-xs font-medium text-gray-700 bg-white rounded-md ring-1 ring-gray-200 dark:bg-gray-950 dark:text-gray-300 dark:ring-gray-800">
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <span aria-hidden="true" className="text-3xl font-extrabold text-gray-200 tabular-nums dark:text-gray-800">
                    {String(number).padStart(2, '0')}
                </span>
            </div>
        </li>
    );
}

export default Portfolio;
