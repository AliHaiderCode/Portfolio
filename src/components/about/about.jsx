import { about } from '../../data/site';
import { Icon } from '../icons/icons';
import SectionHeading from '../sectionHeading/sectionHeading';

function About() {
    return (
        <section id="about" aria-labelledby="about-heading" className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900 lg:py-28">
            <div className="grid gap-12 px-4 mx-auto max-w-7xl lg:grid-cols-2 lg:gap-20 lg:items-center">
                <div>
                    <SectionHeading id="about-heading" eyebrow="About me" title={about.heading} align="left" className="!mb-6" />
                    {about.paragraphs.map((text) => (
                        <p key={text} className="mt-4 text-base leading-relaxed text-gray-600 text-pretty sm:text-lg dark:text-gray-400">
                            {text}
                        </p>
                    ))}
                    <div className="flex flex-wrap gap-3 mt-8">
                        <a
                            href="#book"
                            className="inline-flex items-center gap-2 px-5 py-3 text-base font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Let’s talk
                            <Icon name="arrowRight" />
                        </a>
                    </div>
                </div>

                <ul className="grid gap-5 sm:grid-cols-2">
                    {about.highlights.map((item, i) => (
                        <li
                            key={item.title}
                            className={`p-6 bg-white shadow-sm rounded-2xl ring-1 ring-gray-200/70 dark:bg-gray-950 dark:ring-gray-800 ${i % 2 ? 'sm:translate-y-8' : ''}`}
                        >
                            <span className="inline-flex items-center justify-center w-11 h-11 mb-4 text-white bg-blue-700 rounded-xl">
                                <Icon name={item.icon} className="w-5 h-5" />
                            </span>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default About;
