import { Icon } from '@iconify/react'

type LegalSectionProps = {
    id: string
    index: number
    title: string
    children: React.ReactNode
}

export default function LegalSection({ id, index, title, children }: LegalSectionProps) {
    return (
        <section id={id} className="legal-section">
            <h2 className="legal-section-heading">
                <span className="legal-section-index">{String(index).padStart(2, '0')}</span>
                <span className="legal-section-title">{title}</span>
                <a href={`#${id}`} className="legal-anchor" aria-label={`Direct link to ${title}`}>
                    <Icon icon="ph:link-simple" />
                </a>
            </h2>
            {children}
        </section>
    )
}
