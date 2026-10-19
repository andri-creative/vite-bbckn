import { Link } from '@tanstack/react-router'
import { Icon } from '@iconify/react'

export default function NotFound() {
    return (
        <main className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
            <div
                className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full pointer-events-none"
                style={{ background: 'var(--accent)', opacity: 0.05, filter: 'blur(120px)' }}
            />

            <div className="relative z-10 flex flex-col items-center">
                <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)', color: 'var(--accent)' }}
                >
                    <Icon icon="ph:compass-tool-duotone" className="w-8 h-8" />
                </div>

                <span
                    className="text-[11px] font-bold tracking-[0.2em] uppercase mb-3"
                    style={{ color: 'var(--accent)' }}
                >
                    Error 404
                </span>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: 'var(--text-h)' }}>
                    Page Not Found
                </h1>
                <p className="text-sm max-w-md leading-relaxed mb-8" style={{ color: 'var(--text)', opacity: 0.65 }}>
                    The page you are looking for does not exist or has been moved. Let's get you back on track.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold no-underline transition-all hover:opacity-90"
                        style={{ background: 'var(--accent)', color: '#fff' }}
                    >
                        <Icon icon="ph:house-bold" className="w-4 h-4" />
                        Back Home
                    </Link>
                    <Link
                        to="/work"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold no-underline transition-all hover:opacity-90"
                        style={{ background: 'var(--accent-bg)', color: 'var(--text-h)', border: '1px solid var(--border)' }}
                    >
                        <Icon icon="ph:squares-four-bold" className="w-4 h-4" />
                        View Projects
                    </Link>
                </div>
            </div>
        </main>
    )
}
