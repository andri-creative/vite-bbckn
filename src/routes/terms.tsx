import { createFileRoute } from '@tanstack/react-router'
import TermsPage from '../pages/TermsPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/terms')({
    head: () =>
        buildSeo({
            title: 'Terms of Service | Andri Creative',
            description: 'The terms that govern your access to and use of the Andri Creative website.',
            path: '/terms',
        }),
    component: TermsPage,
})
