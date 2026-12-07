import brand from './brand';

export { brand };
const deployDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.RAILWAY_PUBLIC_DOMAIN;
const canonicalUrl = process.env.SITE_ORIGIN || process.env.AMPLIFY_APP_URL
  || (process.env.NETLIFY === 'true' ? process.env.URL : '')
  || (deployDomain ? 'https://' + deployDomain : '');

export const origin = canonicalUrl ? new URL(canonicalUrl).origin : '';
const isPreview = process.env.VERCEL_ENV === 'preview'
  || (process.env.NETLIFY === 'true' && process.env.CONTEXT !== 'production')
  || Boolean(process.env.AWS_PULL_REQUEST_ID);
export const canIndex = process.env.SITE_PUBLIC_INDEX === '1'
  || (process.env.SITE_PUBLIC_INDEX !== '0' && !isPreview);

export function phoneLink(number) {
  return 'tel:' + number.replace(/\s/g, '');
}

export function mapLink(query) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
}

const address = (streetAddress, addressLocality) => ({
  '@type': 'PostalAddress',
  streetAddress,
  addressLocality,
  addressRegion: 'Ouest',
  addressCountry: 'HT',
});

export function businessSchema() {
  const organization = {
    '@type': 'Organization',
    '@id': origin + '/#organisation',
    name: brand.name,
    url: origin + '/',
    logo: origin + '/visuels/logo.webp',
    description: brand.description,
  };
  if ('branches' in brand) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { ...organization, email: brand.email },
        ...brand.branches.map(branch => ({
          '@type': 'MedicalClinic',
          '@id': origin + '/#' + branch.id,
          name: brand.name + ' – ' + branch.name,
          url: origin + '/#' + branch.id,
          parentOrganization: { '@id': organization['@id'] },
          telephone: branch.phone,
          address: address(branch.street, branch.locality),
          medicalSpecialty: 'https://schema.org/Ophthalmologic',
        })),
      ],
    };
  }
  return {
    '@context': 'https://schema.org',
    ...organization,
    address: address(brand.location.street + ', Delmas 60', brand.location.locality),
    telephone: brand.location.phones[0],
    areaServed: { '@type': 'Country', name: 'Haïti' },
  };
}
