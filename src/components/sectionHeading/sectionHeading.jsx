function SectionHeading({ id, eyebrow, title, text, align = 'center', className = '' }) {
    const alignClass = align === 'left' ? 'text-left' : 'mx-auto text-center';
    return (
        <div className={`max-w-2xl mb-14 ${alignClass} ${className}`}>
            <p className="mb-3 text-sm font-semibold tracking-widest text-blue-700 uppercase dark:text-blue-400">{eyebrow}</p>
            <h2 id={id} className="text-3xl font-bold tracking-tight text-gray-900 text-balance sm:text-4xl md:text-[2.75rem] md:leading-tight dark:text-white">
                {title}
            </h2>
            {text && <p className="mt-4 text-base text-gray-600 text-pretty sm:text-lg dark:text-gray-400">{text}</p>}
        </div>
    );
}

export default SectionHeading;
