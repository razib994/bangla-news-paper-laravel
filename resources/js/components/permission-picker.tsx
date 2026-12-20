import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export interface PermissionGroup {
    key: string;
    label: string;
    permissions: { name: string; label: string }[];
}

interface Props {
    groups: PermissionGroup[];
    value: string[];
    onChange: (next: string[]) => void;
    disabled?: boolean;
    /** Permissions already granted some other way (e.g. via a role): shown ticked & locked. */
    inherited?: string[];
}

export function PermissionPicker({ groups, value, onChange, disabled, inherited = [] }: Props) {
    const toggle = (name: string, on: boolean) => onChange(on ? [...new Set([...value, name])] : value.filter((p) => p !== name));
    const toggleGroup = (g: PermissionGroup, on: boolean) => {
        const names = g.permissions.map((p) => p.name);
        onChange(on ? [...new Set([...value, ...names])] : value.filter((p) => !names.includes(p)));
    };

    return (
        <div className="grid gap-4 md:grid-cols-2">
            {groups.map((g) => {
                const names = g.permissions.map((p) => p.name);
                const all = names.every((n) => value.includes(n));
                return (
                    <div key={g.key} className="rounded-lg border">
                        <div className="flex items-center justify-between border-b bg-muted/40 px-3 py-2">
                            <span className="text-sm font-semibold">{g.label}</span>
                            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
                                <Checkbox checked={all} disabled={disabled} onCheckedChange={(v) => toggleGroup(g, v === true)} />
                                All
                            </label>
                        </div>
                        <div className="space-y-2 p-3">
                            {g.permissions.map((p) => {
                                const locked = inherited.includes(p.name);
                                return (
                                    <div key={p.name} className="flex items-center gap-2">
                                        <Checkbox
                                            id={`perm-${p.name}`}
                                            checked={value.includes(p.name) || locked}
                                            disabled={disabled || locked}
                                            onCheckedChange={(v) => toggle(p.name, v === true)}
                                        />
                                        <Label htmlFor={`perm-${p.name}`} className="font-normal">
                                            {p.label}
                                            {locked && <span className="ml-1 text-xs text-muted-foreground">(via role)</span>}
                                        </Label>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
