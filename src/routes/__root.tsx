import { createRootRoute } from '@tanstack/react-router'
import MainLayout from '../layouts/MainLayout'
import NotFound from '../components/system/NotFound'
import ErrorState from '../components/system/ErrorState'
import { SITE } from '../data/site'

export const Route = createRootRoute({
    component: MainLayout,
    notFoundComponent: NotFound,
    errorComponent: ErrorState,
    head: () => ({
        meta: [
            { title: `${SITE.name} | ${SITE.role}` },
            { name: 'description', content: SITE.description },
            { name: 'theme-color', content: '#03080c' },
            { property: 'og:site_name', content: SITE.name },
            { property: 'og:type', content: 'website' },
            { property: 'og:title', content: `${SITE.name} | ${SITE.role}` },
            { property: 'og:description', content: SITE.description },
            { property: 'og:image', content: `${SITE.url}${SITE.ogImage}` },
            { name: 'twitter:card', content: 'summary_large_image' },
            {
                'script:ld+json': {
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    name: SITE.fullName,
                    url: SITE.url,
                    jobTitle: SITE.role,
                    email: SITE.email,
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: SITE.location,
                    },
                    sameAs: [
                        SITE.socials.github,
                        SITE.socials.linkedin,
                        SITE.socials.instagram,
                        SITE.socials.tiktok,
                    ].filter(Boolean),
                },
            },
        ],
    }),
})
