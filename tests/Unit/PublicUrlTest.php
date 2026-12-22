<?php

namespace Tests\Unit;

use Tests\TestCase;

class PublicUrlTest extends TestCase
{
    public function test_get_public_url_resolves_every_stored_path_form(): void
    {
        $base = rtrim(asset(''), '/');

        $this->assertNull(getPublicUrl(null));
        $this->assertSame('https://x.test/a.jpg', getPublicUrl('https://x.test/a.jpg'));
        $this->assertSame("$base/assets/images/a.jpg", getPublicUrl('/assets/images/a.jpg'));
        $this->assertSame("$base/storage/articles/a.webp", getPublicUrl('/storage/articles/a.webp'));
        $this->assertSame("$base/storage/articles/a.webp", getPublicUrl('articles/a.webp'));
    }
}
