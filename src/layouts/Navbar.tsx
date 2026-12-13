import { Link, useRouterState } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import { motion, AnimatePresence } from 'motion/react'
import logoLight from '../assets/logo-light.png'
import logoDark from '../assets/logo-dark.png'

const NAV_LINKS = [
    { to: '/', label: 'Home', icon: 'ph:house-duotone' },
    { to: '/about', label: 'About', icon: 'ph:user-duotone' },
    {
        label: 'Work',
        icon: 'ph:folder-open-duotone',
        subLinks: [
            { to: '/work', label: 'Projects', icon: 'ph:squares-four-duotone' },
            { to: '/certificates', label: 'Achievements', icon: 'ph:seal-check-duotone' },
        ]
    },
    { to: '/album', label: 'Gallery', icon: 'ph:images-duotone' },
    { to: '/contact', label: 'Contact', icon: 'ph:envelope-duotone' },
]

// Primary mobile nav items — 4 items + 1 "More" button = 5 slots (clean & spacious)
const MOBILE_PRIMARY = [
    { to: '/', label: 'Home', icon: 'ph:house-duotone' },
    { to: '/about', label: 'About', icon: 'ph:user-duotone' },
    { to: '/work', label: 'Work', icon: 'ph:squares-four-duotone' },
    { to: '/contact', label: 'Contact', icon: 'ph:envelope-duotone' },
]

