import { canIndex, origin } from './site';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', ...(canIndex ? { allow: '/' } : { disallow: '/' }) },
    ...(origin && canIndex ? { sitemap: origin + '/sitemap.xml' } : {}),
  };
}
