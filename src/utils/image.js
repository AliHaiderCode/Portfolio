// Shopify CDN resizes images via the `width` query param. Other URLs are returned unchanged.
const isShopifyCdn = (url) => url.includes('cdn.shopify.com');

export function cdnUrl(url, width) {
    if (!isShopifyCdn(url)) return url;
    const u = new URL(url);
    u.searchParams.set('width', width);
    return u.toString();
}

export function cdnSrcSet(url, widths) {
    if (!isShopifyCdn(url)) return undefined;
    return widths.map((w) => `${cdnUrl(url, w)} ${w}w`).join(', ');
}
