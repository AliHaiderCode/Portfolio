// Portfolio projects. To add a project, copy one object and edit it.
// Order matters: projects are shown in the order listed here.
//
// Fields:
//   title       (required) Project / brand name
//   url         (required) Live site link
//   category    (required) Filter tabs are created automatically from these values
//   preview     (optional) Screenshot file name in src/assets/projects/ (without .jpg).
//                          Run `npm run previews` to capture screenshots of the live sites.
//                          Projects that have a screenshot are listed first automatically.
//   image       (optional) Any other screenshot URL instead of `preview` (Shopify CDN URLs are resized).
//                          Without a screenshot, a branded placeholder with the first letter is shown.
//   description (optional) One or two lines about what you did
//   tags        (optional) e.g. ['Shopify Plus', 'Custom Sections']; also used by search
//   featured    (optional) true = shown as the big card first. Defaults to the first project.
//
// Template:
// {
//     title: '',
//     url: 'https://',
//     category: 'Fashion & Apparel',
//     preview: '<name>',
//     description: '',
//     tags: [],
// },

const list = [
    {
        title: 'Girlfriend Collective',
        featured: true,
        url: 'https://girlfriend.com',
        preview: 'girlfriend',
        category: 'Fashion & Apparel',
    },
    {
        title: 'HAMMITT',
        url: 'https://www.hammitt.com',
        preview: 'hammitt',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Skratch Labs',
        url: 'https://www.skratchlabs.com',
        preview: 'skratch-labs',
        category: 'Health & Wellness',
    },
    {
        title: 'Zildjian',
        url: 'https://zildjian.com',
        preview: 'zildjian',
        category: 'Music',
    },
    {
        title: 'CHEF iQ',
        url: 'https://chefiq.com',
        preview: 'chef-iq',
        category: 'Home & Living',
    },
    {
        title: 'Beachwaver',
        url: 'https://beachwaver.com',
        preview: 'beachwaver',
        category: 'Beauty',
    },
    {
        title: 'HigherDOSE',
        url: 'https://higherdose.com',
        preview: 'higherdose',
        category: 'Health & Wellness',
    },
    {
        title: 'Vic Firth',
        url: 'https://vicfirth.com',
        preview: 'vic-firth',
        category: 'Music',
    },
    {
        title: 'Malbon Golf',
        url: 'https://malbon.com',
        preview: 'malbon',
        category: 'Sports & Outdoors',
    },
    {
        title: 'Rishi Tea & Botanicals',
        url: 'https://www.rishi-tea.com',
        preview: 'rishi-tea',
        category: 'Food & Drink',
    },
    {
        title: 'Unclaimed Baggage',
        url: 'https://www.unclaimedbaggage.com',
        preview: 'unclaimed-baggage',
        category: 'Lifestyle',
    },
    {
        title: 'Case-Mate',
        url: 'https://case-mate.com',
        preview: 'case-mate',
        category: 'Lifestyle',
    },
    {
        title: 'MyMedic',
        url: 'https://mymedic.com',
        preview: 'mymedic',
        category: 'Health & Wellness',
    },
    {
        title: 'Zee.Dog',
        url: 'https://www.zeedog.com',
        preview: 'zee-dog',
        category: 'Pets',
    },
    {
        title: 'The Republic of Tea',
        url: 'https://www.republicoftea.com',
        preview: 'republic-of-tea',
        category: 'Food & Drink',
    },
    {
        title: 'ChocZero',
        url: 'https://www.choczero.com',
        preview: 'choczero',
        category: 'Food & Drink',
    },
    {
        title: 'Legends',
        url: 'https://www.legends.com',
        preview: 'legends',
        category: 'Fashion & Apparel',
    },
    {
        title: 'State Bicycle Co.',
        url: 'https://www.statebicycle.com',
        preview: 'state-bicycle',
        category: 'Sports & Outdoors',
    },
    {
        title: 'Seeking Health',
        url: 'https://seekinghealth.com',
        preview: 'seeking-health',
        category: 'Health & Wellness',
    },
    {
        title: 'The Detox Market',
        url: 'https://www.thedetoxmarket.com',
        preview: 'the-detox-market',
        category: 'Beauty',
    },
    {
        title: 'Jolyn',
        url: 'https://jolyn.com',
        preview: 'jolyn',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Voluspa',
        url: 'https://voluspa.com',
        preview: 'voluspa',
        category: 'Home & Living',
    },
    {
        title: 'Mephisto',
        url: 'https://mephistousa.com',
        preview: 'mephisto',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Taos Footwear',
        url: 'https://taosfootwear.com',
        preview: 'taos-footwear',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Supergut',
        url: 'https://supergut.com',
        preview: 'supergut',
        category: 'Health & Wellness',
    },
    {
        title: 'Pendulum',
        url: 'https://pendulumlife.com',
        preview: 'pendulum',
        category: 'Health & Wellness',
    },
    {
        title: 'Axe & Sledge',
        url: 'https://axeandsledge.com',
        preview: 'axe-and-sledge',
        category: 'Health & Wellness',
    },
    {
        title: 'JD Sports Canada',
        url: 'https://jdsports.ca',
        preview: 'jd-sports-canada',
        category: 'Fashion & Apparel',
    },
    {
        title: 'size? Canada',
        url: 'https://size.ca',
        preview: 'size-canada',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Deadstock',
        url: 'https://deadstock.ca',
        preview: 'deadstock',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Roam Luggage',
        url: 'https://www.roamluggage.com',
        preview: 'roam-luggage',
        category: 'Lifestyle',
    },
    {
        title: 'Dutch',
        url: 'https://www.dutch.com',
        preview: 'dutch',
        category: 'Pets',
    },
    {
        title: 'Catalyst Pet',
        url: 'https://catalystpet.com',
        preview: 'catalyst-pet',
        category: 'Pets',
    },
    {
        title: 'Knifewear',
        url: 'https://knifewear.com',
        preview: 'knifewear',
        category: 'Home & Living',
    },
    {
        title: 'Dr. Vegan',
        url: 'https://drv.co',
        preview: 'dr-vegan',
        category: 'Health & Wellness',
    },
    {
        title: 'Conscious Items',
        url: 'https://consciousitems.com',
        preview: 'conscious-items',
        category: 'Lifestyle',
    },
    {
        title: 'She\'s Birdie',
        url: 'https://www.shesbirdie.com',
        preview: 'shes-birdie',
        category: 'Lifestyle',
    },
    {
        title: 'Manly Man Co.',
        url: 'https://manlymanco.com',
        preview: 'manly-man-co',
        category: 'Lifestyle',
    },
    {
        title: 'Silver Fern Brand',
        url: 'https://www.silverfernbrand.com',
        preview: 'silver-fern-brand',
        category: 'Health & Wellness',
    },
    {
        title: 'Om Mushroom Superfood',
        url: 'https://ommushrooms.com',
        preview: 'om-mushroom',
        category: 'Health & Wellness',
    },
    {
        title: 'Mushroom Matrix',
        url: 'https://mushroommatrix.com',
        preview: 'mushroom-matrix',
        category: 'Health & Wellness',
    },
    {
        title: 'Sun Home Saunas',
        url: 'https://sunhomesaunas.com',
        preview: 'sun-home-saunas',
        category: 'Health & Wellness',
    },
    {
        title: 'Heybud',
        url: 'https://heybudskincare.com',
        preview: 'heybud',
        category: 'Beauty',
    },
    {
        title: 'FarmHouse Fresh',
        url: 'https://farmhousefreshgoods.com',
        preview: 'farmhouse-fresh',
        category: 'Beauty',
    },
    {
        title: 'Active Skin Repair',
        url: 'https://activeskinrepair.com',
        preview: 'active-skin-repair',
        category: 'Health & Wellness',
    },
    {
        title: 'DoubleWood Supplements',
        url: 'https://doublewoodsupplements.com',
        preview: 'doublewood',
        category: 'Health & Wellness',
    },
    {
        title: 'Tailwind Nutrition',
        url: 'https://tailwindnutrition.com',
        preview: 'tailwind-nutrition',
        category: 'Health & Wellness',
    },
    {
        title: 'Kyoord',
        url: 'https://kyoord.com',
        preview: 'kyoord',
        category: 'Food & Drink',
    },
    {
        title: 'Upton Tea Imports',
        url: 'https://www.uptontea.com',
        preview: 'upton-tea',
        category: 'Food & Drink',
    },
    {
        title: 'Florida Premium Beef',
        url: 'https://floridapremiumbeef.com',
        preview: 'florida-premium-beef',
        category: 'Food & Drink',
    },
    {
        title: 'Legacy Food Storage',
        url: 'https://www.legacyfoodstorage.com',
        preview: 'legacy-food-storage',
        category: 'Food & Drink',
    },
    {
        title: 'All American Roughneck',
        url: 'https://allamericanroughneck.com',
        preview: 'all-american-roughneck',
        category: 'Fashion & Apparel',
    },
    {
        title: 'In Print We Trust',
        url: 'https://inprintwetrust.co',
        preview: 'in-print-we-trust',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Y.Chroma',
        url: 'https://www.ychroma.com',
        preview: 'ychroma',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Lane 201',
        url: 'https://lane201.com',
        preview: 'lane-201',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Mantra Jewelry',
        url: 'https://www.mantrabrand.com',
        preview: 'mantra',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Lux Unfiltered',
        url: 'https://luxunfiltered.com',
        preview: 'lux-unfiltered',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Consuela',
        url: 'https://consuelastyle.com',
        preview: 'consuela',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Barton Watch Bands',
        url: 'https://www.bartonwatchbands.com',
        preview: 'barton-watch-bands',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Ria Eyewear',
        url: 'https://riaeyewear.com',
        preview: 'ria-eyewear',
        category: 'Fashion & Apparel',
    },
    {
        title: 'Roshambo Eyewear',
        url: 'https://www.roshambo.com',
        preview: 'roshambo',
        category: 'Fashion & Apparel',
    },
    {
        title: 'BlackStrap',
        url: 'https://blackstrap.com',
        preview: 'blackstrap',
        category: 'Sports & Outdoors',
    },
    {
        title: 'Run In Rabbit',
        url: 'https://www.runinrabbit.com',
        preview: 'run-in-rabbit',
        category: 'Sports & Outdoors',
    },
    {
        title: 'Malbon Buckets Club',
        url: 'https://bucketsclub.com',
        preview: 'buckets-club',
        category: 'Sports & Outdoors',
    },
    {
        title: 'SmartTools',
        url: 'https://www.smarttoolsplus.com',
        preview: 'smarttools',
        category: 'Sports & Outdoors',
    },
    {
        title: 'Customized Wear',
        url: 'https://customizedwear.com',
        preview: 'customized-wear',
        category: 'Industrial & B2B',
    },
    {
        title: 'Cap Wholesalers',
        url: 'https://capwholesalers.com',
        preview: 'cap-wholesalers',
        category: 'Industrial & B2B',
    },
    {
        title: 'Gamut Packaging',
        url: 'https://gamutpackaging.com',
        preview: 'gamut-packaging',
        category: 'Industrial & B2B',
    },
    {
        title: 'CamLock Direct',
        url: 'https://camlockdirect.com',
        preview: 'camlock-direct',
        category: 'Industrial & B2B',
    },
    {
        title: 'FireHose Direct',
        url: 'https://firehosedirect.com',
        preview: 'firehose-direct',
        category: 'Industrial & B2B',
    },
    {
        title: 'FOTILE',
        url: 'https://fotileus.com',
        preview: 'fotile',
        category: 'Home & Living',
    },
    {
        title: 'Grain Wood Furniture',
        url: 'https://grainwoodfurniture.com',
        preview: 'grain-wood-furniture',
        category: 'Home & Living',
    },
    {
        title: 'Create Room',
        url: 'https://www.createroom.com',
        preview: 'create-room',
        category: 'Home & Living',
    },
    {
        title: 'Home Wet Bar',
        url: 'https://www.homewetbar.com',
        preview: 'home-wet-bar',
        category: 'Home & Living',
    },
    {
        title: 'Vitrazza',
        url: 'https://www.vitrazza.com',
        preview: 'vitrazza',
        category: 'Home & Living',
    },
    {
        title: 'Posterjack',
        url: 'https://posterjack.com',
        preview: 'posterjack',
        category: 'Home & Living',
    },
    {
        title: 'Aquablu Mosaics',
        url: 'https://www.aquablumosaics.com',
        preview: 'aquablu-mosaics',
        category: 'Home & Living',
    },
    {
        title: 'ESP Water Products',
        url: 'https://espwaterproducts.com',
        preview: 'esp-water-products',
        category: 'Home & Living',
    },
    {
        title: 'Keepsake Quilting',
        url: 'https://www.keepsakequilting.com',
        preview: 'keepsake-quilting',
        category: 'Home & Living',
    },
    {
        title: 'OrnamentallyYou',
        url: 'https://ornamentallyyou.com',
        preview: 'ornamentally-you',
        category: 'Home & Living',
    },
];

// Every .jpg in src/assets/projects/, keyed by file name (webpack bundles them with hashed URLs).
const previewFiles = require.context('../assets/projects', false, /\.jpg$/);
const previews = Object.fromEntries(previewFiles.keys().map((key) => [key.replace(/^\.\/|\.jpg$/g, ''), previewFiles(key)]));

const projects = list.map((project) => ({ ...project, image: project.image || previews[project.preview] }));

// Projects with a screenshot first; otherwise keep the order above.
const sorted = [...projects.filter((p) => p.image), ...projects.filter((p) => !p.image)];

export default sorted;
