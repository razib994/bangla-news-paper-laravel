import React, { useEffect, useRef, useState } from 'react';

interface BreakingTickerProps {
    headlines: string[];
    label?: string;
    /** scroll speed in px/second */
    speed?: number;
    onHeadlineClick?: (headline: string, index: number) => void;
}

const fade =
    'linear-gradient(90deg, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%)';

export const BreakingTicker: React.FC<BreakingTickerProps> = ({
    headlines,
    label = 'ব্রেকিং',
    speed = 70,
    onHeadlineClick
}) => {
    const groupRef = useRef<HTMLDivElement>(null);
    const [duration, setDuration] = useState(40);

    // Keep the scroll speed constant regardless of text length
    useEffect(() => {
        const el = groupRef.current;
        if (!el) return;
        const update = () => setDuration(Math.max(15, el.offsetWidth / speed));
        update();

        if ('fonts' in document) {
            (document as any).fonts?.ready.then(update);
        }

        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, [headlines, speed]);

    const group = (hidden: boolean) => (
        <div
            ref={hidden ? undefined : groupRef}
            aria-hidden={hidden || undefined}
            className="flex shrink-0 items-center gap-6 pr-6"
        >
            {headlines.map((head, i) => (
                <button
                    key={i}
                    type="button"
                    tabIndex={hidden ? -1 : 0}
                    onClick={() => onHeadlineClick?.(head, i)}
                    className="inline-flex items-center gap-2.5 text-neutral-800 dark:text-neutral-200 hover:text-red-600 dark:hover:text-red-400 font-medium text-sm transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-red-500 rounded px-1 py-0.5 whitespace-nowrap cursor-pointer"
                >
                    <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                    <span>{head}</span>
                </button>
            ))}
        </div>
    );

    return (
        <div
            role="region"
            aria-label={label}
            className="bt-ticker bg-[#fdf3f2] dark:bg-red-950/40 border-y border-[#f4d9d6] dark:border-red-900/40 shadow-xs overflow-hidden py-1.5 "
        >
            <style>{`
                @keyframes bt-scroll { 
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } 
                }
                @keyframes bt-blink  { 
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.35; transform: scale(0.75); } 
                }
                @keyframes bt-glow   { 
                    0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.45); } 
                    70%, 100% { box-shadow: 0 0 0 8px rgba(220, 38, 38, 0); } 
                }
                .bt-ticker:hover .bt-track, 
                .bt-ticker:focus-within .bt-track { 
                    animation-play-state: paused !important; 
                }
                @media (prefers-reduced-motion: reduce) {
                    .bt-track, .bt-dot { animation: none !important; }
                }
            `}</style>

            <div className="max-w-6xl mx-auto px-4 flex items-center gap-3 sm:gap-4">
                {/* Badge */}
                <div
                    className="flex items-center gap-2 bg-red-600 text-white font-bold text-xs px-3 py-1 rounded-md shrink-0 shadow-xs z-10 select-none"
                    style={{ animation: 'bt-glow 2s ease-out infinite' }}
                >
                    <span
                        className="bt-dot block w-2 h-2 rounded-full bg-white"
                        style={{ animation: 'bt-blink 1.1s ease-in-out infinite' }}
                    />
                    {label}
                </div>

                {/* Scrolling headlines */}
                <div
                    className="flex-1 min-w-0 overflow-hidden py-0.5"
                    style={{ WebkitMaskImage: fade, maskImage: fade }}
                >
                    <div
                        className="bt-track flex w-max will-change-transform"
                        style={{ animation: `bt-scroll ${duration}s linear infinite` }}
                    >
                        {group(false)}
                        {group(true)}
                    </div>
                </div>
            </div>
        </div>
    );
};