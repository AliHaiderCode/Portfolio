import { services } from '../../data/site';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

function Services() {
    return (
        <section id="services" aria-labelledby="services-heading" className="py-20 bg-white scroll-mt-20 dark:bg-gray-950 lg:py-28">
            <div className="px-4 mx-auto max-w-7xl">
                <SectionHeading
                    id="services-heading"
                    eyebrow="Services"
                    title="What I can do for you"
                    text="From full store builds to performance tuning: everything your Shopify store needs to grow."
                />
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <li
                            key={service.title}
                            className="p-7 transition rounded-2xl bg-gray-50 ring-1 ring-gray-200/70 hover:-translate-y-1 hover:shadow-lg hover:ring-blue-200 dark:bg-gray-900 dark:ring-gray-800 dark:hover:ring-blue-900 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        >
                            <span className="inline-flex items-center justify-center w-12 h-12 mb-5 text-blue-700 bg-blue-100 rounded-xl dark:bg-blue-950 dark:text-blue-300">
                                <Icon name={service.icon} className="w-6 h-6" />
                            </span>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{service.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{service.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Services;
