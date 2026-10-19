import { createFileRoute } from '@tanstack/react-router'
import CertificatesPage from '../pages/CertificatesPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/certificates')({
    head: () =>
        buildSeo({
            title: 'Achievements | Andri Creative',
            description: 'Certificates, credentials, and professional achievements earned by Andrianto.',
            path: '/certificates',
        }),
    component: CertificatesPage,
})
