import { createFileRoute } from '@tanstack/react-router'
import AlbumPage from '../pages/AlbumPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/album')({
    head: () =>
        buildSeo({
            title: 'Gallery | Andri Creative',
            description: 'A photo gallery of moments, events, and behind-the-scenes documentation.',
            path: '/album',
        }),
    component: AlbumPage,
})
