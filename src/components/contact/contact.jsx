import { contact, socials } from '../../data/site';
import { SocialLinks } from '../icons/icons';

const fieldClass =
    'block w-full px-4 py-3 text-sm text-gray-900 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/30 focus:outline-none dark:bg-gray-900 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-500';
const labelClass = 'block mb-2 text-sm font-medium text-gray-900 dark:text-gray-200';

function Contact() {
    return (
        <section id="contact" className="py-20 scroll-mt-20 bg-gray-50 dark:bg-gray-900 lg:py-28">
            <div className="grid gap-12 px-4 mx-auto max-w-7xl lg:grid-cols-2 lg:gap-20">
                <div>
                    <p className="mb-3 text-sm font-semibold tracking-widest text-blue-700 uppercase dark:text-blue-400">Contact</p>
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-[2.75rem] dark:text-white">
                        {contact.heading}
                    </h2>
                    <p className="max-w-lg mt-4 text-base text-gray-600 sm:text-lg dark:text-gray-400">{contact.text}</p>
                    <p className="mt-10 text-sm font-semibold text-gray-900 dark:text-white">Find me on</p>
                    <SocialLinks
                        items={socials}
                        className="flex flex-wrap gap-3 mt-4"
                        linkClassName="inline-flex items-center justify-center w-11 h-11 text-gray-700 bg-white shadow-sm rounded-full ring-1 ring-gray-200 hover:text-blue-700 hover:ring-blue-600 dark:bg-gray-950 dark:text-gray-300 dark:ring-gray-800 dark:hover:text-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    />
                </div>

                <form
                    action={contact.formAction}
                    method="POST"
                    className="p-6 space-y-6 bg-white shadow-sm rounded-2xl ring-1 ring-gray-200/70 sm:p-8 dark:bg-gray-950 dark:ring-gray-800"
                >
                    <div>
                        <label htmlFor="email" className={labelClass}>Your email</label>
                        <input type="email" id="email" name="email" autoComplete="email" placeholder="name@mail.com" required className={fieldClass} />
                    </div>
                    <div>
                        <label htmlFor="subject" className={labelClass}>Subject</label>
                        <input type="text" id="subject" name="subject" placeholder="Let me know how I can help you" required className={fieldClass} />
                    </div>
                    <div>
                        <label htmlFor="message" className={labelClass}>Your message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            required
                            placeholder="Tell me about your project…"
                            className={`${fieldClass} min-h-40 max-h-80`}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg sm:w-auto hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Send message
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact;
