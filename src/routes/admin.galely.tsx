import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/galely')({
    beforeLoad: () => {
        throw redirect({ to: '/admin/gallery' })
    },
})
