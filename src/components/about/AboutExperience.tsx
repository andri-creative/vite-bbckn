import { Icon } from '@iconify/react'
import { motion, useTransform } from 'motion/react'
import { useMemo } from 'react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import { useExperience, toExperienceMilestones } from '../../hooks/useExperience'
import QuantumJourneyTimeline from '../ui/QuantumJourneyTimeline'
import { GlowingEdgeCard } from '../ui/GlowingEdge'

export default function AboutExperience() {
    const { ref, progress } = useSectionProgress()
    const { data: experiences = [] } = useExperience()
    const opacity = useTransform(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
    const y = useTransform(progress, [0, 0.2, 0.8, 1], [50, 0, 0, -50])

    const timelineItems = useMemo(() => toExperienceMilestones(experiences), [experiences])

    return (
        <section
            ref={ref}
            id="experience"
            className="relative w-full flex flex-col items-center justify-center px-6 pt-16 md:pt-24 pb-32 overflow-hidden bg-[var(--bg)]"
        >
            <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/4 right-0 w-[320px] h-[320px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

            <motion.div style={{ opacity, y }} className="max-w-5xl w-full relative z-10 flex flex-col gap-16">
                <div className="flex flex-col items-center text-center">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--accent-bg)] text-[var(--accent)] text-xs font-semibold tracking-wider uppercase mb-4 select-none">
                        <Icon icon="ph:briefcase-bold" className="w-3.5 h-3.5" />
                        Career
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-h)] tracking-tight mb-3">
                        Experience
                    </h2>
                    <p className="text-[var(--text)] opacity-60 text-sm sm:text-base max-w-lg">
                        My professional journey in software development and the roles that shaped my expertise.
                    </p>
                </div>

                <QuantumJourneyTimeline
                    items={timelineItems}
                    renderCard={(exp, _index, isEven) => (
                        <GlowingEdgeCard
                            edgeColor="var(--accent-gold)"
                            className="group p-5 sm:p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/45 backdrop-blur-md hover:bg-[var(--accent-bg)]/20 hover:-translate-y-1 transition-all duration-300 shadow-sm flex flex-col gap-3"
                        >
                            <div className={`flex flex-col gap-2 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-h)] group-hover:text-[var(--accent)] transition-colors duration-300">
                                    {exp.position}
                                </h3>
                                <div className={`flex flex-wrap items-center gap-2 text-sm ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                                    <span className="font-semibold text-emerald-500">{exp.companyName}</span>
                                    <span className="w-1 h-1 rounded-full bg-[var(--border)] hidden md:block" />
                                    <span className="text-[var(--text)] opacity-60 font-medium">{exp.type}</span>
                                    {exp.location && (
                                        <>
                                            <span className="w-1 h-1 rounded-full bg-[var(--border)] hidden md:block" />
                                            <span className="text-[var(--text)] opacity-50 flex items-center gap-1">
                                                <Icon icon="ph:map-pin-bold" className="w-3.5 h-3.5" />
                                                {exp.location}
                                            </span>
                                        </>
                                    )}
                                </div>
                                <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 mt-1 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] text-xs font-semibold shrink-0">
                                    <Icon icon="ph:calendar-blank-bold" className="w-3.5 h-3.5" />
                                    {exp.period}
                                </span>
                            </div>

                            <div className={`flex flex-col w-full ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                                <div className="inline-block text-left max-w-full">
                                    <p className="text-[var(--text)] opacity-80 text-sm sm:text-[15px] leading-relaxed mt-1 font-medium">
                                        {exp.summary}
                                    </p>
                                    {exp.content && (
                                        <div
                                            className="text-[var(--text)] opacity-60 text-sm sm:text-[14.5px] leading-relaxed mt-1 [&>p]:mb-2 [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-1"
                                            dangerouslySetInnerHTML={{ __html: exp.content }}
                                        />
                                    )}
                                </div>
                            </div>

                            {exp.responsibilities && exp.responsibilities.length > 0 && (
                                <div className={`flex flex-wrap gap-2 mt-2 w-full ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                                    {exp.responsibilities.map((tag) => (
                                        <span key={tag} className="px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--accent-bg)]/30 text-xs font-medium text-[var(--text)] opacity-80 hover:opacity-100 hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent)] transition-all cursor-default">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </GlowingEdgeCard>
                    )}
                />
            </motion.div>
        </section>
    )
}
