import socialsConfig from './socials.json'

/**
 * Normalizes a WhatsApp phone number to digits-only international format (defaulting leading 0 to 62).
 */
function normalizeWhatsappNumber(raw: string): string {
    const digits = raw.replace(/\D/g, '')
    if (!digits) return ''
    return digits.startsWith('0') ? `62${digits.slice(1)}` : digits
}

/**
 * Builds a wa.me URL with an optional pre-filled message.
 */
function buildWhatsappUrl(rawNumber: string, message?: string): string {
    const normalized = normalizeWhatsappNumber(rawNumber)
    if (!normalized) return ''
    const base = `https://wa.me/${normalized}`
    return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/**
 * Strips whitespace and any leading '@' characters from a social username.
 */
function cleanHandle(handle: string): string {
    return handle.trim().replace(/^@+/, '')
}

const githubUser = cleanHandle(socialsConfig.usernames.github)
const linkedinUser = cleanHandle(socialsConfig.usernames.linkedin)
const instagramUser = cleanHandle(socialsConfig.usernames.instagram)
const tiktokUser = cleanHandle(socialsConfig.usernames.tiktok)
const whatsappNumber = normalizeWhatsappNumber(socialsConfig.whatsapp.number)
const whatsappUrl = buildWhatsappUrl(
    socialsConfig.whatsapp.number,
    socialsConfig.whatsapp.message,
)

export const SITE = {
    name: 'Andri Creative',
    fullName: 'Andrianto',
    role: 'Creative Developer',
    url: 'https://andricreative.vercel.app',
    email: socialsConfig.email,
    location: socialsConfig.location,
    whatsapp: {
        number: whatsappNumber,
        display: socialsConfig.whatsapp.display || socialsConfig.whatsapp.number,
        url: whatsappUrl,
    },
    description:
        'Andri Creative is the portfolio of Andrianto, a creative developer building modern web experiences with React, TypeScript, and thoughtful design.',
    ogImage: '/logo.png',
    socials: {
        github: githubUser ? `https://github.com/${githubUser}` : '',
        linkedin: linkedinUser ? `https://www.linkedin.com/in/${linkedinUser}` : '',
        instagram: instagramUser ? `https://www.instagram.com/${instagramUser}` : '',
        tiktok: tiktokUser ? `https://www.tiktok.com/@${tiktokUser}` : '',
        whatsapp: whatsappUrl,
    },
} as const

export interface SocialLinkItem {
    key: 'github' | 'linkedin' | 'instagram' | 'tiktok' | 'whatsapp'
    label: string
    icon: string
    href: string
}

const RAW_SOCIAL_LINKS: SocialLinkItem[] = [
    { key: 'github', label: 'GitHub', icon: 'ph:github-logo-fill', href: SITE.socials.github },
    { key: 'linkedin', label: 'LinkedIn', icon: 'ph:linkedin-logo-fill', href: SITE.socials.linkedin },
    { key: 'instagram', label: 'Instagram', icon: 'ph:instagram-logo-fill', href: SITE.socials.instagram },
    { key: 'tiktok', label: 'TikTok', icon: 'ph:tiktok-logo-fill', href: SITE.socials.tiktok },
    { key: 'whatsapp', label: 'WhatsApp', icon: 'ph:whatsapp-logo-fill', href: SITE.socials.whatsapp },
]

export const SOCIAL_LINKS: SocialLinkItem[] = RAW_SOCIAL_LINKS.filter((item) => Boolean(item.href))
