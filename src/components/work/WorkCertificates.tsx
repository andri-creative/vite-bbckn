import { useState } from 'react'
import { Icon } from '@iconify/react'
import { motion, useTransform, AnimatePresence } from 'motion/react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import { useAchievements, type Achievement } from '../../hooks/useAchievement'
import { Link } from '@tanstack/react-router'
import { CardBody, CardContainer, CardItem } from '../ui/3d-card'
import { getPdfEmbedUrl } from '../admin/project/utils'

export default function WorkCertificates() {
    const { ref, progress } = useSectionProgress()
    const opacity = useTransform(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
    const y = useTransform(progress, [0, 0.2, 0.8, 1], [100, 0, 0, -100])

    const { data: achievementsData } = useAchievements()
    const achievements = achievementsData || []

    const [visibleCount, setVisibleCount] = useState(6)
    const [isLoading, setIsLoading] = useState(false)

    const displayedCertificates = achievements.slice(0, visibleCount)

    const loadMore = () => {
        if (isLoading || visibleCount >= achievements.length) return
        setIsLoading(true)
        setTimeout(() => {
            setVisibleCount(prev => prev + 6)
            setIsLoading(false)
        }, 800)
    }

    return (
        <section
            ref={ref}
            id="certificates"
            className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-32 overflow-hidden bg-[var(--bg)]"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[150px]" />
            </div>

            <motion.div style={{ opacity, y }} className="max-w-[1400px] w-full relative z-10 flex flex-col gap-16">
                <div className="flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--accent-bg)]/50 backdrop-blur-md text-[var(--accent)] text-xs font-bold tracking-widest uppercase mb-6 shadow-xl"
                    >
                        <Icon icon="ph:seal-check-fill" className="w-4 h-4" />
                        Credentials & Honors
                    </motion.div>
                    <h2 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[var(--text-h)] to-[var(--text-h)]/50 tracking-tighter mb-6 leading-tight">
                        Achievements
                    </h2>
                    <p className="text-[var(--text)] opacity-70 text-lg sm:text-xl max-w-2xl leading-relaxed font-medium">
                        Validating professional skills, achievements, and commitment to continuous learning.
                    </p>
                </div>

                <div className="flex flex-col gap-12 w-full">
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 sm:gap-10">
                        <AnimatePresence mode="popLayout">
                            {displayedCertificates.map((cert: Achievement) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                                    transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
                                    key={cert._id || cert.id}
                                    className="z-10 w-full h-full flex"
                                >
                                    <CardContainer className="inter-var">
                                        <CardBody className="bg-[var(--accent-bg)]/30 backdrop-blur-xl relative group/card flex flex-col hover:shadow-2xl hover:shadow-amber-500/[0.1] border border-[var(--border)] hover:border-amber-500/40 transition-colors duration-500 w-full h-full rounded-3xl p-6">
                                            <CardItem
                                                translateZ="50"
                                                className="text-xl sm:text-2xl font-black text-[var(--text-h)] group-hover/card:text-amber-500 transition-colors duration-300 line-clamp-2"
                                            >
                                                {cert.title}
                                            </CardItem>
                                            <CardItem
                                                as="p"
                                                translateZ="60"
                                                className="text-[var(--text)] opacity-70 text-sm font-medium mt-2 flex items-center gap-2"
                                            >
                                                <Icon icon="ph:medal-fill" className="text-amber-500" />
                                                {cert.issuer} • {cert.issueDate}
                                            </CardItem>
                                            <CardItem translateZ="100" className="w-full mt-6 rounded-2xl overflow-hidden border border-[var(--border)]/50 shadow-xl group-hover/card:shadow-amber-500/20">
                                                {cert.image?.toLowerCase().endsWith(".pdf") || cert.image?.includes(".pdf") ? (
                                                    <div className="h-48 w-full overflow-hidden bg-white relative">
                                                        <iframe
                                                            src={getPdfEmbedUrl(cert.image || "")}
                                                            title={cert.title}
                                                            className="w-[125%] h-[135%] -mt-[15%] -ml-[12.5%] border-none pointer-events-none select-none"
                                                        />
                                                    </div>
                                                ) : (
                                                    <img
                                                        src={cert.image}
                                                        height="1000"
                                                        width="1000"
                                                        className="h-48 w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                                                        alt={cert.title}
                                                    />
                                                )}
                                            </CardItem>
                                            <div className="flex justify-between items-center mt-auto pt-8">
                                                <CardItem
                                                    translateZ={20}
                                                    className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)]/50 text-[10px] font-black tracking-widest uppercase text-[var(--text)] opacity-80"
                                                >
                                                    {cert.category}
                                                </CardItem>
                                                <CardItem
                                                    translateZ={20}
                                                    as={Link}
                                                    to="/certificate/$id"
                                                    params={{ id: cert.slug || cert._id }}
                                                    className="px-5 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-black tracking-wider uppercase hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-shadow duration-300 flex items-center gap-2"
                                                >
                                                    <Icon icon="ph:eye-bold" className="w-4 h-4" />
                                                    Details
                                                </CardItem>
                                            </div>
                                        </CardBody>
                                    </CardContainer>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {visibleCount < achievements.length && (
                        <motion.div
                            onViewportEnter={loadMore}
                            viewport={{ margin: "100px" }}
                            className="w-full flex justify-center py-12"
                        >
                            <div className="h-10 w-full" />
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </section>
    )
}
