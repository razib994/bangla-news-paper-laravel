import { FlashMessage } from '@/components/flash-message';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface Props {
    settings: Record<string, string>;
    logo: string;
    footerLogo: string;
    hasCustomLogo: boolean;
    hasCustomFooterLogo: boolean;
}

export default function SiteSettings({ settings, logo, footerLogo, hasCustomLogo, hasCustomFooterLogo }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        ...settings,
        logo: null as File | null,
        footer_logo: null as File | null,
        remove_logo: false as boolean,
        remove_footer_logo: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('backend.site-settings.update'), { forceFormData: true, preserveScroll: true });
    };

    const text = (name: string, label: string, opts: { type?: string; placeholder?: string; wide?: boolean } = {}) => (
        <div className={`grid gap-2 ${opts.wide ? 'md:col-span-2' : ''}`}>
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} type={opts.type ?? 'text'} placeholder={opts.placeholder} value={(data as Record<string, unknown>)[name] as string ?? ''} onChange={(e) => setData(name as never, e.target.value as never)} />
            <InputError message={(errors as Record<string, string>)[name]} />
        </div>
    );

    const logoField = (name: 'logo' | 'footer_logo', label: string, current: string, custom: boolean, dark: boolean) => (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <div className={`flex min-h-20 items-center justify-center rounded border p-3 ${dark ? 'bg-neutral-900' : 'bg-white'}`}>
                <img src={current} alt="" className="max-h-16 w-auto object-contain" />
            </div>
            <Input id={name} type="file" accept="image/*" onChange={(e) => setData(name, e.target.files?.[0] ?? null)} />
            <InputError message={(errors as Record<string, string>)[name]} />
            {custom && (
                <div className="flex items-center gap-2">
                    <Checkbox id={`rm_${name}`} checked={data[`remove_${name}` as 'remove_logo']} onCheckedChange={(v) => setData(`remove_${name}` as 'remove_logo', v === true)} />
                    <Label htmlFor={`rm_${name}`} className="font-normal">Remove custom image (use default)</Label>
                </div>
            )}
        </div>
    );

    return (
        <AppLayout breadcrumbs={[{ title: 'Site Settings', href: '/backend/site-settings' }]}>
            <Head title="Site Settings" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <Heading title="Site Settings" description="Header logo, footer information and social links shown on the public site" />
                <FlashMessage />
                <form onSubmit={submit} className="max-w-3xl space-y-8">
                    <section className="space-y-4 rounded-xl border p-6">
                        <h2 className="font-semibold">Branding</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            {text('site_name', 'Site name')}
                            {text('tagline', 'Tagline (optional)')}
                            {logoField('logo', 'Header logo (shown in full, not cropped)', logo, hasCustomLogo, false)}
                            {logoField('footer_logo', 'Footer logo (defaults to header logo)', footerLogo, hasCustomFooterLogo, true)}
                        </div>
                    </section>

                    <section className="space-y-4 rounded-xl border p-6">
                        <h2 className="font-semibold">Footer – editorial & contact</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            {text('editor_name', 'Acting editor')}
                            {text('publisher_name', 'Publisher')}
                            {text('address', 'Address', { wide: true })}
                            {text('phone', 'Phone')}
                            {text('email', 'Email', { type: 'email' })}
                            {text('copyright_text', 'Copyright line', { wide: true })}
                        </div>
                    </section>

                    <section className="space-y-4 rounded-xl border p-6">
                        <h2 className="font-semibold">Social links <span className="text-xs font-normal text-muted-foreground">(leave empty to hide the icon)</span></h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            {text('facebook_url', 'Facebook', { type: 'url', placeholder: 'https://facebook.com/…' })}
                            {text('youtube_url', 'YouTube', { type: 'url', placeholder: 'https://youtube.com/…' })}
                            {text('twitter_url', 'Twitter / X', { type: 'url' })}
                            {text('instagram_url', 'Instagram', { type: 'url' })}
                            {text('linkedin_url', 'LinkedIn', { type: 'url' })}
                        </div>
                    </section>

                    <Button type="submit" disabled={processing}>{processing ? 'Saving...' : 'Save settings'}</Button>
                </form>
            </div>
        </AppLayout>
    );
}
