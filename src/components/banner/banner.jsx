function Banner() {
    return (
       <>
            <section className="bg-white transition-all duration-200 dark:bg-gray-900">
                <div className="grid container lg:pt-2 px-8 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 pb-0 lg:pb-0 lg:grid-cols-12">
                    <div className="mr-auto place-self-center lg:col-span-7">
                        <pre className="dark:text-white text-sm text-black">Hi, my name is</pre>
                        <h1
                            className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-8xl dark:text-white main-title-text relative">Ali Haider</h1>
                        <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-5xl dark:text-white">Top rated <span className="px-2 text-white secondary-title-text bg-blue-700 rounded-md">Web Developer</span></h1>
                        <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">From
                            checkout to global sales tax compliance, companies around the world use Flowbite to simplify their
                            payment stack.</p>
                        <a href="https://www.linkedin.com/in/ali-haider-455601244/" target="blank"
                            className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900">
                            LinkedIn
                            <svg className="w-5 h-5 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd"
                                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                    clipRule="evenodd"></path>
                            </svg>
                        </a>
                        <a href="https://www.example.com/"
                            className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-center text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                            See Resume
                        </a>
                    </div>
                    <div className="lg:mt-0 lg:col-span-5 lg:flex">
                        <img src={'https://cdn.shopify.com/s/files/1/0885/5296/4396/files/Main_Image.png?v=1722257303'} alt="Logo" />
                    </div>
                </div>
            </section>
       </>
    );
}

export default Banner;
