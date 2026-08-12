import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useProjectById, useProjects } from '../hooks/useProject'
import { resolveThemeColor } from '../lib/utils'

interface ProjectDetailPageProps {
    slug: string
}

export default function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
    const { data: project, isLoading: isProjectLoading } = useProjectById(slug)
    const { data: projectsInfiniteData, isLoading: isListLoading } = useProjects(50)

    const allProjects = projectsInfiniteData?.pages.flatMap(page => page.data) || []
    const otherProjects = allProjects.filter((item: any) => {
        const itemSlug = item.slug || item._id || item.id;
        return String(itemSlug) !== String(slug) && String(item._id) !== String(slug) && String(item.id) !== String(slug);
    });

    const topOtherProjects = otherProjects.slice(0, 5)
    const featuredFirst = topOtherProjects[0]
    const remainingCards = topOtherProjects.slice(1)

    const [selectedImageIndex, setSelectedImageIndex] = useState(0)

    // Scroll to top when slug changes
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [slug])

    if (isProjectLoading && !project) {
        return (
            <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
                <div className="p-3 rounded-xl bg-[var(--accent-bg)]/50 backdrop-blur-xl border border-[var(--border)] shadow-md mb-3">
                    <Icon
                        icon="ph:spinner-gap-bold"
                        className="w-6 h-6 text-amber-500 animate-spin"
                    />
                </div>
                <p className="text-[var(--text)] opacity-70 text-[11px] font-bold uppercase tracking-widest">
                    Loading project...
                </p>
            </div>
        )
    }

    if (!project) {
        return (
            <div className="w-full min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
                <div className="p-4 rounded-xl bg-[var(--accent-bg)]/50 backdrop-blur-xl border border-[var(--border)] shadow-md mb-4">
                    <Icon
                        icon="ph:file-dashed-bold"
                        className="w-10 h-10 text-[var(--text)] opacity-40"
                    />
                </div>
                <h1 className="text-xl font-bold text-[var(--text-h)] mb-2">
                    Project Not Found
                </h1>
                <p className="text-[var(--text)] opacity-60 mb-6 text-xs max-w-xs">
                    The project "{slug}" could not be found.
                </p>
                <Link
                    to="/work"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-[11px] tracking-widest uppercase shadow-md shadow-amber-500/20 transition-all hover:scale-105"
                >
                    Back to Projects
                </Link>
            </div>
        )
    }

    const images = Array.isArray(project.imageUrls) && project.imageUrls.length > 0
        ? project.imageUrls
        : (Array.isArray(project.image) && project.image.length > 0
            ? project.image
            : (typeof project.image === 'string' && project.image ? [project.image] : []))

    const activeImage = images[selectedImageIndex] || images[0] || ''
    const themeColor = resolveThemeColor(project.color, project.accent)
    const techStack = project.techStack || project.tags || []
    const tools = project.tools || []

    return (
        <main className="relative w-full min-h-screen bg-[var(--bg)] text-[var(--text)] pt-20 sm:pt-24 pb-24">
            <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-6 relative z-10">
                {/* Navigation Bar Header */}
                <div className="flex items-center justify-between">
                    <Link
                        to="/work"
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-bg)]/60 hover:bg-[var(--accent-bg)] border border-[var(--border)] hover:border-amber-500/40 text-[11px] font-bold uppercase tracking-wider text-[var(--text-h)] hover:text-amber-400 transition-all shadow-sm group"
                    >
                        <Icon icon="ph:arrow-left-bold" className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Projects</span>
                    </Link>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm flex items-center gap-1">
                        <Icon icon="ph:folder-open-bold" className="w-3 h-3" />
                        {project.category || 'Project'}
                    </span>
                </div>

                {/* 2-Column Grid Aligned Perfectly with Navbar */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                    {/* LEFT SIDEBAR: Other Projects */}
                    <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
                        <div className="p-4 rounded-2xl bg-[var(--accent-bg)]/40 backdrop-blur-xl border border-[var(--border)] shadow-lg flex flex-col gap-3">
                            
                            {/* Sidebar Title Header */}
                            <div className="flex items-center justify-between border-b border-[var(--border)]/60 pb-3">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-h)] flex items-center gap-2">
                                    <Icon icon="ph:squares-four-bold" className="text-amber-500 w-4 h-4" />
                                    <span>Other Projects</span>
                                </h3>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                    {topOtherProjects.length}
                                </span>
                            </div>

                            {/* Top 1 Featured Card (Big Image) + Next 4 Horizontal Cards (With Thumbnails) */}
                            {isListLoading && topOtherProjects.length === 0 ? (
                                <div className="py-6 text-center text-xs text-[var(--text)] opacity-50">
                                    Loading list...
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {/* 1. TOP 1 ITEM: Big Featured Card with Image on Top */}
                                    {featuredFirst && (() => {
                                        const itemSlug = featuredFirst.slug || featuredFirst._id || featuredFirst.id;
                                        const itemImg = Array.isArray(featuredFirst.imageUrls) && featuredFirst.imageUrls.length > 0
                                            ? featuredFirst.imageUrls[0]
                                            : (Array.isArray(featuredFirst.image) && featuredFirst.image.length > 0 ? featuredFirst.image[0] : (typeof featuredFirst.image === 'string' ? featuredFirst.image : ''));

                                        return (
                                            <Link
                                                key={featuredFirst._id || featuredFirst.id || featuredFirst.slug}
                                                to="/project/$slug"
                                                params={{ slug: String(itemSlug) }}
                                                className="group flex flex-col gap-2.5 p-3 rounded-xl border bg-[var(--bg)]/60 hover:bg-[var(--accent-bg)] border-[var(--border)] hover:border-amber-500/40 transition-all shadow-sm"
                                            >
                                                {/* Image Preview Container */}
                                                <div className="w-full h-32 sm:h-36 rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--accent-bg)] relative">
                                                    {itemImg ? (
                                                        <img src={itemImg} alt={featuredFirst.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-[var(--text)] opacity-40">
                                                            <Icon icon="ph:folder-bold" className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-[9px] font-bold text-amber-400 uppercase tracking-wider border border-white/10">
                                                        {featuredFirst.category || 'Project'}
                                                    </div>
                                                </div>

                                                {/* Title Info */}
                                                <div className="flex items-center justify-between gap-2 px-0.5">
                                                    <h4 className="text-xs font-bold text-[var(--text-h)] group-hover:text-amber-400 truncate transition-colors">
                                                        {featuredFirst.title}
                                                    </h4>
                                                    <Icon icon="ph:arrow-right-bold" className="w-3.5 h-3.5 text-[var(--text)] opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                                                </div>
                                            </Link>
                                        )
                                    })()}

                                    {/* 2. REMAINING ITEMS (#2 to #5): Text-Only Cards with Truncated Summary (No Image) */}
                                    {remainingCards.length > 0 && (
                                        <div className="flex flex-col gap-2 border-t border-[var(--border)]/50 pt-2.5">
                                            {remainingCards.map((item: any) => {
                                                const itemSlug = item.slug || item._id || item.id;
                                                const summaryText = item.summary || (item.content ? item.content.replace(/<[^>]+>/g, '') : '');

                                                return (
                                                    <Link
                                                        key={item._id || item.id || item.slug}
                                                        to="/project/$slug"
                                                        params={{ slug: String(itemSlug) }}
                                                        className="p-2.5 rounded-xl border bg-[var(--bg)]/40 hover:bg-[var(--accent-bg)] border-[var(--border)]/60 hover:border-amber-500/40 opacity-85 hover:opacity-100 transition-all flex flex-col gap-1 group shadow-sm hover:translate-x-0.5"
                                                    >
                                                        {/* Header Row: Category & Arrow */}
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="text-[9px] font-bold uppercase tracking-wider text-amber-400 truncate">
                                                                {item.category || 'Project'}
                                                            </span>
                                                            <Icon icon="ph:arrow-right-bold" className="w-3 h-3 text-[var(--text)] opacity-30 group-hover:opacity-100 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                                                        </div>

                                                        {/* Project Title */}
                                                        <h4 className="text-xs font-bold text-[var(--text-h)] group-hover:text-amber-400 truncate transition-colors">
                                                            {item.title}
                                                        </h4>

                                                        {/* Short Truncated Description - 2 Lines */}
                                                        {summaryText && (
                                                            <p className="text-[10px] text-[var(--text)] opacity-60 line-clamp-2 font-medium leading-relaxed">
                                                                {summaryText}
                                                            </p>
                                                        )}
                                                    </Link>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT SIDE: Main Project Content */}
                    <div className="order-1 lg:order-2 lg:col-span-8 flex flex-col gap-6">

                        {/* Title & Category Header */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                    {project.category || 'Project'}
                                </span>
                                {project.workType && (
                                    <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-[var(--accent-bg)] text-[var(--text)] opacity-70 border border-[var(--border)]">
                                        {project.workType}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-h)] tracking-tight leading-snug">
                                {project.title}
                            </h1>

                            {project.summary && (
                                <p className="text-xs leading-relaxed text-[var(--text)] opacity-75 font-medium max-w-2xl">
                                    {project.summary}
                                </p>
                            )}
                        </div>

                        {/* Metadata Specs Bar */}
                        <div className="p-4 sm:p-5 rounded-xl bg-[var(--accent-bg)]/40 backdrop-blur-xl border border-[var(--border)] shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-4 text-xs">
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50 flex items-center gap-1">
                                        <Icon icon="ph:buildings-bold" className="text-amber-500 w-3 h-3" />
                                        Client / Company
                                    </span>
                                    <span className="font-bold text-[var(--text-h)] text-xs">
                                        {project.company || 'Personal Project'}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-0.5 border-l border-[var(--border)] pl-4">
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50 flex items-center gap-1">
                                        <Icon icon="ph:clock-bold" className="text-amber-500 w-3 h-3" />
                                        Duration
                                    </span>
                                    <span className="font-bold text-[var(--text-h)] text-xs">
                                        {project.duration || 'Completed'}
                                    </span>
                                </div>

                                {project.location && (
                                    <div className="flex flex-col gap-0.5 border-l border-[var(--border)] pl-4">
                                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50 flex items-center gap-1">
                                            <Icon icon="ph:map-pin-bold" className="text-amber-500 w-3 h-3" />
                                            Location
                                        </span>
                                        <span className="font-bold text-[var(--text-h)] text-xs">
                                            {project.location}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2.5 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[var(--border)] sm:pl-4">
                                {(project.live || project.demoUrl) && (
                                    <a
                                        href={project.live || project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/30 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap shrink-0"
                                    >
                                        <Icon icon="ph:arrow-square-out-bold" className="w-3.5 h-3.5 shrink-0" />
                                        <span className="whitespace-nowrap">Live Demo</span>
                                    </a>
                                )}
                                {(project.repo || project.githubUrl) && (
                                    <a
                                        href={project.repo || project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3.5 py-1.5 rounded-lg bg-[var(--bg)] hover:bg-[var(--accent-bg)] text-[var(--text-h)] border border-[var(--border)] text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap shrink-0"
                                    >
                                        <Icon icon="ph:github-logo-bold" className="w-3.5 h-3.5 shrink-0" />
                                        <span className="whitespace-nowrap">Source Code</span>
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Main Showcase Image Frame - Natural Aspect Ratio (No cropping, No black margins) */}
                        {activeImage && (
                            <div className="flex flex-col gap-3">
                                <div className="relative w-full rounded-2xl overflow-hidden bg-[var(--accent-bg)] border border-[var(--border)] shadow-xl group">
                                    <img
                                        src={activeImage}
                                        alt={project.title}
                                        className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 text-white text-[10px] font-mono font-bold z-10 shadow-md">
                                        Preview {selectedImageIndex + 1} / {images.length}
                                    </div>
                                </div>

                                {/* Thumbnail Selector Grid */}
                                {images.length > 1 && (
                                    <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                                        {images.map((img: string, idx: number) => (
                                            <button
                                                key={idx}
                                                onClick={() => setSelectedImageIndex(idx)}
                                                className={`relative h-16 sm:h-20 rounded-xl overflow-hidden border transition-all ${
                                                    selectedImageIndex === idx
                                                        ? "border-amber-500 ring-2 ring-amber-500/30 scale-95 shadow-md"
                                                        : "border-[var(--border)] opacity-60 hover:opacity-100"
                                                }`}
                                            >
                                                <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Description Content */}
                        <div className="flex flex-col gap-2 pt-1">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-h)] flex items-center gap-1.5 border-b border-[var(--border)] pb-2">
                                <Icon icon="ph:info-bold" className="text-amber-500 w-3.5 h-3.5" />
                                <span>About The Project</span>
                            </h2>
                            <div
                                className="text-xs sm:text-sm leading-relaxed text-[var(--text)] opacity-85 prose prose-invert max-w-none pt-1 prose-headings:text-[var(--text-h)] prose-headings:font-bold prose-a:text-amber-400 prose-strong:text-[var(--text-h)] prose-img:rounded-xl prose-img:shadow-xl"
                                dangerouslySetInnerHTML={{ __html: project.content || project.description || '<p>No detailed description available.</p>' }}
                            />
                        </div>

                        {/* Tech & Tools Footer */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--border)]/60">
                            {techStack.length > 0 && (
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50 flex items-center gap-1">
                                        <Icon icon="ph:code-bold" className="text-amber-500 w-3 h-3" />
                                        <span>Technologies</span>
                                    </h3>
                                    <div className="flex flex-wrap gap-1.5">
                                        {techStack.map((tag: any) => {
                                            const label = typeof tag === 'string' ? tag : tag.label;
                                            return (
                                                <span
                                                    key={label}
                                                    className="px-2.5 py-0.5 rounded-md bg-[var(--accent-bg)] border border-[var(--border)] text-[11px] font-bold text-[var(--text-h)] shadow-sm"
                                                >
                                                    {label}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {tools.length > 0 && (
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text)] opacity-50 flex items-center gap-1">
                                        <Icon icon="ph:wrench-bold" className="text-amber-500 w-3 h-3" />
                                        <span>Tools</span>
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {tools.map((item: any, index: number) => (
                                            item.icon && (
                                                <span
                                                    key={item._id || item.label || index}
                                                    title={item.label}
                                                    className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-bg)] border border-[var(--border)] shadow-sm transition-transform hover:scale-110"
                                                    style={{ color: themeColor }}
                                                >
                                                    <span className="w-3.5 h-3.5 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: item.icon }} />
                                                </span>
                                            )
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </main>
    )
}
