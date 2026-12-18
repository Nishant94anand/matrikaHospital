// Keep legacy route inventory intact for static exports; only About Us navigation
// destinations become section anchors. Other modules retain their normal routes.
export function aboutAnchorHref(href: string): string {
  return href.startsWith('/about/') ? '/about/#' + href.slice('/about/'.length).replace(/\/$/, '') : href;
}
