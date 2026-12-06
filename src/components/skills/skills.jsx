import { useState } from 'react';
import { skillGroups, skills } from '../../data/site';

const ALL = 'All';

function SkillLogo({ skill }) {
    return (
        <span className="inline-flex items-center justify-center w-12 h-12 shadow-sm bg-gray-50 rounded-xl shrink-0 ring-1 ring-gray-200 dark:bg-white dark:ring-black/5">
            {skill.logo ? (
                <img
                    src={`https://cdn.simpleicons.org/${skill.logo}`}
                    alt=""
                    width="28"
                    height="28"
                    loading="lazy"
                    decoding="async"
                    className="w-7 h-7"
                />
            ) : (
                <span className="font-mono text-sm font-bold text-blue-700">{skill.glyph}</span>
            )}
        </span>
    );
}

function Skills() {
    const [active, setActive] = useState(ALL);
    const visible = active === ALL ? skills : skills.filter((s) => s.group === active);

    return (
        <section id="skills" aria-labelledby="skills-heading" className="relative py-20 overflow-hidden text-gray-900 bg-gray-50 scroll-mt-20 dark:text-white dark:bg-gray-900 lg:py-28">
            <div aria-hidden="true" className="absolute rounded-full pointer-events-none -top-40 left-1/2 -translate-x-1/2 w-[48rem] h-[28rem] bg-blue-400/15 blur-3xl dark:bg-blue-600/25" />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(rgb(15_23_42/0.07)_1px,transparent_1px)] dark:bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />

            <div className="relative px-4 mx-auto max-w-7xl">
                <div className="max-w-2xl mx-auto text-center mb-12">
                    <p className="mb-3 text-sm font-semibold tracking-widest text-blue-700 uppercase dark:text-blue-400">Skills</p>
                    <h2 id="skills-heading" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-tight">
                        Tools &amp; technologies I work with
                    </h2>
                    <p className="mt-4 text-base text-gray-600 text-pretty sm:text-lg dark:text-gray-400">
                        The stack behind fast, scalable and easy to manage Shopify stores.
                    </p>
                </div>

                <div role="group" aria-label="Filter skills by category" className="flex flex-wrap justify-center gap-2 mb-10">
                    {[ALL, ...skillGroups].map((group) => (
                        <button
                            key={group}
                            type="button"
                            aria-pressed={active === group}
                            onClick={() => setActive(group)}
                            className="px-4 py-2 text-sm font-semibold text-gray-700 transition-colors bg-white rounded-full shadow-sm ring-1 ring-gray-200 hover:text-blue-700 dark:text-gray-300 dark:bg-white/5 dark:ring-white/10 dark:shadow-none dark:hover:bg-white/10 dark:hover:text-white aria-pressed:bg-blue-700 aria-pressed:text-white aria-pressed:ring-blue-700 dark:aria-pressed:bg-blue-600 dark:aria-pressed:ring-blue-500 dark:aria-pressed:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            {group}
                        </button>
                    ))}
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {visible.map((skill) => (
                        <li
                            key={skill.name}
                            className="flex flex-col items-center gap-3 p-4 text-center transition sm:flex-row sm:gap-4 sm:text-left rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/80 hover:shadow-md hover:ring-blue-300 dark:bg-white/[0.04] dark:shadow-none dark:ring-white/10 dark:hover:bg-white/[0.08] dark:hover:ring-blue-500/60 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        >
                            <SkillLogo skill={skill} />
                            <span className="min-w-0">
                                <span className="block font-semibold leading-snug text-gray-900 dark:text-white">{skill.name}</span>
                                <span className="block mt-0.5 text-xs text-gray-500 dark:text-gray-400">{skill.group}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Skills;
