import { X } from 'lucide-react';
import { useState } from 'react';

interface TagInputProps {
    /** Comma-separated tag names (the form value sent to the server). */
    value: string;
    onChange: (value: string) => void;
}

const parse = (value: string) => value.split(',').map((t) => t.trim()).filter(Boolean);

/** Type a tag and press Enter or comma; click × or Backspace to remove. Up to 10 tags. */
export function TagInput({ value, onChange }: TagInputProps) {
    const [text, setText] = useState('');
    const tags = parse(value);

    const add = (raw: string) => {
        const names = raw.split(',').map((t) => t.trim()).filter(Boolean);
        const next = [...tags];
        for (const n of names) if (next.length < 10 && !next.some((t) => t.toLowerCase() === n.toLowerCase())) next.push(n);
        onChange(next.join(','));
        setText('');
    };

    return (
        <div className="flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border border-input px-2 py-1.5 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            {tags.map((t) => (
                <span key={t} className="flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950 dark:text-red-300">
                    {t}
                    <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(tags.filter((x) => x !== t).join(','))}>
                        <X className="h-3 w-3" />
                    </button>
                </span>
            ))}
            <input
                id="tags"
                value={text}
                disabled={tags.length >= 10}
                placeholder={tags.length >= 10 ? 'Maximum 10 tags' : tags.length ? '' : 'Type a tag, press Enter'}
                className="min-w-32 flex-1 bg-transparent text-sm outline-none"
                onChange={(e) => (e.target.value.includes(',') ? add(e.target.value) : setText(e.target.value))}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault(); // don't submit the article form
                        add(text);
                    } else if (e.key === 'Backspace' && !text && tags.length) onChange(tags.slice(0, -1).join(','));
                }}
                onBlur={() => text && add(text)}
            />
        </div>
    );
}
