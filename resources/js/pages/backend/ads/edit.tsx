import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { AdForm, type AdRecord } from './ad-form';

export default function AdEdit({ ad, placements }: { ad: AdRecord; placements: Record<string, string> }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Advertisements', href: '/backend/ads' }, { title: 'Edit', href: '#' }]}>
            <Head title={`Edit Ad: ${ad.title}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Edit Ad</h1>
                <div className="max-w-3xl rounded-xl border p-6">
                    <AdForm ad={ad} placements={placements} />
                </div>
            </div>
        </AppLayout>
    );
}
