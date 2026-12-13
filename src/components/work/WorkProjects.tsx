import { useState, useMemo } from 'react'
import { Icon } from '@iconify/react'
import { motion, useTransform, AnimatePresence } from 'motion/react'
import { useSectionProgress } from '../../hooks/useSectionProgress'
import { useProjects } from '../../hooks/useProject'
import { Link } from '@tanstack/react-router'
import { resolveThemeColor } from '../../lib/utils'
import { getGlowingEdgeProps } from '../../hooks/useGlowingEdge'
import { GlowingEdgeLayers } from '../ui/GlowingEdge'

export default function WorkProjects() {
    const { ref, progress } = useSectionProgress()
    const opacity = useTransform(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
    const y = useTransform(progress, [0, 0.2, 0.8, 1], [40, 0, 0, -40])

    const [activeCategory, setActiveCategory] = useState('All')
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useProjects(6); // Fetch 6 items per page

    const projects = data?.pages.flatMap(page => page.data) || [];

    // Extract categories from available data (or define standard categories if preferred)
    const categories = useMemo(() => {
        const cats = new Set(projects.map((p: any) => p.category).filter(Boolean));
        return ['All', ...Array.from(cats)];
    }, [projects]);

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter((p: any) => p.category === activeCategory)

    const loadMore = () => {
        if (!isFetchingNextPage && hasNextPage) {
            fetchNextPage();
        }
    }

    return (
        <section
            ref={ref}
            id="projects"
            className="relative w-full min-h-screen flex flex-col items-center justify-start px-4 sm:px-8 pt-24 sm:pt-28 pb-24 border-b border-[var(--border)] overflow-hidden bg-[var(--bg)]"
        >
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[20%] w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[150px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[300px] bg-[var(--accent)]/5 rounded-full blur-[100px]" />
            </div>

            <motion.div style={{ opacity, y }} className="max-w-[1400px] w-full relative z-10 flex flex-col gap-10">

                {/* Header Section */}
                <div className="flex flex-col items-center text-center">
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--accent-bg)]/50 backdrop-blur-md text-[var(--accent)] text-[11px] font-bold tracking-widest uppercase mb-3 shadow-md"
                    >
                        <Icon icon="ph:star-four-fill" className="w-3.5 h-3.5 animate-spin-slow" />
                        Selected Works
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[var(--text-h)] to-[var(--text-h)]/50 tracking-tight mb-3 leading-tight">
                        Featured Projects
                    </h2>
                    <p className="text-[var(--text)] opacity-70 text-sm sm:text-base max-w-xl leading-relaxed font-medium">
                        A curated selection of my most impactful digital products.
                        Blending cutting-edge technology with world-class design.
                    </p>
                </div>

                {/* Modern Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 z-20">
                    {categories.map(cat => (
                        <button
                            key={cat as string}
                            onClick={() => setActiveCategory(cat as string)}
                            className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 ${activeCategory === cat
                                ? 'bg-[var(--text-h)] text-[var(--bg)] shadow-lg'
                                : 'bg-[var(--accent-bg)] border border-[var(--border)] text-[var(--text)] hover:text-[var(--text-h)] hover:border-[var(--text-h)]/30 hover:bg-[var(--border)]'
                                }`}
                        >
                            {cat as string}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col gap-12 w-full">
                    {/* The Grid */}
                    <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-5 lg:gap-6">
                        <AnimatePresence mode="wait">
                            {filteredProjects.map((project: any) => {
                                const coverImage = Array.isArray(project.imageUrls) && project.imageUrls.length > 0 ? project.imageUrls[0] : (Array.isArray(project.image) && project.image.length > 0 ? project.image[0] : (project.image || 'https://via.placeholder.com/600'));
                                const techStack = project.techStack || [];
                                const tools = project.tools || [];
                                const themeColor = resolveThemeColor(project.color, project.accent);
                                const edgeProps = getGlowingEdgeProps(themeColor);

                                return (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.15, ease: 'easeOut' }}
                                        key={project.slug || project._id}
                                        onPointerMove={edgeProps.onPointerMove}
                                        onPointerLeave={edgeProps.onPointerLeave}
                                        className={`glow-edge-host group relative flex flex-col h-full rounded-3xl bg-[var(--accent-bg)]/30 backdrop-blur-xl border border-[var(--theme-border)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.3)] hover:border-[var(--theme-color)]/40 z-10`}
                                        style={{ 
                                            '--theme-color': themeColor,
                                            '--theme-border': `${themeColor}33`,
                                            '--edge-color': themeColor,
                                        } as any}
                                    >
                                        <GlowingEdgeLayers />
                                        {/* Floating Inner Image Frame */}
                                        <div className="relative h-44 sm:h-48 p-2 pb-0">
                                            <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl">
                                                <img
                                                    src={coverImage}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-300" />

                                                {/* Premium Glass Badge */}
                                                {project.category && (
                                                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/30 z-20 shadow-lg">
                                                        <div className="relative flex items-center justify-center">
                                                            <div className="absolute w-1.5 h-1.5 rounded-full opacity-50 animate-ping" style={{ backgroundColor: themeColor }} />
                                                            <div className="relative w-1 h-1 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: themeColor, color: themeColor }} />
                                                        </div>
                                                        <span className="text-[9px] font-black text-white uppercase tracking-widest drop-shadow-md">
                                                            {project.category}
                                                        </span>
                                                    </div>
                                                )}

                                                {/* Icon */}
                                                <div
                                                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 z-20 shadow-lg"
                                                    style={{ color: themeColor }}
                                                >
                                                    <Icon icon={project.icon || 'ph:folder-bold'} className="w-4 h-4" />
                                                </div>

                                                {/* Tech Stack over image */}
                                                {techStack.length > 0 && (
                                                    <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1 z-20 pointer-events-none">
                                                        {techStack.slice(0, 3).map((tag: any) => (
                                                            <span key={tag._id || tag.label} className="px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 text-[9px] font-bold text-white tracking-wide shadow-lg">
                                                                {tag.label}
                                                            </span>
                                                        ))}
                                                        {techStack.length > 3 && (
                                                            <span className="px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 text-[9px] font-bold text-white shadow-lg">
                                                                +{techStack.length - 3}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}


                                            </div>
                                        </div>

                                        {/* Content Body */}
                                        <div className="flex flex-col p-4 sm:p-4 pt-3 flex-1 gap-3">
                                            <div className="flex flex-col gap-1.5">
                                                <h3 className="text-sm sm:text-base font-extrabold text-[var(--text-h)] transition-colors duration-200 line-clamp-2 tracking-tight leading-tight group-hover:text-[var(--theme-color)]">
                                                    {project.title}
                                                </h3>

                                                {/* Metadata */}
                                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-bold text-[var(--text)] opacity-75">
                                                    {project.company && (
                                                        <span className="flex items-center gap-1">
                                                            <Icon icon="ph:buildings-fill" className="w-3 h-3" />
                                                            {project.company}
                                                        </span>
                                                    )}
                                                    {project.workType && (
                                                        <span className="flex items-center gap-1">
                                                            <Icon icon="ph:briefcase-fill" className="w-3 h-3" />
                                                            {project.workType}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <p className="text-[var(--text)] opacity-70 text-xs leading-relaxed flex-1 font-medium line-clamp-3">
                                                {project.summary}
                                            </p>

                                            {/* Tools */}
                                            {tools.length > 0 && (
                                                <div className="flex flex-wrap items-center gap-1.5 mb-1 mt-auto">
                                                    {tools.map((item: any, index: number) => (
                                                        item.icon && (
                                                            <span
                                                                key={item._id || item.label || index}
                                                                title={item.label}
                                                                className={`flex items-center justify-center w-6 h-6 rounded-md bg-[var(--accent-bg)]/80 border border-[var(--border)] shadow-sm backdrop-blur-sm transition-transform duration-200 hover:scale-110`}
                                                                style={{ color: themeColor }}
                                                            >
                                                                <span className="w-3.5 h-3.5 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: item.icon }} />
                                                            </span>
                                                        )
                                                    ))}
                                                </div>
                                            )}

                                            {/* Action Buttons */}
                                            <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-[var(--border)]/40">
                                                <div className="flex items-center gap-1.5">
                                                    {project.demoUrl && (
                                                        <a
                                                            href={project.demoUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--text)]/5 hover:bg-[var(--text)]/10 text-[var(--text)] text-[9px] font-bold uppercase tracking-wider transition-colors duration-200"
                                                            style={{ color: themeColor }}
                                                        >
                                                            <Icon icon="ph:globe-bold" className="w-3.5 h-3.5" /> Demo
                                                        </a>
                                                    )}
                                                    {project.githubUrl && (
                                                        <a
                                                            href={project.githubUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--text)]/5 hover:bg-[var(--text)]/10 text-[var(--text)] text-[9px] font-bold uppercase tracking-wider transition-colors duration-200"
                                                        >
                                                            <Icon icon="ph:github-logo-bold" className="w-3.5 h-3.5" /> Code
                                                        </a>
                                                    )}
                                                </div>
                                                <Link
                                                    to="/project/$slug"
                                                    params={{ slug: project.slug }}
                                                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--text-h)] text-[var(--bg)] hover:bg-[var(--theme-color)] text-[9px] font-bold uppercase tracking-wider transition-colors duration-200"
                                                >
                                                    Detail <Icon icon="ph:arrow-right-bold" className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </AnimatePresence>
                    </motion.div>

                    {/* Infinite Scroll Trigger */}
                    {(hasNextPage || isLoading) && (
                        <motion.div
                            onViewportEnter={loadMore}
                            viewport={{ margin: "100px" }}
                            className="w-full flex justify-center py-12"
                        >
                            <div className="h-10 w-full flex items-center justify-center">
                                <button onClick={loadMore} className="text-sm font-bold opacity-50 hover:opacity-100 transition-opacity">
                                    Load More
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </section>
    )
}
