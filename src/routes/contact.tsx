import { createFileRoute } from '@tanstack/react-router'
import ContactPage from '../pages/ContactPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/contact')({
    head: () =>
        buildSeo({
            title: 'Contact | Andri Creative',
            description: 'Have a project in mind or want to collaborate? Get in touch with Andrianto.',
            path: '/contact',
        }),
    component: ContactPage,
})
