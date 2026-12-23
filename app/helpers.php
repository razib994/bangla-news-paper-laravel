<?php

if (! function_exists('getPublicUrl')) {
    function getPublicUrl(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        // Links to other sites (e.g. Unsplash) are used as they are.
        if (preg_match('#^(https?:)?//#i', $path) && parse_url($path, PHP_URL_HOST) !== parse_url(config('app.url'), PHP_URL_HOST)) {
            return $path;
        }

        $parsedPath = parse_url($path, PHP_URL_PATH);

        if (is_string($parsedPath) && str_starts_with($path, 'http')) {
            $path = $parsedPath;
        }

        $path = ltrim($path, '/');

        // Static files shipped in /public are not uploads.
        if (str_starts_with($path, 'assets/')) {
            return asset($path);
        }

        // Uploads are stored as '/storage/x', 'storage/app/public/x' or just 'x'. With the `storage:link`
        // symlink they are served from /storage/x; without it (e.g. web root = project root) from /storage/app/public/x.
        $path = preg_replace('#^storage/(app/public/)?#', '', $path);

        $path = (file_exists(public_path('storage')) ? 'storage/' : 'storage/app/public/').$path;

        return asset($path);
    }
}
