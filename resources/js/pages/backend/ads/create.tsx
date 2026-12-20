import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { AdForm } from './ad-form';

export default function AdCreate({ placements }: { placements: Record<string, string> }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Advertisements', href: '/backend/ads' }, { title: 'Create', href: '#' }]}>
            <Head title="Create Ad" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Create Ad</h1>
                <div className="max-w-3xl rounded-xl border p-6">
                    <AdForm placements={placements} />
                </div>
            </div>
        </AppLayout>
    );
}
