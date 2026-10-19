import { SITE } from '../data/site'

type SeoOptions = {
    title: string
    description: string
    path: string
    image?: string
    type?: 'website' | 'article' | 'profile'
    noIndex?: boolean
}

export function buildSeo({
    title,
    description,
    path,
    image = SITE.ogImage,
    type = 'website',
    noIndex = false,
}: SeoOptions) {
    const canonical = `${SITE.url}${path === '/' ? '' : path}`
    const ogImage = image.startsWith('http') ? image : `${SITE.url}${image}`

    return {
        meta: [
            { title },
            { name: 'description', content: description },
            { name: 'author', content: SITE.fullName },
            { name: 'robots', content: noIndex ? 'noindex, nofollow' : 'index, follow' },
            { property: 'og:type', content: type },
            { property: 'og:site_name', content: SITE.name },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:url', content: canonical },
            { property: 'og:image', content: ogImage },
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:title', content: title },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: ogImage },
        ],
        links: [{ rel: 'canonical', href: canonical }],
    }
}
