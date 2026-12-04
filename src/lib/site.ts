export const siteOrigin = 'https://www.nirmalchandrasiri.com';
export const siteName = 'Nirmal Chandrasiri';
export const siteTitle = `${siteName} | SaaS Operations Engineer`;
export const siteDescription = 'Explore Nirmal Chandrasiri’s engineering portfolio, from cloud infrastructure and SaaS operations to hands-on projects and articles on automation and observability.';

export const siteShareImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Nirmal Chandrasiri, SaaS Operations Engineer',
};

export const siteOpenGraph = {
  type: 'website' as const,
  title: siteTitle,
  description: siteDescription,
  siteName,
  images: [siteShareImage],
};
