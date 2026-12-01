import type { Metadata } from 'next';
import { HOME_DESCRIPTION, OG_IMAGE, SITE_URL } from './seo';

export const portfolioMetadata = (title: string, description: string, path?: string, imageUrl?: string): Metadata => {
  const pageTitle = title === 'Home' ? 'nekowawolf - Portfolio' : `nekowawolf | ${title}`;
  const pageDescription = description.replace(/\s+/g, ' ').trim().slice(0, 160) || HOME_DESCRIPTION;
  const image = imageUrl?.trim().replace(/^`+|`+$/g, '').trim() || OG_IMAGE;
  const url = path ? `${SITE_URL}${path}` : undefined;

  return {
    title: pageTitle,
    description: pageDescription,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      ...(url && { url }),
      title: pageTitle,
      description: pageDescription,
      siteName: 'nekowawolf - Portfolio',
      images: [{ url: image, alt: pageTitle }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
  };
};