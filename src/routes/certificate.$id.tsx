import { createFileRoute } from '@tanstack/react-router'
import CertiDetailPage from '../pages/CertiDetailPage'

export const Route = createFileRoute('/certificate/$id')({
    component: function CertificateRouteComponent() {
        const { id } = Route.useParams()
        return <CertiDetailPage slug={id} />
    },
})
