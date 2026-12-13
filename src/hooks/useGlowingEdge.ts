import type { PointerEvent, CSSProperties } from 'react'

/**
 * Updates --pointer-deg and --pointer-d CSS variables on a card element from pointer coordinates.
 */
export function updateGlowingEdge(el: HTMLElement, clientX: number, clientY: number): void {
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = clientX - rect.left
    const y = clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = x - cx
    const dy = y - cy

    const kx = dx !== 0 ? cx / Math.abs(dx) : Infinity
    const ky = dy !== 0 ? cy / Math.abs(dy) : Infinity
    const edge = Math.min(Math.max((1 / Math.min(kx, ky)) * 100, 0), 100)

    let angle = 0
    if (dx !== 0 || dy !== 0) {
        angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90
        if (angle < 0) angle += 360
    }

    el.style.setProperty('--pointer-deg', `${angle.toFixed(2)}deg`)
    el.style.setProperty('--pointer-d', `${edge.toFixed(2)}`)
}

/**
 * Resets the magnetic edge intensity when the pointer leaves the card.
 */
export function clearGlowingEdge(el: HTMLElement): void {
    el.style.setProperty('--pointer-d', '0')
}

export interface GlowingEdgeProps {
    onPointerMove: (e: PointerEvent<HTMLElement>) => void
    onPointerLeave: (e: PointerEvent<HTMLElement>) => void
    style: CSSProperties
}

/**
 * Returns pointer handlers and CSS custom property style for any .glow-edge-host element.
 */
export function getGlowingEdgeProps(
    edgeColor = 'var(--accent)',
    extraStyle?: CSSProperties,
): GlowingEdgeProps {
    return {
        onPointerMove: (e) => updateGlowingEdge(e.currentTarget, e.clientX, e.clientY),
        onPointerLeave: (e) => clearGlowingEdge(e.currentTarget),
        style: {
            ...extraStyle,
            '--edge-color': edgeColor,
        } as CSSProperties,
    }
}
