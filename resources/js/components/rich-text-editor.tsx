import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import { CharacterCount, Placeholder } from '@tiptap/extensions';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Eraser,
    Heading2,
    Heading3,
    ImagePlus,
    Italic,
    Link2,
    List,
    ListOrdered,
    Minus,
    Quote,
    Redo2,
    Strikethrough,
    Underline,
    Undo2,
} from 'lucide-react';
import { useRef, useState } from 'react';

interface RichTextEditorProps {
    value: string;
    onChange: (html: string) => void;
}

const xsrf = () => decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? '');

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [uploadError, setUploadError] = useState('');

    const editor = useEditor({
        extensions: [
            StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false } }),
            TextAlign.configure({ types: ['heading', 'paragraph', 'blockquote'] }),
            Image,
            Placeholder.configure({ placeholder: 'এখানে সংবাদ লিখুন…' }),
            CharacterCount,
        ],
        content: value,
        onUpdate: ({ editor }) => onChange(editor.isEmpty ? '' : editor.getHTML()),
        editorProps: {
            attributes: { class: 'rich-content min-h-64 max-h-[36rem] overflow-y-auto px-4 py-3 text-base outline-none' },
        },
    });

    if (!editor) return null;

    const setLink = () => {
        const url = window.prompt('Link URL', editor.getAttributes('link').href ?? 'https://');
        if (url === null) return;
        if (url === '') editor.chain().focus().unsetLink().run();
        else editor.chain().focus().setLink({ href: url }).run();
    };

    const uploadImage = async (file: File) => {
        setUploadError('');
        const body = new FormData();
        body.append('image', file);
        const res = await fetch('/backend/articles/image', {
            method: 'POST',
            body,
            headers: { Accept: 'application/json', 'X-XSRF-TOKEN': xsrf() },
        });
        if (!res.ok) {
            setUploadError(res.status === 422 ? 'Image must be jpg, png, webp or gif, up to 4 MB.' : 'Image upload failed.');
            return;
        }
        const { url } = await res.json();
        editor.chain().focus().setImage({ src: url, alt: file.name.replace(/\.[^.]+$/, '') }).run();
    };

    const chain = () => editor.chain().focus();
    const groups = [
        [
            { label: 'Undo', Icon: Undo2, active: false, run: () => chain().undo().run() },
            { label: 'Redo', Icon: Redo2, active: false, run: () => chain().redo().run() },
        ],
        [
            { label: 'Heading', Icon: Heading2, active: editor.isActive('heading', { level: 2 }), run: () => chain().toggleHeading({ level: 2 }).run() },
            { label: 'Subheading', Icon: Heading3, active: editor.isActive('heading', { level: 3 }), run: () => chain().toggleHeading({ level: 3 }).run() },
        ],
        [
            { label: 'Bold', Icon: Bold, active: editor.isActive('bold'), run: () => chain().toggleBold().run() },
            { label: 'Italic', Icon: Italic, active: editor.isActive('italic'), run: () => chain().toggleItalic().run() },
            { label: 'Underline', Icon: Underline, active: editor.isActive('underline'), run: () => chain().toggleUnderline().run() },
            { label: 'Strikethrough', Icon: Strikethrough, active: editor.isActive('strike'), run: () => chain().toggleStrike().run() },
            { label: 'Clear formatting', Icon: Eraser, active: false, run: () => chain().unsetAllMarks().clearNodes().run() },
        ],
        [
            { label: 'Align left', Icon: AlignLeft, active: editor.isActive({ textAlign: 'left' }), run: () => chain().setTextAlign('left').run() },
            { label: 'Align center', Icon: AlignCenter, active: editor.isActive({ textAlign: 'center' }), run: () => chain().setTextAlign('center').run() },
            { label: 'Align right', Icon: AlignRight, active: editor.isActive({ textAlign: 'right' }), run: () => chain().setTextAlign('right').run() },
            { label: 'Justify', Icon: AlignJustify, active: editor.isActive({ textAlign: 'justify' }), run: () => chain().setTextAlign('justify').run() },
        ],
        [
            { label: 'Bullet list', Icon: List, active: editor.isActive('bulletList'), run: () => chain().toggleBulletList().run() },
            { label: 'Numbered list', Icon: ListOrdered, active: editor.isActive('orderedList'), run: () => chain().toggleOrderedList().run() },
            { label: 'Quote', Icon: Quote, active: editor.isActive('blockquote'), run: () => chain().toggleBlockquote().run() },
            { label: 'Divider', Icon: Minus, active: false, run: () => chain().setHorizontalRule().run() },
        ],
        [
            { label: 'Link', Icon: Link2, active: editor.isActive('link'), run: setLink },
            { label: 'Insert image', Icon: ImagePlus, active: false, run: () => fileRef.current?.click() },
        ],
    ];

    return (
        <div className="rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
            <div className="sticky top-0 z-10 flex flex-wrap items-center gap-x-1 gap-y-1 rounded-t-lg border-b border-input bg-muted p-1">
                {groups.map((group, i) => (
                    <div key={i} className="flex items-center gap-0.5 border-r border-input pr-1 last:border-r-0">
                        {group.map(({ label, Icon, active, run }) => (
                            <button
                                key={label}
                                type="button"
                                title={label}
                                aria-label={label}
                                onClick={run}
                                className={`rounded p-1.5 hover:bg-accent ${active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                            >
                                <Icon className="h-4 w-4" />
                            </button>
                        ))}
                    </div>
                ))}
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    hidden
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (file) void uploadImage(file);
                    }}
                />
            </div>
            <EditorContent editor={editor} />
            <div className="flex justify-between rounded-b-lg border-t border-input bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                <span className="text-destructive">{uploadError}</span>
                <span>{editor.storage.characterCount.words()} words</span>
            </div>
        </div>
    );
}
