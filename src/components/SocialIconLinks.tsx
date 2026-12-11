import type { ComponentType, SVGProps } from 'react'
import { SOCIAL_LINKS, type SocialLinkItem } from '../data/site'
import { GitHub } from './icons/GitHub'
import { LinkedIn } from './icons/LinkedIn'
import { Instagram } from './icons/Instagram'
import { TikTok } from './icons/TikTok'
import { WhatsApp } from './icons/WhatsApp'

const ICON_META: Record<
    SocialLinkItem['key'],
    { Icon: ComponentType<SVGProps<SVGSVGElement>>; hoverClass: string }
> = {
    github: {
        Icon: GitHub,
        hoverClass: 'text-[var(--text-h)] hover:text-[var(--accent)] hover:border-[var(--accent)]',
    },
    linkedin: {
        Icon: LinkedIn,
        hoverClass: 'hover:border-[#0A66C2]/60',
    },
    instagram: {
        Icon: Instagram,
        hoverClass: 'hover:border-pink-500/60',
    },
    tiktok: {
        Icon: TikTok,
        hoverClass: 'text-[var(--text-h)] hover:text-[var(--accent)] hover:border-[var(--accent)]',
    },
    whatsapp: {
        Icon: WhatsApp,
        hoverClass: 'hover:border-[#25D366]/60',
    },
}

interface SocialIconLinksProps {
    buttonSizeClass?: string
    gapClass?: string
}

/**
 * Renders active social profile icon buttons configured in src/data/socials.json.
 */
export default function SocialIconLinks({
    buttonSizeClass = 'w-10 h-10',
    gapClass = 'gap-3',
}: SocialIconLinksProps) {
    return (
        <div className={`flex flex-wrap items-center ${gapClass}`}>
            {SOCIAL_LINKS.map((item) => {
                const { Icon, hoverClass } = ICON_META[item.key]
                return (
                    <a
                        key={item.key}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className={`group ${buttonSizeClass} rounded-xl border border-[var(--border)] flex items-center justify-center bg-[var(--bg)]/40 hover:-translate-y-1 transition-all duration-300 ${hoverClass}`}
                    >
                        <Icon className="w-5 h-5" />
                    </a>
                )
            })}
        </div>
    )
}
