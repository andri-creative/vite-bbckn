import { createFileRoute } from '@tanstack/react-router'
import Home from '../pages/Home'
import { buildSeo } from '../lib/seo'
import { SITE } from '../data/site'

export const Route = createFileRoute('/')({
  head: () =>
    buildSeo({
      title: `${SITE.name} | ${SITE.role}`,
      description: SITE.description,
      path: '/',
    }),
  component: Home,
})
