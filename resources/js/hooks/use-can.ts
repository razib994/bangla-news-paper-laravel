import { usePage } from '@inertiajs/react';

/** can('articles.edit') → true when the signed-in user holds it (Super Admin holds everything). */
export function useCan() {
    const { auth } = usePage<{ auth?: { can?: string[] } }>().props;
    const list = auth?.can ?? [];
    return (permission?: string) => !permission || list.includes('*') || list.includes(permission);
}
