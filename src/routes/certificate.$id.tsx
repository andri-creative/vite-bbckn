import { createFileRoute } from '@tanstack/react-router'
import CertiDetailPage from '../pages/CertiDetailPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/certificate/$id')({
    head: ({ params }) =>
        buildSeo({
            title: `Certificate: ${params.id} | Andri Creative`,
            description: `Certificate and credential details for ${params.id}.`,
            path: `/certificate/${params.id}`,
            type: 'article',
        }),
    component: function CertificateRouteComponent() {
        const { id } = Route.useParams()
        return <CertiDetailPage slug={id} />
    },
})
