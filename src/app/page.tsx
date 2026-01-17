import PropertyMap from '@/components/PropertyMap';
import { PropertyListing } from '@/data/property-listing';

// DONE : Add meta data for this page
// Page should serve via SSR
// Do not add "use client" declarative

export const metadata = {
    title: 'Property Discovery Map - Find Your Perfect Property',
    description:
        'Explore properties with our interactive discovery map. Advanced filtering, real-time listings, and comprehensive property details at your fingertips.',
    keywords: 'property map, real estate, property listings, property discovery, interactive map, real estate search, property finder',
    authors: [{ name: 'Property Discovery Map' }],
    robots: 'index, follow',
    icons: {
        icon: '/favicon.ico',
    },
    openGraph: {
        title: 'Property Discovery Map - Find Your Perfect Property',
        description:
            'Explore properties with our interactive discovery map. Advanced filtering, real-time listings, and comprehensive property details.',
        url: 'https://www.propsoch.com',
        siteName: 'Property Discovery Map',
        images: [
            {
                url: 'https://www.propsoch.com/assets/property-map-preview.png',
                width: 1200,
                height: 630,
                alt: 'Property Discovery Map Interface',
            },
        ],
        type: 'website',
        locale: 'en_US',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Property Discovery Map - Interactive Real Estate Search',
        description: 'Find properties effortlessly with our interactive map featuring advanced filters and real-time listings.',
        images: ['https://www.propsoch.com/assets/property-map-twitter.png'],
        site: '@YourPropertyHandle',
    },
    metadataBase: new URL('https://www.propsoch.com'),
    alternates: {
        canonical: '/',
    },
};

// Done: Create a List view for these properties.
// Use your own imagination while designing, please don't copy Propsoch's current UI.
// We don't like it either.
// Add pagination
// You can modify the Property Listing however you want. If you feel like creating an API and implementing pagination via that, totally your call.

export default async function Page() {
    return <PropertyMap propertyListing={PropertyListing} />;
}