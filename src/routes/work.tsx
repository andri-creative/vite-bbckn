import { createFileRoute } from '@tanstack/react-router'
import WorkPage from '../pages/WorkPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/work')({
    head: () =>
        buildSeo({
            title: 'Projects | Andri Creative',
            description: 'A curated selection of projects across web development, UI engineering, and creative technology.',
            path: '/work',
        }),
    component: WorkPage,
})
