import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Icon } from '@iconify/react'

interface ScrollBuddyProps {
    /** Scroll distance (in px) before the buddy peeks in. Defaults to 80% of the viewport height (past the Hero). */
    revealAfterPx?: number
    /** Path to the panda GIF inside /public. */
    src?: string
    /** Accessible label for the button. */
    label?: string
}

/**
 * Floating panda mascot pinned to the bottom-right corner.
 * It peeks in after the Hero and acts as a "back to top" shortcut.
 * Drop the GIF at `public/assets/panda.gif` (or pass a custom `src`).
 */
export default function ScrollBuddy({
    revealAfterPx,
    src = '/assets/panda.gif',
    label = 'Back to top',
}: ScrollBuddyProps) {
    const [visible, setVisible] = useState(false)
    const [imgFailed, setImgFailed] = useState(false)
    const reduceMotion = useReducedMotion()

    useEffect(() => {
        const update = () => {
            const threshold = revealAfterPx ?? window.innerHeight * 0.8
            setVisible(window.scrollY > threshold)
        }
        update()

        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update, { passive: true })
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [revealAfterPx])

    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'auto' : 'smooth',
        })
    }

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed bottom-[88px] md:bottom-7 left-5 md:left-7 z-[95]"
                    initial={{ opacity: 0, y: 24, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 24, scale: 0.8 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                    <motion.button
                        type="button"
                        onClick={handleClick}
                        aria-label={label}
                        className="group relative flex items-center justify-center w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-full border border-[var(--border)] bg-[var(--bg)]/70 backdrop-blur-md shadow-[var(--shadow)] cursor-pointer transition-colors duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--accent-border)]"
                        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                    >
                        {/* Idle float */}
                        <motion.span
                            className="flex items-center justify-center w-full h-full p-1.5 sm:p-2 rounded-full bg-white/95 ring-1 ring-black/5"
                            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            {imgFailed ? (
                                <span
                                    aria-hidden="true"
                                    className="text-2xl sm:text-3xl select-none"
                                >
                                    🐼
                                </span>
                            ) : (
                                <img
                                    src={src}
                                    alt=""
                                    aria-hidden="true"
                                    draggable={false}
                                    decoding="async"
                                    loading="lazy"
                                    onError={() => setImgFailed(true)}
                                    className="w-full h-full object-contain select-none pointer-events-none"
                                />
                            )}
                        </motion.span>

                        {/* "Back to top" affordance badge */}
                        <span
                            aria-hidden="true"
                            className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[var(--accent)] text-[var(--bg)] shadow-md transition-transform duration-300 group-hover:-translate-y-0.5"
                        >
                            <Icon
                                icon="ph:arrow-up-bold"
                                className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                            />
                        </span>

                        {/* Tooltip */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-[var(--text-h)] opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                        >
                            {label}
                        </span>
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
