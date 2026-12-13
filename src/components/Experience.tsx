import { Icon } from '@iconify/react'
import { Link } from '@tanstack/react-router'
import { motion, useMotionValue, useTransform } from 'motion/react'
import { useRef, useEffect, useMemo } from 'react'
import { useExperience, toExperienceMilestones } from '../hooks/useExperience'
import QuantumJourneyTimeline from './ui/QuantumJourneyTimeline'
import { GlowingEdgeCard } from './ui/GlowingEdge'

function useSectionProgress(ref: React.RefObject<HTMLElement | null>) {
    const progress = useMotionValue(0)
    useEffect(() => {
        const update = () => {
            if (!ref.current) return
            const rect = ref.current.getBoundingClientRect()
            const vh = window.innerHeight
            const p = (vh - rect.top) / (rect.height + vh)
            progress.set(Math.max(0, Math.min(1, p)))
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update, { passive: true })
        return () => {
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [ref, progress])
    return progress
}

export default function Experience() {
    const sectionRef = useRef<HTMLElement>(null)
    const progress = useSectionProgress(sectionRef)
    const { data: experiences = [] } = useExperience()

    const opacity = useTransform(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
    const headerY = useTransform(progress, [0, 0.25, 0.75, 1], [50, 0, 0, -50])

    const timelineItems = useMemo(() => toExperienceMilestones(experiences), [experiences])

    return (
        <section ref={sectionRef} className="relative bg-[var(--bg)] border-t border-[var(--border)] px-6 py-20 flex flex-col justify-center items-center z-10 overflow-hidden w-full min-h-screen">
            <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-1/3 right-0 w-[280px] h-[280px] bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-6xl w-full relative z-10">

                {/* Header */}
                <motion.div
                    className="flex flex-col items-center text-center mb-14"
                    style={{ opacity, y: headerY }}
                >
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--accent-bg)] text-[var(--accent)] text-xs font-semibold tracking-wider uppercase mb-4 select-none">
                        <Icon icon="ph:briefcase-bold" className="w-3.5 h-3.5" />
                        Career
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-h)] tracking-tight mb-3">
                        Work Experience
                    </h2>
                    <p className="text-[var(--text)] opacity-70 text-sm sm:text-base max-w-lg">
                        My professional journey in building web applications and digital products.
                    </p>
                </motion.div>

                {/* Quantum Path Interactive Timeline */}
                <QuantumJourneyTimeline
                    items={timelineItems}
                    renderCard={(exp) => (
                        <GlowingEdgeCard
                            edgeColor="var(--accent-gold)"
                            className="group p-5 sm:p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/45 backdrop-blur-md hover:bg-[var(--accent-bg)]/25 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                    <h3 className="font-bold text-[var(--text-h)] text-base leading-tight">{exp.position}</h3>
                                    <p className="text-[var(--accent)] text-sm font-semibold">{exp.companyName}</p>
                                </div>
                                <span className={`shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${exp.current ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' : 'border-[var(--border)] text-[var(--text)] opacity-60'}`}>
                                    {exp.type}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-[var(--text)] opacity-60 mb-3">
                                <Icon icon="ph:calendar-blank" className="w-3.5 h-3.5" />
                                {exp.period}
                            </div>
                            <p className="text-[var(--text)] opacity-75 text-sm leading-relaxed mb-3">{exp.summary}</p>
                            <div className="flex flex-wrap gap-1.5">
                                {exp.responsibilities?.map((tag) => (
                                    <span key={tag} className="px-2 py-0.5 rounded-md bg-[var(--bg)]/60 border border-[var(--border)] text-[var(--text)] text-[10px] font-semibold">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </GlowingEdgeCard>
                    )}
                />

                <motion.div className="flex justify-center mt-12" style={{ opacity }}>
                    <Link to="/about" hash="experience" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-80 transition-opacity no-underline">
                        View full experience
                        <Icon icon="ph:arrow-right-bold" className="w-4 h-4" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
