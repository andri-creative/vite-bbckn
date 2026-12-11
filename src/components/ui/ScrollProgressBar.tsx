import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { useState } from 'react'

interface ScrollProgressBarProps {
    /** Scroll threshold (in px) before the bar fades in, keeping top Hero clean. */
    revealAfterPx?: number
}

/**
 * Fixed top scroll-progress indicator styled with the Quantum Path cyan-to-gold gradient.
 */
export default function ScrollProgressBar({ revealAfterPx = 80 }: ScrollProgressBarProps) {
    const { scrollY, scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        restDelta: 0.001,
    })
    const [visible, setVisible] = useState(false)

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const shouldShow = latest > revealAfterPx
        if (shouldShow !== visible) {
            setVisible(shouldShow)
        }
    })

    return (
        <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-[3px] z-[110] pointer-events-none transition-opacity duration-300"
            style={{
                opacity: visible ? 1 : 0,
                background: 'var(--journey-track)',
            }}
        >
            <motion.div
                className="h-full origin-left"
                style={{
                    scaleX,
                    background: 'linear-gradient(90deg, var(--accent), var(--accent-gold))',
                    boxShadow: '0 0 10px var(--accent-border)',
                }}
            />
        </div>
    )
}
