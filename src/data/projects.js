// Portfolio projects. To add a project, copy one object and edit it.
// Order matters: projects are shown in the order listed here.
//
// Fields:
//   title       (required) Project / brand name
//   url         (required) Live site link
//   category    (required) Filter tabs are created automatically from these values,
//                          e.g. 'Theme Rebuild', 'Custom App', 'Speed Optimization', 'CRO'
//   image       (optional) Screenshot URL. Shopify CDN URLs are resized automatically.
//                          Without one, a branded placeholder with the first letter is shown.
//   description (optional) One or two lines about what you did
//   tags        (optional) e.g. ['Shopify Plus', 'Custom Sections']; also used by search
//   featured    (optional) true = shown as the big card first. Defaults to the first project.
//
// Template:
// {
//     title: '',
//     url: 'https://',
//     category: 'Theme Rebuild',
//     image: '',
//     description: '',
//     tags: [],
// },

const projects = [
    {
        title: 'MoxieLash®',
        url: 'https://www.moxielash.com',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Moxielash.png?v=1726871621',
        category: 'Theme Rebuild',
    },
    {
        title: 'House of Noori',
        url: 'https://houseofnoori.com',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Hosue_Of_Noori.png?v=1726872167',
        category: 'Theme Rebuild',
    },
    {
        title: 'Pinesmax®',
        url: 'https://www.pinesmax.com',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Pinexmax.png?v=1726872803',
        category: 'Theme Rebuild',
    },
    {
        title: 'Fruily®',
        url: 'https://fruily.com',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Fruily.png?v=1726873368',
        category: 'Theme Rebuild',
    },
    {
        title: 'Vapehub™',
        url: 'https://vapehub.co',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Vapehub.png?v=1726873972',
        category: 'Theme Rebuild',
    },
    {
        title: 'Immunocine',
        url: 'https://immunocine.com',
        image: 'https://cdn.shopify.com/s/files/1/0712/9635/2480/files/Immunicine.png?v=1726874538',
        category: 'Theme Rebuild',
    },
];

export default projects;
