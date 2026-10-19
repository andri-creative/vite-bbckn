import { createFileRoute } from '@tanstack/react-router'
import PrivacyPage from '../pages/PrivacyPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/privacy')({
    head: () =>
        buildSeo({
            title: 'Privacy Policy | Andri Creative',
            description: 'How Andri Creative collects, uses, stores, and protects your personal information.',
            path: '/privacy',
        }),
    component: PrivacyPage,
})
