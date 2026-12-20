import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { site } = usePage<{ site?: { site_name: string; logo: string } }>().props;
    return (
        <>
            <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md ring-2 ring-red-500/60">
                <img src={site?.logo ?? '/assets/images/logo/logo.png'} alt={site?.site_name ?? 'Logo'} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="ml-1 grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-bold tracking-tight text-white">{site?.site_name ?? 'News Admin'}</span>
                <span className="truncate text-[10px] font-semibold tracking-[0.18em] text-red-400 uppercase">Admin Panel</span>
            </div>
        </>
    );
}
