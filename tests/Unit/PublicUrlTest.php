<?php

namespace Tests\Unit;

use Tests\TestCase;

class PublicUrlTest extends TestCase
{
    public function test_get_public_url_resolves_every_stored_path_form(): void
    {
        $base = rtrim(asset(''), '/');

        // /storage/.. when the storage:link symlink exists, /storage/app/public/.. when it doesn't (e.g. 71bangla.com)
        $prefix = file_exists(public_path('storage')) ? 'storage/' : 'storage/app/public/';

        $this->assertNull(getPublicUrl(null));
        $this->assertSame('https://x.test/a.jpg', getPublicUrl('https://x.test/a.jpg'));
        $this->assertSame("$base/assets/images/a.jpg", getPublicUrl('/assets/images/a.jpg'));
        foreach (['/storage/articles/a.webp', 'storage/app/public/articles/a.webp', 'articles/a.webp', config('app.url').'/storage/app/public/articles/a.webp'] as $stored) {
            $this->assertSame("$base/{$prefix}articles/a.webp", getPublicUrl($stored));
        }
    }
}
