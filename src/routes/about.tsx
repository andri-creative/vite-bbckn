import { createFileRoute } from '@tanstack/react-router'
import About from '../pages/About'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/about')({
    head: () =>
        buildSeo({
            title: 'About | Andri Creative',
            description: 'Get to know Andrianto — background, skills, education, publications, and professional experience.',
            path: '/about',
        }),
    component: About,
})
