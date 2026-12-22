import InputError from '@/components/input-error';
import { RichTextEditor } from '@/components/rich-text-editor';
import { TagInput } from '@/components/tag-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import geo from '@/data/bd-geo.json';
import { ArticleFormData, BackendArticle, articleToForm, emptyForm } from './article-form-data';

export interface CategoryOption {
    name: string;
    label: string;
    label_bn?: string | null;
}

const selectClass = 'h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm disabled:opacity-50';

const textareaClass =
    'flex min-h-20 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30';

interface ArticleFormProps {
    article?: BackendArticle | null;
    categories: CategoryOption[];
    divisions?: { key: string; name: string; en: string }[];
}

export function ArticleForm({ article, categories, divisions = [] }: ArticleFormProps) {
    const { data, setData, post, processing, errors } = useForm<ArticleFormData>(
        { _method: article ? 'put' : 'post', ...(article ? articleToForm(article) : emptyForm) }
    );

    // Dependent dropdowns; a saved value outside the official list (older data) stays selectable.
    const withCurrent = (list: string[], current: string) => (current && !list.includes(current) ? [current, ...list] : list);
    const districtOptions = withCurrent(
        (data.division ? geo.filter((g) => g.key === data.division) : geo).flatMap((g) => g.districts.map((x) => x.name)),
        data.district,
    );
    const upazilaOptions = withCurrent(
        geo.flatMap((g) => g.districts).find((x) => x.name === data.district)?.upazilas ?? [],
        data.upazila,
    );

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        // multipart + method spoofing so the image file is sent
        post(article ? route('backend.articles.update', article.id) : route('backend.articles.store'), { forceFormData: true });
    };

    const field = (name: string, label: string, opts: { required?: boolean; type?: string; placeholder?: string; hint?: string } = {}) => (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}{opts.required && <span className="text-red-500"> *</span>}</Label>
            <Input
                id={name}
                type={opts.type ?? 'text'}
                value={data[name] as string}
                onChange={(e) => setData(name, e.target.value as never)}
                required={opts.required}
                placeholder={opts.placeholder}
            />
            {opts.hint && <p className="text-xs text-muted-foreground">{opts.hint}</p>}
            <InputError message={errors[name]} />
        </div>
    );

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">{field('title', 'Title', { required: true, placeholder: 'সংবাদের শিরোনাম' })}</div>
                {field('slug', 'Slug', { placeholder: 'auto-generated if empty', hint: 'Used in the /article/{slug} URL. Leave empty to build it from the title (Bangla letters are kept).' })}
                {field('kicker', 'Kicker')}

                <div className="grid gap-2">
                    <Label htmlFor="category">Category<span className="text-red-500"> *</span></Label>
                    <Select
                        value={data.category}
                        onValueChange={(v) => {
                            setData('category', v);
                            const cat = categories.find((c) => c.name === v);
                            if (cat) setData('category_name', cat.label_bn || cat.label);
                        }}
                    >
                        <SelectTrigger id="category" className="w-full">
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((c) => (
                                <SelectItem key={c.name} value={c.name}>{c.label_bn || c.label} ({c.label})</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.category} />
                </div>

                {field('category_name', 'Category Name (বাংলা)', { required: true, placeholder: 'জাতীয়' })}
                {field('author', 'Author', { placeholder: '৭১ বাংলা ডেস্ক' })}
                {field('read_time', 'Read Time', { placeholder: '৩ মিনিট' })}
                {field('published_at', 'Published At', { type: 'datetime-local', hint: 'The site shows this as "৩ ঘণ্টা আগে" automatically. Empty = now when published.' })}
                <div className="grid gap-2">
                    <Label htmlFor="image">Image upload</Label>
                    <Input id="image" type="file" accept="image/*" onChange={(e) => setData('image', e.target.files?.[0] ?? null)} />
                    <p className="text-xs text-muted-foreground">JPG/PNG/WebP, max 2 MB. An uploaded file overrides the Image URL.</p>
                    <InputError message={errors.image} />
                </div>
                {field('image_url', 'Or Image URL', { placeholder: 'https://… or /assets/images/photo.jpg' })}
                {(data.image || data.image_url) && (
                    <div className="md:col-span-2">
                        <img
                            src={data.image ? URL.createObjectURL(data.image as File) : (data.image_url as string)}
                            alt="Preview"
                            className="h-32 w-auto rounded-lg border object-cover"
                        />
                    </div>
                )}
                {field('views', 'Views', { type: 'number' })}
                {field('video_url', 'YouTube Video URL', { placeholder: 'https://www.youtube.com/watch?v=...', hint: 'Optional. Embedded in the article page.' })}
                <div className="grid gap-2">
                    <Label htmlFor="status">Status</Label>
                    <select id="status" className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                        <option value="published">Published</option>
                        <option value="draft">Draft (hidden from site)</option>
                    </select>
                    <InputError message={errors.status} />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="grid gap-2">
                    <Label htmlFor="division">Division</Label>
                    <select id="division" className={selectClass} value={data.division} onChange={(e) => setData((d) => ({ ...d, division: e.target.value, district: '', upazila: '' }))}>
                        <option value="">— Auto from district / none —</option>
                        {divisions.map((d) => <option key={d.key} value={d.key}>{d.name} ({d.en})</option>)}
                    </select>
                    <p className="text-xs text-muted-foreground">Shown on the homepage Bangladesh map. Left empty, it is filled from the district.</p>
                    <InputError message={errors.division} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="district">District / Upazila</Label>
                    <select
                        id="district"
                        className={selectClass}
                        value={data.district}
                        onChange={(e) => {
                            const district = e.target.value;
                            const division = geo.find((g) => g.districts.some((x) => x.name === district))?.key;
                            setData((d) => ({ ...d, district, upazila: '', division: division ?? d.division }));
                        }}
                    >
                        <option value="">— District —</option>
                        {districtOptions.map((x) => <option key={x} value={x}>{x}</option>)}
                    </select>
                    <select id="upazila" className={selectClass} value={data.upazila} disabled={!data.district} onChange={(e) => setData('upazila', e.target.value)}>
                        <option value="">— Upazila —</option>
                        {upazilaOptions.map((x) => <option key={x} value={x}>{x}</option>)}
                    </select>
                    <InputError message={errors.district || errors.upazila} />
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <textarea
                    id="excerpt"
                    className={textareaClass}
                    rows={3}
                    value={data.excerpt}
                    onChange={(e) => setData('excerpt', e.target.value)}
                    placeholder="Short summary shown in listings..."
                />
                <InputError message={errors.excerpt} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="content">Content</Label>
                <RichTextEditor value={data.content} onChange={(html) => setData('content', html)} />
                <InputError message={errors.content} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="tags">Tags</Label>
                <TagInput value={data.tags} onChange={(v) => setData('tags', v)} />
                <p className="text-xs text-muted-foreground">Add several: press Enter or comma after each (max 10).</p>
                <InputError message={errors.tags} />
            </div>

            <div className="flex flex-wrap gap-6">
                {([
                    ['is_lead', 'Featured (Lead)'],
                    ['is_top', 'First story (pinned top of homepage)'],
                    ['is_breaking', 'Breaking'],
                    ['is_live', 'Live'],
                ] as const).map(([key, label]) => (
                    <div key={key} className="flex items-center gap-2">
                        <Checkbox
                            id={key}
                            checked={data[key]}
                            onCheckedChange={(v) => setData(key, v === true)}
                        />
                        <Label htmlFor={key} className="font-normal">{label}</Label>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : (article ? 'Update Article' : 'Create Article')}</Button>
                <Button type="button" variant="outline" asChild>
                    <Link href={route('backend.articles.index')}>Cancel</Link>
                </Button>
            </div>
        </form>
    );
}
