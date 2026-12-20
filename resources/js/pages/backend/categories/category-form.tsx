import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface CategoryFormData {
    [key: string]: string | number | boolean | null | undefined;
    name: string;
    label: string;
    label_bn: string;
    sort_order: number | string;
    is_active: boolean;
}

interface CategoryRecord {
    id: number;
    name: string;
    label: string;
    label_bn?: string | null;
    sort_order?: number;
    is_active?: boolean;
}

const emptyForm: CategoryFormData = {
    name: '',
    label: '',
    label_bn: '',
    sort_order: 0,
    is_active: true,
};

interface CategoryFormProps {
    category?: CategoryRecord | null;
}

export function CategoryForm({ category }: CategoryFormProps) {
    const { data, setData, post, put, processing, errors } = useForm<CategoryFormData>(
        category
            ? {
                  name: category.name ?? '',
                  label: category.label ?? '',
                  label_bn: category.label_bn ?? '',
                  sort_order: category.sort_order ?? 0,
                  is_active: category.is_active ?? true,
              }
            : { ...emptyForm }
    );

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (category) {
            put(route('backend.categories.update', category.id));
        } else {
            post(route('backend.categories.store'));
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="name">Name (slug)<span className="text-red-500"> *</span></Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        placeholder="e.g. national"
                        disabled={!!category}
                    />
                    <p className="text-xs text-muted-foreground">Lowercase slug stored in articles.category. Cannot be changed after creation.</p>
                    <InputError message={errors.name} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="label">Label<span className="text-red-500"> *</span></Label>
                    <Input
                        id="label"
                        value={data.label}
                        onChange={(e) => setData('label', e.target.value)}
                        required
                        placeholder="e.g. National"
                    />
                    <InputError message={errors.label} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="label_bn">Label (বাংলা)</Label>
                    <Input
                        id="label_bn"
                        value={data.label_bn}
                        onChange={(e) => setData('label_bn', e.target.value)}
                        placeholder="জাতীয়"
                    />
                    <InputError message={errors.label_bn} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="sort_order">Sort Order</Label>
                    <Input
                        id="sort_order"
                        type="number"
                        min={0}
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', e.target.value)}
                    />
                    <InputError message={errors.sort_order} />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <Checkbox
                    id="is_active"
                    checked={data.is_active === true}
                    onCheckedChange={(v) => setData('is_active', v === true)}
                />
                <Label htmlFor="is_active" className="font-normal">Active (visible in article forms)</Label>
            </div>

            <div className="flex items-center gap-3">
                <Button type="submit" disabled={processing}>{processing ? 'Saving...' : (category ? 'Update Category' : 'Create Category')}</Button>
                <Button type="button" variant="outline" asChild>
                    <Link href={route('backend.categories.index')}>Cancel</Link>
                </Button>
            </div>
        </form>
    );
}
