import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { getGlowingEdgeProps } from '@/hooks/useGlowingEdge'

/**
 * Renders the conic-gradient border and halo overlay layers inside a .glow-edge-host card.
 */
export function GlowingEdgeLayers() {
    return (
        <>
            <span aria-hidden="true" className="glow-edge-border" />
            <span aria-hidden="true" className="glow-edge-halo" />
        </>
    )
}

interface GlowingEdgeCardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode
    edgeColor?: string
    className?: string
    style?: CSSProperties
}

/**
 * Convenience container that wraps card content with magnetic Glowing Edge border animation.
 */
export function GlowingEdgeCard({
    children,
    edgeColor = 'var(--accent)',
    className = '',
    style,
    onPointerMove,
    onPointerLeave,
    ...rest
}: GlowingEdgeCardProps) {
    const edgeProps = getGlowingEdgeProps(edgeColor, style)

    return (
        <div
            {...rest}
            className={`glow-edge-host relative ${className}`}
            style={edgeProps.style}
            onPointerMove={(e) => {
                edgeProps.onPointerMove(e)
                onPointerMove?.(e)
            }}
            onPointerLeave={(e) => {
                edgeProps.onPointerLeave(e)
                onPointerLeave?.(e)
            }}
        >
            <GlowingEdgeLayers />
            {children}
        </div>
    )
}
