import { profile } from '../../data/site';
import { cdnUrl } from '../../utils/image';
import { Icon } from '../icons/icons';

const nextSteps = [
    { title: 'Book a free call', text: 'Tell me about your store and your goals.' },
    { title: 'Get a clear plan', text: 'Scope, timeline and the best next steps.' },
    { title: 'Build and launch', text: 'Regular updates until your store is live.' },
];

const perks = ['30 minute video call', 'No commitment', 'In your own timezone'];

function Cta() {
    const { heroImage } = profile;

    return (
        <section aria-labelledby="cta-heading" className="py-20 bg-white dark:bg-gray-950 lg:py-28">
            <div className="px-4 mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[2rem] bg-gray-50 ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
                    {/* Decorative glows and rings */}
                    <div aria-hidden="true" className="absolute rounded-full -top-40 -left-32 w-96 h-96 bg-blue-400/20 blur-3xl dark:bg-blue-600/20" />
                    <div aria-hidden="true" className="absolute rounded-full -bottom-48 right-0 w-[28rem] h-[28rem] bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15" />
                    <div aria-hidden="true" className="absolute border rounded-full -right-24 -top-24 w-80 h-80 border-gray-200 dark:border-white/5" />
                    <div aria-hidden="true" className="absolute border rounded-full -right-40 -top-40 w-[30rem] h-[30rem] border-gray-200/70 dark:border-white/[0.03]" />

                    <div className="relative grid items-center gap-12 px-6 py-14 sm:px-12 lg:grid-cols-12 lg:gap-16 lg:px-16 lg:py-20">
                        <div className="lg:col-span-7">
                            <p className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-gray-700 bg-white rounded-full ring-1 ring-gray-200 dark:text-gray-200 dark:bg-white/5 dark:ring-white/10">
                                <span className="relative flex w-2 h-2" aria-hidden="true">
                                    <span className="absolute inline-flex w-full h-full rounded-full opacity-75 bg-emerald-300 motion-safe:animate-ping" />
                                    <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                                </span>
                                Available for new projects
                            </p>
                            <h2 id="cta-heading" className="mt-6 text-3xl font-bold tracking-tight text-gray-900 text-balance sm:text-4xl lg:text-5xl dark:text-white">
                                Have a Shopify project in mind?
                            </h2>
                            <p className="max-w-xl mt-5 text-lg leading-relaxed text-gray-600 text-pretty dark:text-gray-400">
                                Whether it’s a new store, a theme rebuild or a speed boost, let’s talk it through and find the best way to make it happen.
                            </p>

                            <div className="flex flex-wrap gap-3 mt-9">
                                <a
                                    href="#book"
                                    className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white transition bg-blue-700 shadow-lg rounded-xl shadow-blue-700/25 hover:bg-blue-800 motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                >
                                    <Icon name="calendar" />
                                    Book a call
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-gray-900 transition bg-white rounded-xl ring-1 ring-gray-300 hover:bg-gray-100 dark:text-white dark:bg-transparent dark:ring-gray-700 dark:hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                                >
                                    <Icon name="mail" />
                                    Send a message
                                </a>
                            </div>

                            <ul className="flex flex-wrap mt-8 text-sm text-gray-600 gap-x-6 gap-y-2 dark:text-gray-400">
                                {perks.map((perk) => (
                                    <li key={perk} className="inline-flex items-center gap-2">
                                        <Icon name="check" className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                                        {perk}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="p-6 bg-white shadow-xl rounded-3xl ring-1 ring-gray-200 shadow-blue-900/5 dark:bg-gray-950/60 dark:ring-gray-800 dark:shadow-none sm:p-8">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={cdnUrl(heroImage.src, 160)}
                                        alt=""
                                        width="56"
                                        height="56"
                                        loading="lazy"
                                        decoding="async"
                                        className="object-cover object-top bg-blue-600 rounded-full w-14 h-14 ring-2 ring-blue-100 dark:ring-blue-900"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">{profile.name}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Shopify Plus developer</p>
                                    </div>
                                </div>

                                <h3 className="text-xs font-semibold tracking-widest text-blue-700 uppercase mt-7 dark:text-blue-400">What happens next</h3>
                                <ol className="mt-4 space-y-5">
                                    {nextSteps.map((step, index) => (
                                        <li key={step.title} className="flex gap-4">
                                            <span className="inline-flex items-center justify-center w-8 h-8 text-sm font-bold text-blue-700 rounded-full bg-blue-50 ring-1 ring-blue-100 shrink-0 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-900">
                                                {index + 1}
                                            </span>
                                            <div>
                                                <p className="font-semibold text-gray-900 dark:text-white">{step.title}</p>
                                                <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{step.text}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Cta;