// Secondary links shown in the "More" bottom sheet
const MOBILE_MORE = [
    { to: '/certificates', label: 'Certificates', icon: 'ph:seal-check-duotone' },
    { to: '/album', label: 'Gallery', icon: 'ph:images-duotone' },
    { to: '/privacy', label: 'Privacy Policy', icon: 'ph:shield-check-duotone' },
    { to: '/terms', label: 'Terms of Service', icon: 'ph:scroll-duotone' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [workOpen, setWorkOpen] = useState(false)
    const [moreOpen, setMoreOpen] = useState(false)
    const workRef = useRef<HTMLLIElement>(null)
    const routerState = useRouterState()
    const currentPath = routerState.location.pathname

    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
            if (saved) return saved
            return 'dark'
        }
        return 'dark'
    })

    // Apply theme class to <html>
    useEffect(() => {
        const root = document.documentElement
        if (theme === 'dark') {
            root.classList.add('dark')
            root.classList.remove('light')
        } else {
            root.classList.add('light')
            root.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    // Track scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Close dropdown when clicking outside
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (workRef.current && !workRef.current.contains(e.target as Node)) {
                setWorkOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    // Close "More" sheet on route change
    useEffect(() => {
        setMoreOpen(false)
    }, [currentPath])

    // Lock body scroll when More sheet is open
    useEffect(() => {
        if (moreOpen) {
            document.body.style.overflow = 'hidden'
            return () => { document.body.style.overflow = '' }
        }
    }, [moreOpen])

    /**
     * View Transitions API split-screen theme wipe
     */
    const handleToggleTheme = () => {
        const oldTheme = theme
        const newTheme = oldTheme === 'dark' ? 'light' : 'dark'
        const root = document.documentElement

        root.classList.add(`vt-from-${oldTheme}`)

        const applyTheme = () => {
            setTheme(newTheme)
            root.classList.remove('dark', 'light')
            root.classList.add(newTheme)
            localStorage.setItem('theme', newTheme)
        }

        if ('startViewTransition' in document) {
            const transition = (document as any).startViewTransition(applyTheme)
            transition.finished.finally(() => {
                root.classList.remove(`vt-from-${oldTheme}`)
            })
        } else {
            applyTheme()
            root.classList.remove(`vt-from-${oldTheme}`)
        }
    }

    const isWorkActive = currentPath === '/work' || currentPath === '/certificates'

    return (
        <>
            {/* ─────────── TOP NAVBAR (Desktop) — Glossy & Animated ─────────── */}
            <motion.nav
                className={`navbar fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-500 ${
                    scrolled ? 'nav-scrolled' : 'nav-top'
                }`}
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    background: scrolled
                        ? theme === 'dark'
                            ? 'rgba(3, 8, 12, 0.72)'
                            : 'rgba(248, 250, 252, 0.72)'
                        : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px) saturate(200%)' : 'none',
                    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
                    boxShadow: scrolled
                        ? theme === 'dark'
                            ? '0 8px 32px rgba(0,0,0,0.4), 0 1px 0 rgba(0,245,255,0.06)'
                            : '0 8px 32px rgba(0,0,0,0.08)'
                        : 'none',
                }}
            >
                <div className="max-w-[1200px] mx-auto px-6 h-[64px] flex items-center justify-between">

                    {/* ─── Logo with glow ─── */}
                    <Link to="/" className="flex items-center gap-3 no-underline group" style={{ textDecoration: 'none' }}>
                        <div className="relative">
                            <motion.div
                                className="absolute inset-0 rounded-xl"
                                style={{ background: 'var(--accent)', filter: 'blur(10px)' }}
                                animate={{ opacity: [0, 0.4, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <img
                                src={theme === 'dark' ? logoDark : logoLight}
                                alt="Andri Creative"
                                className="h-8 w-auto object-contain relative transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <span
                            className="hidden sm:inline font-extrabold text-[15px] tracking-tight"
                            style={{
                                background: 'linear-gradient(135deg, var(--text-h) 0%, var(--accent) 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            Andri Creative
                        </span>
                    </Link>

                    {/* ─── Desktop Nav Links ─── */}
                    <ul className="hidden md:flex list-none m-0 p-0 items-center gap-1">
                        {NAV_LINKS.map((link) =>
                                link.subLinks ? (
                                    <li key={link.label} className="relative" ref={workRef}>
                                        <button
                                            onClick={() => setWorkOpen(v => !v)}
                                            className="nav-pill flex items-center gap-1.5 cursor-pointer border-none"
                                            style={{
                                                color: isWorkActive ? 'var(--accent)' : 'var(--text-h)',
                                                opacity: isWorkActive ? 1 : 0.85,
                                                background: isWorkActive
                                                    ? theme === 'dark'
                                                        ? 'rgba(0,245,255,0.1)'
                                                        : 'rgba(2,132,199,0.08)'
                                                    : 'transparent',
                                                padding: '7px 16px',
                                                borderRadius: '99px',
                                                fontSize: '13.5px',
                                                fontWeight: isWorkActive ? 600 : 500,
                                                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                                boxShadow: isWorkActive
                                                    ? theme === 'dark'
                                                        ? 'inset 0 0 0 1px rgba(0,245,255,0.2), 0 0 12px rgba(0,245,255,0.08)'
                                                        : 'inset 0 0 0 1px rgba(2,132,199,0.15)'
                                                    : 'none',
                                            }}
                                        >
                                            {link.label}
                                            <motion.div
                                                animate={{ rotate: workOpen ? 180 : 0 }}
                                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            >
                                                <Icon
                                                    icon="ph:caret-down-bold"
                                                    className="w-3 h-3"
                                                    style={{ opacity: 0.6 }}
                                                />
                                            </motion.div>
                                        </button>

                                        {/* Animated Dropdown */}
                                        <AnimatePresence>
                                            {workOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: 'calc(100% + 10px)',
                                                        left: '50%',
                                                        marginLeft: -100,
                                                        width: '200px',
                                                        padding: '8px',
                                                        borderRadius: '16px',
                                                        border: '1px solid var(--border)',
                                                        background: theme === 'dark'
                                                            ? 'rgba(5, 12, 20, 0.92)'
                                                            : 'rgba(255, 255, 255, 0.96)',
                                                        backdropFilter: 'blur(24px) saturate(180%)',
                                                        boxShadow: theme === 'dark'
                                                            ? '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,245,255,0.06), inset 0 1px 0 rgba(255,255,255,0.04)'
                                                            : '0 20px 60px rgba(0,0,0,0.12)',
                                                        zIndex: 50,
                                                        overflow: 'hidden',
                                                    }}
                                                >
                                                    {link.subLinks.map((sub, i) => {
                                                        const isActive = currentPath === sub.to
                                                        return (
                                                            <motion.div
                                                                key={sub.to}
                                                                initial={{ opacity: 0, x: -10 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: i * 0.05 + 0.05 }}
                                                            >
                                                                <Link
                                                                    to={sub.to}
                                                                    onClick={() => setWorkOpen(false)}
                                                                    style={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: '10px',
                                                                        padding: '10px 14px',
                                                                        borderRadius: '10px',
                                                                        fontSize: '13.5px',
                                                                        fontWeight: isActive ? 600 : 500,
                                                                        color: isActive ? 'var(--accent)' : 'var(--text)',
                                                                        background: isActive
                                                                            ? theme === 'dark'
                                                                                ? 'rgba(0,245,255,0.08)'
                                                                                : 'rgba(2,132,199,0.06)'
                                                                            : 'transparent',
                                                                        textDecoration: 'none',
                                                                        transition: 'all 0.2s ease',
                                                                    }}
                                                                    className="dropdown-item"
                                                                >
                                                                    <Icon icon={sub.icon} style={{ width: 16, height: 16, flexShrink: 0 }} />
                                                                    {sub.label}
                                                                </Link>
                                                            </motion.div>
                                                        )
                                                    })}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </li>
                                ) : (
                                    <li key={link.to}>
                                        <Link
                                            to={link.to!}
                                            className="nav-pill"
                                            style={{
                                                display: 'inline-block',
                                                padding: '7px 16px',
                                                borderRadius: '99px',
                                                fontSize: '13.5px',
                                                fontWeight: currentPath === link.to ? 600 : 500,
                                                color: currentPath === link.to ? 'var(--accent)' : 'var(--text-h)',
                                                opacity: currentPath === link.to ? 1 : 0.85,
                                                background: currentPath === link.to
                                                    ? theme === 'dark'
                                                        ? 'rgba(0,245,255,0.1)'
                                                        : 'rgba(2,132,199,0.08)'
                                                    : 'transparent',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                                letterSpacing: '0.01em',
                                                boxShadow: currentPath === link.to
                                                    ? theme === 'dark'
                                                        ? 'inset 0 0 0 1px rgba(0,245,255,0.2), 0 0 12px rgba(0,245,255,0.08)'
                                                        : 'inset 0 0 0 1px rgba(2,132,199,0.15)'
                                                    : 'none',
                                            }}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                )
                            )}
                    </ul>

                    {/* ─── Right Side Actions ─── */}
                    <div className="flex items-center gap-3">
                        {/* Separator */}
                        <div className="hidden md:block" style={{ width: 1, height: 20, background: 'var(--border)' }} />

                        {/* Theme Toggle — Glossy */}
                        <button
                            onClick={handleToggleTheme}
                            aria-label="Toggle Theme"
                            className="theme-btn flex items-center justify-center cursor-pointer"
                            style={{
                                width: 38,
                                height: 38,
                                borderRadius: '12px',
                                border: '1px solid var(--border)',
                                background: theme === 'dark'
                                    ? 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)'
                                    : 'linear-gradient(135deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.01) 100%)',
                                backdropFilter: 'blur(8px)',
                                color: 'var(--text-h)',
                                transition: 'all 0.3s ease',
                                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
                            }}
                        >
                            <motion.div
                                key={theme}
                                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {theme === 'dark' ? (
                                    <Icon icon="ph:sun-duotone" style={{ width: 18, height: 18, color: '#fbbf24' }} />
                                ) : (
                                    <Icon icon="ph:moon-duotone" style={{ width: 18, height: 18, color: '#6366f1' }} />
                                )}
                            </motion.div>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* ─────────── BOTTOM NAV BAR — Active Bubble Style (Mobile only) ─────────── */}
            <nav
                className="md:hidden fixed bottom-0 left-0 right-0 z-[200]"
                style={{
                    background: theme === 'dark'
                        ? 'rgba(3, 8, 12, 0.92)'
                        : 'rgba(248, 250, 252, 0.95)',
                    backdropFilter: 'blur(28px) saturate(200%)',
                    borderTop: '1px solid var(--border)',
                    boxShadow: theme === 'dark'
                        ? '0 -8px 32px rgba(0,0,0,0.5), 0 -1px 0 rgba(0,245,255,0.08)'
                        : '0 -8px 32px rgba(0,0,0,0.06)',
                    paddingBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <div
                    className="flex items-end justify-around"
                    style={{ padding: '6px 4px 4px' }}
                >
                    {MOBILE_PRIMARY.map(link => {
                        const isActive = currentPath === link.to
                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="bottom-nav-item flex flex-col items-center no-underline"
                                style={{
                                    textDecoration: 'none',
                                    flex: 1,
                                    position: 'relative',
                                    transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                }}
                            >
                                {/* Active bubble — bulatan background di belakang icon */}
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: isActive
                                            ? theme === 'dark'
                                                ? 'rgba(0, 245, 255, 0.15)'
                                                : 'rgba(2, 132, 199, 0.12)'
                                            : 'transparent',
                                        border: isActive
                                            ? `1px solid ${theme === 'dark' ? 'rgba(0,245,255,0.3)' : 'rgba(2,132,199,0.25)'}`
                                            : '1px solid transparent',
                                        boxShadow: isActive
                                            ? theme === 'dark'
                                                ? '0 0 10px rgba(0,245,255,0.2), inset 0 0 8px rgba(0,245,255,0.05)'
                                                : '0 0 8px rgba(2,132,199,0.12)'
                                            : 'none',
                                        transform: isActive ? 'translateY(-3px) scale(1.05)' : 'translateY(0) scale(1)',
                                        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                        marginBottom: isActive ? 1 : 0,
                                    }}
                                >
                                    <Icon
                                        icon={isActive ? link.icon.replace('-duotone', '-bold') : link.icon}
                                        style={{
                                            width: isActive ? 20 : 18,
                                            height: isActive ? 20 : 18,
                                            color: isActive
                                                ? 'var(--accent)'
                                                : theme === 'dark'
                                                    ? 'rgba(148, 163, 184, 0.6)'
                                                    : 'rgba(100, 116, 139, 0.6)',
                                            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                        }}
                                    />
                                </div>

                                {/* Label */}
                                <span
                                    style={{
                                        fontSize: '9px',
                                        fontWeight: isActive ? 700 : 500,
                                        color: isActive
                                            ? 'var(--accent)'
                                            : theme === 'dark'
                                                ? 'rgba(148, 163, 184, 0.5)'
                                                : 'rgba(100, 116, 139, 0.5)',
                                        letterSpacing: '0.02em',
                                        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                        lineHeight: 1,
                                        marginTop: 3,
                                        opacity: isActive ? 1 : 0.7,
                                    }}
                                >
                                    {link.label}
                                </span>

                                {/* Active dot indicator */}
                                {isActive && (
                                    <span
                                        style={{
                                            position: 'absolute',
                                            bottom: -2,
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            width: 4,
                                            height: 4,
                                            borderRadius: '50%',
                                            background: 'var(--accent)',
                                            boxShadow: '0 0 6px var(--accent)',
                                        }}
                                    />
                                )}
                            </Link>
                        )
                    })}

                    {/* ─── More Button (Active Bubble style) ─── */}
                    <button
                        onClick={() => setMoreOpen(v => !v)}
                        className="bottom-nav-item flex flex-col items-center cursor-pointer border-none"
                        style={{
                            flex: 1,
                            position: 'relative',
                            background: 'transparent',
                            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        }}
                    >
                        {/* Bubble */}
                        <div
                            style={{
                                width: 36,
                                height: 36,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: moreOpen
                                    ? theme === 'dark'
                                        ? 'rgba(0, 245, 255, 0.15)'
                                        : 'rgba(2, 132, 199, 0.12)'
                                    : 'transparent',
                                border: moreOpen
                                    ? `1px solid ${theme === 'dark' ? 'rgba(0,245,255,0.3)' : 'rgba(2,132,199,0.25)'}`
                                    : '1px solid transparent',
                                boxShadow: moreOpen
                                    ? theme === 'dark'
                                        ? '0 0 10px rgba(0,245,255,0.2), inset 0 0 8px rgba(0,245,255,0.05)'
                                        : '0 0 8px rgba(2,132,199,0.12)'
                                    : 'none',
                                transform: moreOpen ? 'translateY(-3px) scale(1.05)' : 'translateY(0) scale(1)',
                                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                marginBottom: moreOpen ? 1 : 0,
                            }}
                        >
                            <Icon
                                icon={moreOpen ? 'ph:x-bold' : 'ph:dots-three-outline-vertical-duotone'}
                                style={{
                                    width: moreOpen ? 20 : 18,
                                    height: moreOpen ? 20 : 18,
                                    color: moreOpen
                                        ? 'var(--accent)'
                                        : theme === 'dark'
                                            ? 'rgba(148, 163, 184, 0.6)'
                                            : 'rgba(100, 116, 139, 0.6)',
                                    transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                }}
                            />
                        </div>

                        {/* Label */}
                        <span
                            style={{
                                fontSize: '9px',
                                fontWeight: moreOpen ? 700 : 500,
                                color: moreOpen
                                    ? 'var(--accent)'
                                    : theme === 'dark'
                                        ? 'rgba(148, 163, 184, 0.5)'
                                        : 'rgba(100, 116, 139, 0.5)',
                                letterSpacing: '0.02em',
                                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
                                lineHeight: 1,
                                marginTop: 3,
                                opacity: moreOpen ? 1 : 0.7,
                            }}
                        >
                            More
                        </span>

                        {/* Active dot */}
                        {moreOpen && (
                            <span
                                style={{
                                    position: 'absolute',
                                    bottom: -2,
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: 4,
                                    height: 4,
                                    borderRadius: '50%',
                                    background: 'var(--accent)',
                                    boxShadow: '0 0 6px var(--accent)',
                                }}
                            />
                        )}
                    </button>
                </div>
            </nav>

            {/* ─────────── MORE BOTTOM SHEET (Mobile only) ─────────── */}
            {/* Backdrop */}
            <div
                onClick={() => setMoreOpen(false)}
                className="md:hidden"
                style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 199,
                    background: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    opacity: moreOpen ? 1 : 0,
                    pointerEvents: moreOpen ? 'auto' : 'none',
                    transition: 'opacity 0.3s ease',
                }}
            />
            {/* Sheet */}
            <div
                className="md:hidden"
                style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 201,
                    transform: moreOpen ? 'translateY(0)' : 'translateY(100%)',
                    transition: 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
                    paddingBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <div
                    style={{
                        background: theme === 'dark'
                            ? 'rgba(5, 12, 20, 0.96)'
                            : 'rgba(248, 250, 252, 0.98)',
                        backdropFilter: 'blur(32px) saturate(200%)',
                        borderTop: '1px solid var(--border)',
                        borderTopLeftRadius: '24px',
                        borderTopRightRadius: '24px',
                        boxShadow: theme === 'dark'
                            ? '0 -20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,245,255,0.06)'
                            : '0 -20px 60px rgba(0,0,0,0.12)',
                        overflow: 'hidden',
                    }}
                >
                    {/* Drag handle */}
                    <div className="flex justify-center pt-3 pb-1">
                        <span
                            style={{
                                width: 36,
                                height: 4,
                                borderRadius: '4px',
                                background: theme === 'dark'
                                    ? 'rgba(255,255,255,0.15)'
                                    : 'rgba(0,0,0,0.12)',
                            }}
                        />
                    </div>

                    {/* Header */}
                    <div className="px-5 pt-2 pb-3">
                        <p
                            style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase' as const,
                                color: 'var(--text)',
                                opacity: 0.5,
                                margin: 0,
                            }}
                        >
                            More
                        </p>
                    </div>

                    {/* Link grid */}
                    <div
                        className="grid px-3 pb-4"
                        style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px' }}
                    >
                        {MOBILE_MORE.map(link => {
                            const isActive = currentPath === link.to
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setMoreOpen(false)}
                                    className="more-sheet-item"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '14px 16px',
                                        borderRadius: '14px',
                                        textDecoration: 'none',
                                        background: isActive ? 'var(--accent-bg)' : 'transparent',
                                        border: '1px solid',
                                        borderColor: isActive ? 'var(--accent-border)' : 'transparent',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            background: isActive
                                                ? 'var(--accent-bg)'
                                                : theme === 'dark'
                                                    ? 'rgba(255,255,255,0.06)'
                                                    : 'rgba(0,0,0,0.04)',
                                        }}
                                    >
                                        <Icon
                                            icon={link.icon}
                                            style={{
                                                width: 22,
                                                height: 22,
                                                color: isActive ? 'var(--accent)' : 'var(--text)',
                                            }}
                                        />
                                    </div>
                                    <span
                                        style={{
                                            fontSize: '14px',
                                            fontWeight: isActive ? 600 : 500,
                                            color: isActive ? 'var(--accent)' : 'var(--text)',
                                            letterSpacing: '0.01em',
                                        }}
                                    >
                                        {link.label}
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* ─── Hover style injection ─── */}
            <style>{`
                .nav-pill {
                    position: relative;
                    overflow: hidden;
                }
                .nav-pill::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%);
                    transform: translateX(-100%);
                    transition: transform 0.6s ease;
                    pointer-events: none;
                }
                .nav-pill:hover::before {
                    transform: translateX(100%);
                }
                .nav-pill:hover {
                    color: var(--text-h) !important;
                    background: rgba(127,127,127,0.08) !important;
                }
                .dropdown-item:hover {
                    color: var(--accent) !important;
                    background: var(--accent-bg) !important;
                }
                .theme-btn:hover {
                    border-color: var(--accent-border) !important;
                    background: var(--accent-bg) !important;
                    box-shadow: 0 0 16px rgba(0,245,255,0.1) !important;
                }
                .bottom-nav-item:active {
                    transform: scale(0.93);
                }
                .more-sheet-item:active {
                    transform: scale(0.97);
                }
            `}</style>
        </>
    )
}
