// Site-wide content. Edit text, links and lists here; components read from this file.

export const profile = {
    name: 'Ali Haider',
    greeting: 'Hi, I am',
    rotatingTitles: ['Web Developer', 'App Developer', 'Shopify Expert', 'Tech Leader'],
    summary:
        'Tech Leader and Shopify Plus Expert with extensive expertise in Web & App Development, passionate about optimizing site speed and boosting conversion rates.',
    resumeUrl: 'https://cdn.shopify.com/s/files/1/0885/5296/4396/files/Ali_Haider_Resume.pdf?v=1722463726',
    heroImage: {
        src: 'https://cdn.shopify.com/s/files/1/0885/5296/4396/files/Main_Image.png?v=1722257303',
        width: 2792,
        height: 2961,
        alt: 'Ali Haider, Shopify Plus Expert',
    },
    logos: {
        // Logo shown on a light background / on a dark background
        light: 'https://cdn.shopify.com/s/files/1/0885/5296/4396/files/LightLogo-NoBG.png?v=1722208512',
        dark: 'https://cdn.shopify.com/s/files/1/0885/5296/4396/files/DarkLogo-NoBG.png?v=1722208511',
    },
    brand: 'HaiderDev™',
};

export const socials = [
    { name: 'GitHub', href: 'https://github.com/Ali-BlueStout', icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ali-haider-455601244/', icon: 'linkedin' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100011025438738', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/haiderminhas77', icon: 'instagram' },
];

export const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Skills', href: '#skills' },
    { label: 'Work', href: '#portfolio' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
];

export const about = {
    heading: 'Shopify stores that load fast and sell more',
    paragraphs: [
        'I’m a Tech Leader and Shopify Plus Expert. I turn designs into fast, fully editable Shopify storefronts and build the custom features and apps that brands need to grow.',
        'Every build is performance-first and easy for your team to manage from the theme editor. The work doesn’t stop at launch either: I keep measuring, tuning speed and improving conversion.',
    ],
    highlights: [
        { icon: 'bolt', title: 'Performance-first', text: 'Core Web Vitals are part of the build, not an afterthought.' },
        { icon: 'pencil', title: 'Editable by your team', text: 'Sections and blocks your marketers can change without a developer.' },
        { icon: 'code', title: 'Clean, maintainable code', text: 'Readable, documented code that is easy to hand over and extend.' },
        { icon: 'chat', title: 'Clear communication', text: 'Regular updates, honest timelines and no surprises.' },
    ],
};

// Skills section.
//   logo:  a Simple Icons slug (https://simpleicons.org), shown on a white tile
//   glyph: short text shown instead when a tool has no logo
export const skillGroups = ['Shopify', 'Frontend', 'Backend & APIs', 'Performance & CRO', 'Tools'];
export const skills = [
    { name: 'Shopify Plus', group: 'Shopify', logo: 'shopify' },
    { name: 'Liquid', group: 'Shopify', glyph: '{{ }}' },
    { name: 'Online Store 2.0', group: 'Shopify', glyph: '2.0' },
    { name: 'Shopify CLI', group: 'Shopify', glyph: '>_' },
    { name: 'Metafields & Metaobjects', group: 'Shopify', glyph: '{ }' },
    { name: 'JavaScript', group: 'Frontend', logo: 'javascript' },
    { name: 'React', group: 'Frontend', logo: 'react' },
    { name: 'Tailwind CSS', group: 'Frontend', logo: 'tailwindcss' },
    { name: 'HTML5', group: 'Frontend', logo: 'html5' },
    { name: 'CSS3', group: 'Frontend', logo: 'css' },
    { name: 'Node.js', group: 'Backend & APIs', logo: 'nodedotjs' },
    { name: 'GraphQL', group: 'Backend & APIs', logo: 'graphql' },
    { name: 'Shopify Admin API', group: 'Backend & APIs', logo: 'shopify' },
    { name: 'Storefront API', group: 'Backend & APIs', logo: 'shopify' },
    { name: 'Core Web Vitals', group: 'Performance & CRO', glyph: 'CWV' },
    { name: 'Lighthouse', group: 'Performance & CRO', logo: 'lighthouse' },
    { name: 'A/B Testing', group: 'Performance & CRO', glyph: 'A/B' },
    { name: 'Google Analytics', group: 'Performance & CRO', logo: 'googleanalytics' },
    { name: 'Git', group: 'Tools', logo: 'git' },
    { name: 'GitHub', group: 'Tools', logo: 'github' },
    { name: 'Figma', group: 'Tools', logo: 'figma' },
    { name: 'VS Code', group: 'Tools', glyph: '</>' },
];

// `icon` must match a key in components/icons/icons.jsx
export const services = [
    {
        icon: 'store',
        title: 'Shopify & Shopify Plus Development',
        description: 'Custom themes, theme rebuilds and migrations built on Online Store 2.0 with fully editable sections.',
    },
    {
        icon: 'code',
        title: 'Custom App Development',
        description: 'Public and private Shopify apps, integrations and checkout extensions tailored to your workflow.',
    },
    {
        icon: 'bolt',
        title: 'Site Speed Optimization',
        description: 'Core Web Vitals audits and fixes: faster LCP, zero layout shift and lighter scripts.',
    },
    {
        icon: 'chart',
        title: 'Conversion Rate Optimization',
        description: 'Data-driven UX improvements and A/B tests that turn more visitors into customers.',
    },
];

export const processSteps = [
    { title: 'Discover', text: 'I learn about your goals, your store, your audience and what success looks like.' },
    { title: 'Plan', text: 'I map the design to sections, settings and a clear scope with milestones.' },
    { title: 'Build', text: 'I write clean, fast, theme-editor-friendly code and share regular previews along the way.' },
    { title: 'Launch & Optimize', text: 'I take the store live safely, then keep improving speed and conversion with real data.' },
];

// Testimonials section is hidden until this list has entries. Example:
// { quote: 'Ali rebuilt our theme…', name: 'Jane Doe', role: 'Founder, Brand' }
export const testimonials = [];

export const faqs = [
    {
        q: 'Do you work with both Shopify and Shopify Plus stores?',
        a: 'Yes. I work on standard Shopify and Shopify Plus stores, from small custom sections to full theme rebuilds.',
    },
    {
        q: 'Can you rebuild or migrate my existing theme?',
        a: 'Yes. I rebuild themes on Online Store 2.0 so every section is editable from the theme editor, while keeping your design and content intact.',
    },
    {
        q: 'Can you make my store faster?',
        a: 'I audit Core Web Vitals, then fix what slows the store down: heavy apps and scripts, unoptimized images and layout shifts.',
    },
    {
        q: 'Do you build custom Shopify apps?',
        a: 'Yes, both private apps for a single store and integrations with the tools your business already uses.',
    },
    {
        q: 'How do I get started?',
        a: 'Book a call in the calendar above, or send a message through the contact form with a short description of your project.',
    },
];

// Meeting booking (Cal.com). Paste your Cal.com link path here, e.g. 'ali-haider/30min'
// for https://cal.com/ali-haider/30min. While empty, the section shows a "message me" fallback.
export const booking = {
    calLink: 'ali-haider-minhas/30min',
    heading: 'Book a call with me',
    text: 'Pick a time that works for you. The calendar shows my real availability in your own timezone.',
    points: [
        'Talk through your store, goals and timeline',
        'Get honest advice on the best next step',
        'Video call link is sent straight to your inbox',
    ],
};

export const contact = {
    heading: 'Let’s work together',
    text: 'Got a technical issue? Want to build a new feature or customize an existing one? Let me know.',
    formAction: 'https://formspree.io/f/mgebjvyk',
};
