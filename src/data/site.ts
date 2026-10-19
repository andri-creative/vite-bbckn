export const SITE = {
    name: 'Andri Creative',
    fullName: 'Andrianto',
    role: 'Creative Developer',
    url: 'https://andricreative.vercel.app',
    email: 'andri.dev.code@gmail.com',
    location: 'Jakarta, Indonesia',
    description:
        'Andri Creative is the portfolio of Andrianto, a creative developer building modern web experiences with React, TypeScript, and thoughtful design.',
    ogImage: '/logo.png',
    socials: {
        github: 'https://github.com/andri-creative',
        linkedin: 'https://www.linkedin.com/in/andri-creative',
        instagram: 'https://www.instagram.com/andri.creative',
    },
} as const

export const SOCIAL_LINKS = [
    { label: 'GitHub', icon: 'ph:github-logo-fill', href: SITE.socials.github },
    { label: 'LinkedIn', icon: 'ph:linkedin-logo-fill', href: SITE.socials.linkedin },
    { label: 'Instagram', icon: 'ph:instagram-logo-fill', href: SITE.socials.instagram },
] as const
