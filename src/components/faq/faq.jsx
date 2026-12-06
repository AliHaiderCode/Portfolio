import { faqs } from '../../data/site';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

function Faq() {
    return (
        <section id="faq" aria-labelledby="faq-heading" className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900 lg:py-28">
            <div className="grid gap-10 px-4 mx-auto max-w-7xl lg:grid-cols-12 lg:gap-16">
                <SectionHeading
                    id="faq-heading"
                    eyebrow="FAQ"
                    title="Questions, answered"
                    text="Can’t find what you’re looking for? Send me a message and I’ll get back to you."
                    align="left"
                    className="lg:col-span-5 !mb-0"
                />
                <div className="space-y-3 lg:col-span-7">
                    {faqs.map((item) => (
                        <details key={item.q} className="faq-item group rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/70 dark:bg-gray-950 dark:ring-gray-800">
                            <summary className="flex items-center gap-3 px-6 py-5 text-base font-semibold text-gray-900 list-none rounded-2xl cursor-pointer select-none sm:text-lg dark:text-white hover:text-blue-700 dark:hover:text-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                                <Icon
                                    name="chevronDown"
                                    className="w-5 h-5 text-blue-700 transition-transform -rotate-90 shrink-0 group-open:rotate-0 dark:text-blue-400 motion-reduce:transition-none"
                                />
                                {item.q}
                            </summary>
                            <p className="px-6 pb-6 text-base leading-relaxed text-gray-600 ps-14 dark:text-gray-400">{item.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Faq;
