import { Icon } from '@iconify/react'
import type { ErrorComponentProps } from '@tanstack/react-router'

export default function ErrorState({ error, reset }: ErrorComponentProps) {
    return (
        <main className="relative w-full min-h-[80vh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
            <div
                className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full pointer-events-none"
                style={{ background: '#ef4444', opacity: 0.06, filter: 'blur(120px)' }}
            />

            <div className="relative z-10 flex flex-col items-center">
                <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', color: '#ef4444' }}
                >
                    <Icon icon="ph:warning-octagon-duotone" className="w-8 h-8" />
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: 'var(--text-h)' }}>
                    Something Went Wrong
                </h1>
                <p className="text-sm max-w-md leading-relaxed mb-8" style={{ color: 'var(--text)', opacity: 0.65 }}>
                    {error?.message || 'An unexpected error occurred while loading this page. Please try again.'}
                </p>

                <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border-none cursor-pointer transition-all hover:opacity-90"
                    style={{ background: 'var(--accent)', color: '#fff' }}
                >
                    <Icon icon="ph:arrow-clockwise-bold" className="w-4 h-4" />
                    Try Again
                </button>
            </div>
        </main>
    )
}
