import { Icon } from '@iconify/react'

type LegalCalloutProps = {
    variant?: 'note' | 'important'
    title?: string
    children: React.ReactNode
}

export default function LegalCallout({ variant = 'note', title, children }: LegalCalloutProps) {
    const icon = variant === 'important' ? 'ph:warning-diamond-duotone' : 'ph:info-duotone'
    const label = title ?? (variant === 'important' ? 'Important' : 'Note')

    return (
        <div className={`legal-callout legal-callout-${variant}`}>
            <div className="legal-callout-icon">
                <Icon icon={icon} />
            </div>
            <div className="legal-callout-body">
                <span className="legal-callout-label">{label}</span>
                <div className="legal-callout-text">{children}</div>
            </div>
        </div>
    )
}
