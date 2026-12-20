import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { VideoForm } from './video-form';

export default function VideoCreate({ base, type }: { base: string; type: string }) {
    const noun = type === 'short' ? 'Short' : 'Video';
    return (
        <AppLayout breadcrumbs={[{ title: `${noun}s`, href: `/backend/${base}` }, { title: 'Add', href: '#' }]}>
            <Head title={`Add ${noun}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">Add {noun}</h1>
                <div className="max-w-2xl rounded-xl border p-6"><VideoForm base={base} type={type} /></div>
            </div>
        </AppLayout>
    );
}
