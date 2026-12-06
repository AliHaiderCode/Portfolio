import { processSteps } from '../../data/site';
import SectionHeading from '../sectionHeading/sectionHeading';

function Process() {
    return (
        <section aria-labelledby="process-heading" className="py-20 bg-gray-50 dark:bg-gray-900 lg:py-28">
            <div className="px-4 mx-auto max-w-7xl">
                <SectionHeading
                    id="process-heading"
                    eyebrow="Process"
                    title="How I work"
                    text="A simple, transparent process from the first call to launch day and beyond."
                />
                <div className="relative">
                {/* Connecting line behind the step numbers (desktop) */}
                <div aria-hidden="true" className="absolute hidden h-px bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 top-7 left-[12.5%] right-[12.5%] lg:block dark:from-blue-950 dark:via-blue-800 dark:to-blue-950" />
                <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {processSteps.map((step, i) => (
                        <li key={step.title} className="relative text-center">
                            <span className="relative inline-flex items-center justify-center text-lg font-bold text-white bg-blue-700 rounded-full w-14 h-14 ring-8 ring-gray-50 dark:ring-gray-900">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-6 text-lg font-bold text-gray-900 dark:text-white">{step.title}</h3>
                            <p className="max-w-xs mx-auto mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{step.text}</p>
                        </li>
                    ))}
                </ol>
                </div>
            </div>
        </section>
    );
}

export default Process;
