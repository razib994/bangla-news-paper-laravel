<?php

namespace App\Support;

/**
 * Single source of truth for every permission in the backend.
 * Used by the seeder, the role/permission screens and (by name) the route middleware.
 */
class Permissions
{
    public const SUPER_ADMIN = 'Super Admin';

    /** group => [label, [permission => label]] */
    public const GROUPS = [
        'dashboard' => ['Dashboard', ['dashboard.view' => 'View dashboard']],
        'articles' => ['Articles', [
            'articles.view' => 'View articles',
            'articles.create' => 'Create articles',
            'articles.edit' => 'Edit articles',
            'articles.delete' => 'Delete articles',
            'articles.publish' => 'Publish articles (without it, saves as draft)',
        ]],
        'categories' => ['Categories', [
            'categories.view' => 'View categories',
            'categories.create' => 'Create categories',
            'categories.edit' => 'Edit categories',
            'categories.delete' => 'Delete categories',
        ]],
        'comments' => ['Comments', [
            'comments.view' => 'View comments',
            'comments.moderate' => 'Approve / mark spam',
            'comments.delete' => 'Delete comments',
        ]],
        'videos' => ['Videos & Shorts', [
            'videos.view' => 'View videos & shorts',
            'videos.create' => 'Add videos & shorts',
            'videos.edit' => 'Edit videos & shorts',
            'videos.delete' => 'Delete videos & shorts',
        ]],
        'ads' => ['Advertisements', [
            'ads.view' => 'View ads',
            'ads.create' => 'Create ads',
            'ads.edit' => 'Edit ads',
            'ads.delete' => 'Delete ads',
        ]],
        'site-settings' => ['Site settings', ['site-settings.manage' => 'Manage site settings']],
        'users' => ['Users', [
            'users.view' => 'View users',
            'users.create' => 'Create users',
            'users.edit' => 'Edit users',
            'users.delete' => 'Delete users',
        ]],
        'roles' => ['Roles & permissions', ['roles.manage' => 'Manage roles & permissions']],
    ];

    /** Default roles (Super Admin is implicit: it bypasses every check). */
    public static function defaultRoles(): array
    {
        $all = self::all();
        $crud = fn (string $g) => array_filter($all, fn ($p) => str_starts_with($p, "$g."));

        return [
            'Admin' => array_values(array_diff($all, ['roles.manage'])),
            'Editor' => array_values(array_merge(
                ['dashboard.view'],
                $crud('articles'),
                ['categories.view', 'categories.create', 'categories.edit'],
                $crud('comments'),
                $crud('videos'),
            )),
            'Reporter' => ['dashboard.view', 'articles.view', 'articles.create', 'articles.edit'],
            'Moderator' => array_values(array_merge(['dashboard.view'], $crud('comments'))),
            'Ad Manager' => array_values(array_merge(['dashboard.view'], $crud('ads'))),
        ];
    }

    /** @return list<string> */
    public static function all(): array
    {
        return collect(self::GROUPS)->flatMap(fn ($g) => array_keys($g[1]))->values()->all();
    }

    /** Shape for the frontend: [{key,label,permissions:[{name,label}]}] */
    public static function grouped(): array
    {
        return collect(self::GROUPS)->map(fn ($g, $key) => [
            'key' => $key,
            'label' => $g[0],
            'permissions' => collect($g[1])->map(fn ($label, $name) => ['name' => $name, 'label' => $label])->values()->all(),
        ])->values()->all();
    }
}
