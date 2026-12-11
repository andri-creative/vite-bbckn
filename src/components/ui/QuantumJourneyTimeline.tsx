import { Icon } from '@iconify/react'
import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface QuantumMilestoneItem {
    id: string | number
    icon?: string
    active?: boolean
}

interface QuantumJourneyTimelineProps<T extends QuantumMilestoneItem> {
    items: T[]
    renderCard: (item: T, index: number, isEven: boolean) => ReactNode
    className?: string
}

interface SvgMetrics {
    height: number
    desktopPath: string
    mobilePath: string
}

/**
 * Builds a C1-continuous serpentine cubic Bezier path passing through each milestone center.
 */
function buildSerpentinePath(dotYs: number[], totalHeight: number): string {
    if (totalHeight <= 0 || dotYs.length === 0) return ''

    const centerX = 100
    const segments: string[] = [`M ${centerX} 0`]
    const firstY = dotYs[0]

    if (firstY > 0) {
        segments.push(`L ${centerX} ${firstY}`)
    }

    for (let i = 0; i < dotYs.length - 1; i++) {
        const yA = dotYs[i]
        const yB = dotYs[i + 1]
        const midY = (yA + yB) / 2
        const swingX = i % 2 === 0 ? 30 : 170
        const dy1 = midY - yA
        const dy2 = yB - midY

        segments.push(
            `C ${centerX} ${yA + dy1 * 0.55}, ${swingX} ${yA + dy1 * 0.45}, ${swingX} ${midY}`,
        )
        segments.push(
            `C ${swingX} ${midY + dy2 * 0.55}, ${centerX} ${midY + dy2 * 0.45}, ${centerX} ${yB}`,
        )
    }

    const lastY = dotYs[dotYs.length - 1]
    if (totalHeight > lastY) {
        segments.push(`L ${centerX} ${totalHeight}`)
    }

    return segments.join(' ')
}

interface MilestoneRowProps<T extends QuantumMilestoneItem> {
    item: T
    index: number
    renderCard: (item: T, index: number, isEven: boolean) => ReactNode
}

function MilestoneRow<T extends QuantumMilestoneItem>({
    item,
    index,
    renderCard,
}: MilestoneRowProps<T>) {
    const rowRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(rowRef, { amount: 0.35 })
    const isEven = index % 2 === 0

    return (
        <div
            ref={rowRef}
            className={`relative flex gap-5 md:gap-0 md:items-start ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
        >
            {/* Milestone Dot / Icon Badge */}
            <div
                data-quantum-dot
                className={`absolute left-[18px] md:left-1/2 -translate-x-1/2 top-4 z-10 w-10 h-10 md:w-11 md:h-11 rounded-2xl flex items-center justify-center border-2 shrink-0 transition-all duration-500 ${
                    isInView
                        ? 'scale-100 opacity-100 border-[var(--accent-gold)] bg-[var(--bg)]'
                        : 'scale-[0.85] opacity-60 border-[var(--border)] bg-[var(--bg)]'
                }`}
                style={{
                    boxShadow: isInView ? '0 0 18px var(--accent-gold-glow)' : 'none',
                }}
            >
                {item.active && (
                    <span className="absolute inset-0 rounded-2xl bg-emerald-500/20 animate-ping pointer-events-none" />
                )}
                <Icon
                    icon={item.icon || 'ph:briefcase-bold'}
                    className="w-4 h-4 md:w-5 md:h-5 transition-colors duration-300"
                    style={{
                        color: isInView
                            ? 'var(--accent-gold)'
                            : item.active
                              ? 'var(--accent)'
                              : 'var(--text)',
                    }}
                />
            </div>

            {/* Card Column */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.32) }}
                className={`ml-12 md:ml-0 w-full md:w-[calc(50%-3.25rem)] ${
                    isEven ? 'md:pr-4' : 'md:pl-4'
                }`}
            >
                {renderCard(item, index, isEven)}
            </motion.div>

            {/* Alternating Empty Spacer (Desktop) */}
            <div className="hidden md:block md:w-[calc(50%-3.25rem)]" />
        </div>
    )
}

/**
 * Interactive scroll-drawn S-curve timeline inspired by the Quantum Path design.
 */
export default function QuantumJourneyTimeline<T extends QuantumMilestoneItem>({
    items,
    renderCard,
    className = '',
}: QuantumJourneyTimelineProps<T>) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [svgMetrics, setSvgMetrics] = useState<SvgMetrics>({
        height: 0,
        desktopPath: '',
        mobilePath: '',
    })

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start 75%', 'end 65%'],
    })
    const pathLength = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        restDelta: 0.001,
    })

    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const measure = () => {
            const containerRect = container.getBoundingClientRect()
            const height = Math.round(container.offsetHeight)
            const dots = Array.from(container.querySelectorAll<HTMLElement>('[data-quantum-dot]'))
            const dotYs = dots.map((dot) => {
                const rect = dot.getBoundingClientRect()
                return Math.round(rect.top - containerRect.top + rect.height / 2)
            })

            const desktopPath = buildSerpentinePath(dotYs, height)
            const mobilePath = height > 0 ? `M 18 0 L 18 ${height}` : ''

            setSvgMetrics((prev) =>
                prev.height === height &&
                prev.desktopPath === desktopPath &&
                prev.mobilePath === mobilePath
                    ? prev
                    : { height, desktopPath, mobilePath },
            )
        }

        const rafId = requestAnimationFrame(measure)
        const observer = new ResizeObserver(measure)
        observer.observe(container)

        return () => {
            cancelAnimationFrame(rafId)
            observer.disconnect()
        }
    }, [items])

    return (
        <div ref={containerRef} className={`relative w-full ${className}`}>
            {/* Desktop Serpentine S-Curve SVG */}
            {svgMetrics.height > 0 && svgMetrics.desktopPath && (
                <svg
                    aria-hidden="true"
                    width={200}
                    height={svgMetrics.height}
                    viewBox={`0 0 200 ${svgMetrics.height}`}
                    preserveAspectRatio="none"
                    className="hidden md:block pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-0"
                >
                    <path
                        d={svgMetrics.desktopPath}
                        fill="none"
                        stroke="var(--journey-track)"
                        strokeWidth={3}
                        strokeLinecap="round"
                    />
                    <motion.path
                        d={svgMetrics.desktopPath}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth={3}
                        strokeLinecap="round"
                        style={{
                            pathLength,
                            filter: 'drop-shadow(0 0 8px var(--accent-border))',
                        }}
                    />
                </svg>
            )}

            {/* Mobile Vertical Glow Track SVG */}
            {svgMetrics.height > 0 && svgMetrics.mobilePath && (
                <svg
                    aria-hidden="true"
                    width={36}
                    height={svgMetrics.height}
                    viewBox={`0 0 36 ${svgMetrics.height}`}
                    preserveAspectRatio="none"
                    className="md:hidden pointer-events-none absolute top-0 left-0 z-0"
                >
                    <path
                        d={svgMetrics.mobilePath}
                        fill="none"
                        stroke="var(--journey-track)"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                    />
                    <motion.path
                        d={svgMetrics.mobilePath}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        style={{
                            pathLength,
                            filter: 'drop-shadow(0 0 6px var(--accent-border))',
                        }}
                    />
                </svg>
            )}

            <div className="relative z-10 flex flex-col gap-10 md:gap-16 py-2">
                {items.map((item, index) => (
                    <MilestoneRow
                        key={item.id}
                        item={item}
                        index={index}
                        renderCard={renderCard}
                    />
                ))}
            </div>
        </div>
    )
}
