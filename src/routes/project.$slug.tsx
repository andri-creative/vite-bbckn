import { createFileRoute } from '@tanstack/react-router'
import ProjectDetailPage from '../pages/ProjectDetailPage'
import { buildSeo } from '../lib/seo'

export const Route = createFileRoute('/project/$slug')({
    head: ({ params }) =>
        buildSeo({
            title: `Project: ${params.slug} | Andri Creative`,
            description: `Project case study and details for ${params.slug}.`,
            path: `/project/${params.slug}`,
            type: 'article',
        }),
    component: ProjectRoute,
})

function ProjectRoute() {
    const { slug } = Route.useParams()
    return <ProjectDetailPage slug={slug} />
}

