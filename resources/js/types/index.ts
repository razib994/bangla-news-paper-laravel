import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
    roles: string[];
    /** Permission names, or ['*'] for Super Admin. */
    can: string[];
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
    badge?: number;
    /** Hide the item unless the user holds this permission. */
    permission?: string;
    /** Highlight when the current URL starts with this prefix (defaults to url). */
    match?: string;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    site?: { site_name: string; tagline: string; logo: string; footer_logo: string; [key: string]: string };
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}
