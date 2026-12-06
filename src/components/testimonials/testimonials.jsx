import { testimonials } from '../../data/site';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

// Renders nothing until testimonials are added in src/data/site.js
function Testimonials() {
    if (!testimonials.length) return null;

    return (
        <section aria-labelledby="testimonials-heading" className="py-20 bg-white dark:bg-gray-950 lg:py-28">
            <div className="px-4 mx-auto max-w-7xl">
                <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="What clients say" />
                <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((t) => (
                        <li key={t.name} className="flex flex-col p-7 rounded-2xl bg-gray-50 dark:bg-gray-900">
                            <Icon name="quote" className="w-8 h-8 text-blue-600" />
                            <blockquote className="flex-1 mt-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
                                <p>{t.quote}</p>
                            </blockquote>
                            <p className="mt-6 font-semibold text-gray-900 dark:text-white">{t.name}</p>
                            {t.role && <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Testimonials;
