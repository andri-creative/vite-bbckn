import { Icon } from '@iconify/react'
import { motion } from 'motion/react'
import { useState, useEffect } from 'react'
import { Link } from '@tanstack/react-router'

export type LegalTocItem = { id: string; label: string }
export type LegalMetaItem = { icon: string; label: string; value: string }

type LegalPageLayoutProps = {
    badge: string
    badgeIcon: string
    breadcrumb: string
    title: string
    subtitle: string
    meta: LegalMetaItem[]
    toc: LegalTocItem[]
    sidebarMeta: { label: string; value: string }[]
    contact: {
        title: string
        description: string
    }
    children: React.ReactNode
}

export default function LegalPageLayout({
    badge,
    badgeIcon,
    breadcrumb,
    title,
    subtitle,
    meta,
    toc,
    sidebarMeta,
    contact,
    children,
}: LegalPageLayoutProps) {
    const [activeSection, setActiveSection] = useState(toc[0]?.id ?? '')
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 160
            for (let i = toc.length - 1; i >= 0; i--) {
                const el = document.getElementById(toc[i].id)
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(toc[i].id)
                    break
                }
            }

            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)
        }
    }, [toc])

    const handleTocClick = (id: string) => {
        const el = document.getElementById(id)
        if (el) {
            window.scrollTo({ top: el.offsetTop - 104, behavior: 'smooth' })
        }
    }

    const handleBackToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="min-h-screen relative legal-page-root" style={{ background: 'var(--bg)', padding: '80px 20px 120px' }}>
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 legal-header-bg">
                <div
                    className="absolute top-[8%] right-[5%] w-[520px] h-[520px] rounded-full"
                    style={{ background: 'var(--accent)', opacity: 0.045, filter: 'blur(130px)' }}
                />
                <div
                    className="absolute bottom-[20%] left-[3%] w-[380px] h-[380px] rounded-full"
                    style={{ background: 'var(--accent)', opacity: 0.03, filter: 'blur(100px)' }}
                />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* ── Document Header ── */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-12 md:mb-14"
                >
                    <nav className="legal-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <Icon icon="ph:caret-right" className="legal-crumb-sep" />
                        <span>Legal</span>
                        <Icon icon="ph:caret-right" className="legal-crumb-sep" />
                        <span className="legal-crumb-current">{breadcrumb}</span>
                    </nav>

                    <span className="legal-badge">
                        <Icon icon={badgeIcon} className="w-3.5 h-3.5" />
                        {badge}
                    </span>

                    <h1 className="legal-title">{title}</h1>
                    <p className="legal-subtitle">{subtitle}</p>

                    <div className="legal-meta-strip">
                        {meta.map(item => (
                            <div className="legal-meta-item" key={item.label}>
                                <span className="legal-meta-label">
                                    <Icon icon={item.icon} className="w-3.5 h-3.5" />
                                    {item.label}
                                </span>
                                <span className="legal-meta-value">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.header>

                {/* ── Sticky TOC + Content ── */}
                <div className="legal-inner-grid">
                    <motion.aside
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="legal-toc-aside"
                    >
                        <div className="legal-sticky-toc">
                            <div className="legal-toc-progress">
                                <span style={{ width: `${progress}%` }} />
                            </div>

                            <div className="legal-toc-head">
                                <div className="legal-toc-head-icon">
                                    <Icon icon="ph:list-bullets-duotone" style={{ width: 15, height: 15 }} />
                                </div>
                                <p className="legal-toc-head-title">On This Page</p>
                            </div>

                            <nav className="legal-toc-nav" aria-label="Table of contents">
                                {toc.map((item, i) => {
                                    const isActive = activeSection === item.id
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => handleTocClick(item.id)}
                                            className="legal-toc-link"
                                            data-active={isActive}
                                            aria-current={isActive ? 'true' : undefined}
                                        >
                                            <span className="legal-toc-index">{String(i + 1).padStart(2, '0')}</span>
                                            <span className="legal-toc-label">{item.label}</span>
                                        </button>
                                    )
                                })}
                            </nav>

                            <div className="legal-toc-meta">
                                {sidebarMeta.map(item => (
                                    <span key={item.label}>
                                        {item.label}: {item.value}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.aside>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="min-w-0"
                    >
                        <article className="legal-article rich-text-content">{children}</article>

                        {/* ── Contact Strip ── */}
                        <div className="legal-contact-strip">
                            <div className="legal-contact-icon">
                                <Icon icon="ph:envelope-duotone" className="w-6 h-6" />
                            </div>
                            <div className="legal-contact-body">
                                <h3 className="legal-contact-title">{contact.title}</h3>
                                <p className="legal-contact-text">{contact.description}</p>
                            </div>
                            <Link to="/contact" className="legal-contact-btn">
                                Contact Us
                                <Icon icon="ph:arrow-right" className="w-4 h-4" />
                            </Link>
                        </div>

                        <button type="button" onClick={handleBackToTop} className="legal-back-top">
                            <Icon icon="ph:arrow-up" className="w-3.5 h-3.5" />
                            Back to top
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
