import { usePage } from '@inertiajs/react';

export function FlashMessage() {
    const { flash } = usePage<{ flash?: { success?: string | null; error?: string | null } }>().props;
    if (!flash?.success && !flash?.error) return null;
    const ok = !!flash.success;
    return (
        <div className={`rounded-md border px-4 py-2 text-sm ${ok ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200' : 'border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200'}`}>
            {flash.success ?? flash.error}
        </div>
    );
}
