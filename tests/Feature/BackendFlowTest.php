<?php

namespace Tests\Feature;

use App\Models\Ad;
use App\Models\Article;
use App\Models\Category;
use App\Models\Comment;
use App\Models\SiteSetting;
use App\Models\User;
use App\Models\Video;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class BackendFlowTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        SiteSetting::forget();
        $this->seed(\Database\Seeders\RolesAndPermissionsSeeder::class);
        $this->admin = $this->staff('Super Admin');
        Category::create(['name' => 'national', 'label' => 'National', 'label_bn' => 'জাতীয়']);
    }

    private function staff(string $role, array $attrs = []): User
    {
        return User::factory()->create($attrs)->assignRole($role);
    }

    private function article(array $o = []): Article
    {
        return Article::create($o + [
            'slug' => 'a-'.uniqid(), 'title' => 'T', 'category' => 'national', 'category_name' => 'জাতীয়',
            'status' => 'published', 'published_at' => now()->subHour(),
        ]);
    }

    public function test_guests_and_non_admins_are_blocked(): void
    {
        $this->get('/backend/dashboard')->assertRedirect('/backend/login');
        $this->actingAs(User::factory()->create())->get('/backend/dashboard')->assertForbidden(); // no role at all
    }

    public function test_every_backend_page_renders(): void
    {
        $a = $this->article();
        $ad = Ad::create(['title' => 'x', 'placement' => 'header', 'type' => 'text', 'headline' => 'h']);
        foreach (['dashboard', 'articles', 'articles/create', "articles/{$a->id}/edit", 'categories', 'categories/create',
            'comments', 'videos', 'videos/create', 'ads', 'ads/create', "ads/{$ad->id}/edit", 'site-settings'] as $path) {
            $this->actingAs($this->admin)->get("/backend/$path")->assertOk();
        }
    }

    public function test_article_create_update_with_youtube(): void
    {
        $this->actingAs($this->admin)->post('/backend/articles', [
            'title' => 'Hello World', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published',
            'video_url' => 'https://youtu.be/dQw4w9WgXcQ', 'content' => "p1\n\np2",
        ])->assertRedirect(route('backend.articles.index'))->assertSessionHasNoErrors();

        $a = Article::firstWhere('title', 'Hello World');
        $this->assertNotNull($a->published_at);
        $this->assertSame(['p1', 'p2'], $a->content);

        $this->actingAs($this->admin)->put("/backend/articles/{$a->id}", [
            'title' => 'Changed', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'draft',
        ])->assertSessionHasNoErrors();
        $this->assertSame('draft', $a->fresh()->status);
        $this->get("/article/{$a->slug}")->assertOk();
    }

    public function test_article_image_upload_or_url(): void
    {
        Storage::fake('public');
        $base = ['title' => 'Pic', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published'];

        $this->actingAs($this->admin)->post('/backend/articles', $base + [
            'image' => UploadedFile::fake()->image('p.jpg', 800, 450), 'image_url' => 'https://x.test/old.jpg',
        ])->assertSessionHasNoErrors();
        $a = Article::firstWhere('title', 'Pic');
        $this->assertStringStartsWith('/storage/articles/', $a->image_url);
        Storage::disk('public')->assertExists(substr($a->image_url, strlen('/storage/')));

        // Without a file the pasted URL is kept
        $this->actingAs($this->admin)->post('/backend/articles/'.$a->id, ['_method' => 'put'] + $base + ['image_url' => 'https://x.test/new.jpg'])
            ->assertSessionHasNoErrors();
        $this->assertSame('https://x.test/new.jpg', $a->fresh()->image_url);

        // Non-images are rejected
        $this->actingAs($this->admin)->post('/backend/articles', ['title' => 'Bad'] + $base + [
            'image' => UploadedFile::fake()->create('x.pdf', 10, 'application/pdf'),
        ])->assertSessionHasErrors('image');
    }

    public function test_first_story_is_pinned_and_unique(): void
    {
        $base = ['category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published'];
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'A', 'is_top' => true])->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'B', 'is_top' => true])->assertSessionHasNoErrors();
        $a = Article::firstWhere('title', 'A');
        $b = Article::firstWhere('title', 'B');
        $this->assertFalse($a->fresh()->is_top);
        $this->assertTrue($b->fresh()->is_top);
        $this->assertTrue($b->fresh()->is_lead);

        $lead = $this->get('/')->viewData('page')['props']['leadArticles'];
        $this->assertSame('B', $lead[0]['title']);
    }

    public function test_slug_follows_the_title_including_bangla(): void
    {
        $base = ['category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published'];
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'ঢাকায় ভারী বৃষ্টি, জনজীবন বিপর্যস্ত!'])->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'ঢাকায় ভারী বৃষ্টি, জনজীবন বিপর্যস্ত!'])->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'Hello, World!'])->assertSessionHasNoErrors();

        $slugs = Article::orderBy('id')->pluck('slug')->all();
        $this->assertSame(['ঢাকায়-ভারী-বৃষ্টি-জনজীবন-বিপর্যস্ত', 'ঢাকায়-ভারী-বৃষ্টি-জনজীবন-বিপর্যস্ত-1', 'hello-world'], $slugs);
        $this->get('/article/'.rawurlencode($slugs[0]))->assertOk();

        // blank slug on update keeps the URL
        $a = Article::first();
        $this->actingAs($this->admin)->put("/backend/articles/{$a->id}", $base + ['title' => 'নতুন শিরোনাম', 'slug' => ''])->assertSessionHasNoErrors();
        $this->assertSame($slugs[0], $a->fresh()->slug);
    }

    public function test_static_pages_backend_and_frontend(): void
    {
        $this->seed(\Database\Seeders\PagesSeeder::class);
        $this->seed(\Database\Seeders\PagesSeeder::class); // idempotent
        $this->assertSame(4, \App\Models\Page::count());

        foreach (['about', 'advertise', 'privacy-terms', 'contact'] as $slug) {
            $this->get("/page/{$slug}")->assertOk();
        }
        $this->get('/page/nope')->assertNotFound();
        $footer = $this->get('/')->viewData('page')['props']['footerPages'];
        $this->assertCount(4, $footer);
        $this->assertSame('আমাদের সম্পর্কে', $footer[0]['title']);

        $this->actingAs($this->admin)->get('/backend/pages')->assertOk();
        $this->actingAs($this->admin)->post('/backend/pages', ['title' => 'নতুন', 'slug' => 'new-page', 'body' => '## H', 'is_active' => true])
            ->assertSessionHasNoErrors();
        $pg = \App\Models\Page::firstWhere('slug', 'new-page');
        $this->actingAs($this->admin)->get("/backend/pages/{$pg->id}/edit")->assertOk();
        $this->actingAs($this->admin)->put("/backend/pages/{$pg->id}", ['title' => 'x', 'slug' => 'about'])->assertSessionHasErrors('slug');
        $this->actingAs($this->admin)->put("/backend/pages/{$pg->id}", ['title' => 'x', 'slug' => 'new-page', 'is_active' => false])->assertSessionHasNoErrors();
        $this->get('/page/new-page')->assertNotFound(); // hidden
        $this->actingAs($this->admin)->delete("/backend/pages/{$pg->id}");
        $this->assertNull(\App\Models\Page::firstWhere('slug', 'new-page'));

        $this->actingAs($this->staff('Reporter'))->get('/backend/pages')->assertForbidden();
    }

    public function test_non_youtube_urls_are_rejected(): void
    {
        $this->actingAs($this->admin)->post('/backend/articles', [
            'title' => 'X', 'category' => 'national', 'category_name' => 'n', 'status' => 'published', 'video_url' => 'https://evil.test/x',
        ])->assertSessionHasErrors('video_url');
        $this->actingAs($this->admin)->post('/backend/videos', ['title' => 'V', 'youtube_url' => 'nope'])->assertSessionHasErrors('youtube_url');
    }

    public function test_videos_crud(): void
    {
        $this->actingAs($this->admin)->post('/backend/videos', ['title' => 'V', 'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'is_active' => true])
            ->assertRedirect(route('backend.videos.index'));
        $v = Video::first();
        $this->assertSame('dQw4w9WgXcQ', $v->youtube_id);
        $this->actingAs($this->admin)->put("/backend/videos/{$v->id}", ['title' => 'V2', 'youtube_url' => 'https://youtu.be/dQw4w9WgXcQ'])->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->delete("/backend/videos/{$v->id}")->assertRedirect();
        $this->assertSame(0, Video::count());
    }

    public function test_ads_crud_upload_and_toggle(): void
    {
        Storage::fake('public');
        $this->actingAs($this->admin)->post('/backend/ads', [
            'title' => 'Img', 'placement' => 'home_top', 'type' => 'image', 'link_url' => 'https://example.com',
            'image' => UploadedFile::fake()->image('b.png', 600, 100), 'is_active' => true,
        ])->assertSessionHasNoErrors();
        $ad = Ad::first();
        $this->assertNotNull($ad->image_path);
        Storage::disk('public')->assertExists($ad->image_path);

        // the exact payload the "toggle active" badge on the ads list sends
        $payload = $ad->toArray() + ['image_src' => $ad->imageSrc(), 'is_live' => true];
        $payload['is_active'] = false;
        $this->actingAs($this->admin)->put("/backend/ads/{$ad->id}", $payload)->assertSessionHasNoErrors();
        $this->assertFalse($ad->fresh()->is_active);
        $this->assertNotNull($ad->fresh()->image_path);

        $this->actingAs($this->admin)->post('/backend/ads', ['title' => 'No img', 'placement' => 'header', 'type' => 'image'])->assertSessionHasErrors('image');
        $this->get("/ads/{$ad->id}/click")->assertRedirect('https://example.com');
        $this->actingAs($this->admin)->delete("/backend/ads/{$ad->id}")->assertRedirect();
    }

    public function test_comment_moderation(): void
    {
        $a = $this->article();
        $this->post("/article/{$a->slug}/comments", ['name' => 'Rahim', 'body' => 'Nice'])->assertSessionHasNoErrors();
        $c = Comment::first();
        $this->assertSame('pending', $c->status);
        $this->get("/article/{$a->slug}")->assertOk();

        $this->actingAs($this->admin)->patch("/backend/comments/{$c->id}", ['status' => 'approved'])->assertSessionHasNoErrors();
        $this->assertSame(1, $a->fresh()->comments_count);
        $this->actingAs($this->admin)->post('/backend/comments/bulk', ['ids' => [$c->id], 'action' => 'spam'])->assertSessionHasNoErrors();
        $this->assertSame(0, $a->fresh()->comments_count);
        $this->actingAs($this->admin)->delete("/backend/comments/{$c->id}")->assertRedirect();
        $this->post("/article/{$a->slug}/comments", ['name' => 'Bot', 'body' => 'x', 'website' => 'spam.test'])->assertSessionHasErrors('website');
    }

    public function test_site_settings_with_logo(): void
    {
        Storage::fake('public');
        $this->actingAs($this->admin)->post('/backend/site-settings', [
            'site_name' => 'Paper', 'email' => 'a@b.com', 'facebook_url' => 'https://facebook.com/x',
            'logo' => UploadedFile::fake()->image('l.png', 300, 100),
        ])->assertSessionHasNoErrors();
        $s = SiteSetting::forFrontend();
        $this->assertSame('Paper', $s['site_name']);
        $this->assertStringContainsString('/storage/site/', $s['logo']);
        $this->assertSame('https://facebook.com/x', $s['facebook_url']);
        $this->get('/')->assertOk();
    }

    public function test_categories_archive_and_calendar(): void
    {
        $this->actingAs($this->admin)->post('/backend/categories', ['name' => 'sports', 'label' => 'Sports', 'sort_order' => 1])->assertSessionHasNoErrors();
        $this->article();
        $this->get('/archive?date='.now()->toDateString())->assertOk();
        $this->get('/archive/dates?month='.now()->format('Y-m'))->assertOk()->assertJsonStructure(['counts']);
        $this->get('/category/national')->assertOk();
    }

    public function test_shorts_are_separate_from_videos_and_shown_on_the_homepage(): void
    {
        $this->actingAs($this->admin)->get('/backend/shorts')->assertOk();
        $this->actingAs($this->admin)->get('/backend/shorts/create')->assertOk();

        $this->actingAs($this->admin)->post('/backend/shorts', ['title' => 'Short A', 'youtube_url' => 'https://www.youtube.com/shorts/dQw4w9WgXcQ', 'is_active' => true])
            ->assertRedirect(route('backend.shorts.index'))->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->post('/backend/videos', ['title' => 'Video B', 'youtube_url' => 'https://youtu.be/9bZkp7q19f0', 'is_active' => true])
            ->assertRedirect(route('backend.videos.index'));

        $short = Video::firstWhere('title', 'Short A');
        $video = Video::firstWhere('title', 'Video B');
        $this->assertSame('short', $short->type);
        $this->assertSame('video', $video->type);

        // each list only shows its own type; editing across types is a 404
        $this->actingAs($this->admin)->get("/backend/shorts/{$short->id}/edit")->assertOk();
        $this->actingAs($this->admin)->get("/backend/videos/{$short->id}/edit")->assertNotFound();
        $this->actingAs($this->admin)->get("/backend/shorts/{$video->id}/edit")->assertNotFound();

        $this->actingAs($this->admin)->put("/backend/shorts/{$short->id}", ['title' => 'Short A2', 'youtube_url' => 'https://youtu.be/dQw4w9WgXcQ'])->assertSessionHasNoErrors();
        $this->assertSame('short', $short->fresh()->type);

        $home = $this->get('/')->assertOk()->viewData('page')['props'];
        $this->assertCount(1, $home['shorts']);
        $this->assertSame('Short A2', $home['shorts'][0]['title']);
        $this->assertCount(1, $home['videos']);
        $this->assertSame('Video B', $home['videos'][0]['title']);

        $this->actingAs($this->admin)->delete("/backend/shorts/{$short->id}")->assertRedirect(route('backend.shorts.index'));
        $this->assertSame(1, Video::count());
    }

    public function test_videos_seeder_is_idempotent_and_feeds_the_homepage(): void
    {
        $this->seed(\Database\Seeders\VideosSeeder::class);
        $this->seed(\Database\Seeders\VideosSeeder::class);

        $this->assertSame(6, Video::where('type', 'video')->count());
        $this->assertSame(6, Video::where('type', 'short')->count());

        $home = $this->get('/')->assertOk()->viewData('page')['props'];
        $this->assertCount(6, $home['shorts']);
        $this->assertCount(6, $home['videos']);
        $this->assertSame('short', $home['shorts'][0]['type']);
    }

    public function test_full_database_seed_is_complete_and_repeatable(): void
    {
        $this->seed();
        $counts = fn () => [
            User::count(), Category::count(), Article::count(), SiteSetting::count(),
            Video::count(), Ad::count(), Comment::count(),
        ];
        $first = $counts();

        // an admin edit to a seeded article must survive re-seeding
        $edited = Article::orderBy('id')->first();
        $edited->update(['title' => 'Edited by admin']);

        $this->seed();
        $this->assertSame($first, $counts(), 'second seed must not add or remove rows');
        $this->assertSame('Edited by admin', $edited->fresh()->title);

        $this->assertTrue(User::firstWhere('email', 'test@example.com')->isSuperAdmin());
        $this->assertSame(0, Article::whereNull('published_at')->count());
        $this->assertGreaterThan(5, Article::selectRaw('DATE(published_at) d')->distinct()->pluck('d')->count());
        $this->assertSame(9, Ad::count());
        $this->assertSame(12, Video::count());
        $this->assertSame(3, Comment::where('status', 'approved')->count());

        $home = $this->get('/')->assertOk()->viewData('page')['props'];
        $this->assertCount(9, collect($home['ads'])->flatten(1));
        $this->assertCount(6, $home['shorts']);
        $article = Article::orderBy('id')->first();
        $this->get('/article/'.$article->slug)->assertOk();
        $this->actingAs(User::firstWhere('email', 'test@example.com'))->get('/backend/dashboard')->assertOk();
    }

    // ───────────────────────── roles & permissions

    public function test_permissions_gate_each_module(): void
    {
        $reporter = $this->staff('Reporter');
        $mod = $this->staff('Moderator');
        $ads = $this->staff('Ad Manager');

        $this->actingAs($reporter)->get('/backend/dashboard')->assertOk();
        $this->actingAs($reporter)->get('/backend/articles/create')->assertOk();
        foreach (['ads', 'comments', 'users', 'roles', 'permissions', 'site-settings', 'videos', 'shorts', 'categories/create'] as $p) {
            $this->actingAs($reporter)->get("/backend/$p")->assertForbidden();
        }
        $this->actingAs($mod)->get('/backend/comments')->assertOk();
        $this->actingAs($mod)->get('/backend/articles')->assertForbidden();
        $this->actingAs($ads)->get('/backend/ads')->assertOk();
        $this->actingAs($ads)->get('/backend/comments')->assertForbidden();
        $art = $this->article();
        $this->actingAs($ads)->delete("/backend/articles/{$art->id}")->assertForbidden();
        $this->assertNotNull($art->fresh());

        // an inactive user with a role is locked out too
        $this->actingAs($this->staff('Admin', ['is_active' => false]))->get('/backend/dashboard')->assertForbidden();
    }

    public function test_reporters_without_publish_permission_only_save_drafts(): void
    {
        $reporter = $this->staff('Reporter');
        $this->actingAs($reporter)->post('/backend/articles', [
            'title' => 'Draft by reporter', 'category' => 'national', 'category_name' => 'n', 'status' => 'published',
        ])->assertSessionHasNoErrors();
        $a = Article::firstWhere('title', 'Draft by reporter');
        $this->assertSame('draft', $a->status);

        $this->actingAs($reporter)->put("/backend/articles/{$a->id}", [
            'title' => 'Edited', 'category' => 'national', 'category_name' => 'n', 'status' => 'published',
        ]);
        $this->assertSame('draft', $a->fresh()->status);

        // an editor can publish
        $this->actingAs($this->staff('Editor'))->put("/backend/articles/{$a->id}", [
            'title' => 'Edited', 'category' => 'national', 'category_name' => 'n', 'status' => 'published',
        ]);
        $this->assertSame('published', $a->fresh()->status);
        $this->actingAs($reporter)->delete("/backend/articles/{$a->id}")->assertForbidden();
    }

    public function test_user_management_and_safeguards(): void
    {
        $this->actingAs($this->admin)->post('/backend/users', [
            'name' => 'Rina', 'email' => 'rina@example.com', 'password' => 'secret-pass-1', 'password_confirmation' => 'secret-pass-1',
            'roles' => ['Editor'], 'permissions' => ['ads.view'], 'is_active' => true,
        ])->assertSessionHasNoErrors();
        $rina = User::firstWhere('email', 'rina@example.com');
        $this->assertTrue($rina->hasRole('Editor'));
        $this->assertTrue($rina->can('ads.view') && $rina->can('articles.publish') && ! $rina->can('ads.delete'));

        // she can sign in through the real login form
        $this->post('/backend/logout');
        $this->post('/backend/login', ['email' => 'rina@example.com', 'password' => 'secret-pass-1'])->assertRedirect('/backend/dashboard');
        $this->post('/backend/logout');

        // update: change roles, leave password blank
        $this->actingAs($this->admin)->put("/backend/users/{$rina->id}", [
            'name' => 'Rina K', 'email' => 'rina@example.com', 'roles' => ['Moderator'], 'is_active' => true,
        ])->assertSessionHasNoErrors();
        $this->assertTrue($rina->fresh()->hasRole('Moderator') && ! $rina->fresh()->hasRole('Editor'));

        // deactivated users cannot log in
        $this->actingAs($this->admin)->put("/backend/users/{$rina->id}", ['name' => 'Rina K', 'email' => 'rina@example.com', 'roles' => ['Moderator'], 'is_active' => false]);
        $this->post('/backend/logout');
        $this->post('/backend/login', ['email' => 'rina@example.com', 'password' => 'secret-pass-1'])->assertSessionHasErrors('email');

        // cannot delete or deactivate yourself, nor remove the last super admin
        $this->actingAs($this->admin)->delete("/backend/users/{$this->admin->id}")->assertSessionHas('error');
        $this->assertNotNull($this->admin->fresh());
        $this->actingAs($this->admin)->put("/backend/users/{$this->admin->id}", [
            'name' => 'A', 'email' => $this->admin->email, 'roles' => ['Admin'], 'is_active' => true,
        ])->assertSessionHasErrors('roles');
        $this->assertTrue($this->admin->fresh()->isSuperAdmin());

        // an Admin (users.* but not Super Admin) cannot hand out or touch Super Admin
        $adminUser = $this->staff('Admin');
        $this->actingAs($adminUser)->get("/backend/users/{$this->admin->id}/edit")->assertForbidden();
        $this->actingAs($adminUser)->put("/backend/users/{$rina->id}", [
            'name' => 'Rina', 'email' => 'rina@example.com', 'roles' => ['Super Admin'], 'is_active' => true,
        ])->assertSessionHasErrors('roles.0');
        $this->actingAs($adminUser)->delete("/backend/users/{$this->admin->id}")->assertForbidden();
        $this->actingAs($adminUser)->get('/backend/roles')->assertForbidden(); // Admin lacks roles.manage
    }

    public function test_roles_and_permission_matrix(): void
    {
        $this->actingAs($this->admin)->post('/backend/roles', ['name' => 'Photo Desk', 'permissions' => ['articles.view', 'videos.view']])->assertSessionHasNoErrors();
        $role = \Spatie\Permission\Models\Role::firstWhere('name', 'Photo Desk');
        $this->assertEqualsCanonicalizing(['articles.view', 'videos.view'], $role->permissions->pluck('name')->all());

        $this->actingAs($this->admin)->get('/backend/roles')->assertOk();
        $this->actingAs($this->admin)->get("/backend/roles/{$role->id}/edit")->assertOk();
        $this->actingAs($this->admin)->get('/backend/permissions')->assertOk();

        // matrix edit: grant ads.view, revoke videos.view; Super Admin column is ignored
        $super = \Spatie\Permission\Models\Role::firstWhere('name', 'Super Admin');
        $this->actingAs($this->admin)->put('/backend/permissions', ['matrix' => [$role->id => ['articles.view', 'ads.view'], $super->id => []]])->assertSessionHasNoErrors();
        $this->assertEqualsCanonicalizing(['articles.view', 'ads.view'], $role->fresh()->permissions->pluck('name')->all());
        $this->assertTrue($this->admin->fresh()->can('roles.manage'));

        // invalid permission names are rejected; Super Admin role is protected
        $this->actingAs($this->admin)->put('/backend/permissions', ['matrix' => [$role->id => ['hack.everything']]])->assertSessionHasErrors();
        $this->actingAs($this->admin)->put("/backend/roles/{$super->id}", ['name' => 'X', 'permissions' => []])->assertForbidden();
        $this->actingAs($this->admin)->delete("/backend/roles/{$super->id}")->assertSessionHas('error');
        $this->actingAs($this->admin)->post('/backend/roles', ['name' => 'Super Admin'])->assertSessionHasErrors('name');

        // a role in use cannot be deleted; an unused one can
        $u = $this->staff('Photo Desk');
        $this->actingAs($this->admin)->delete("/backend/roles/{$role->id}")->assertSessionHas('error');
        $u->removeRole('Photo Desk');
        $this->actingAs($this->admin)->delete("/backend/roles/{$role->id}")->assertRedirect(route('backend.roles.index'));
    }

    public function test_division_map_data_filter_and_district_fallback(): void
    {
        $this->article(['division' => 'sylhet', 'title' => 'Sylhet news']);
        $this->article(['division' => 'sylhet', 'title' => 'Sylhet news 2']);
        $this->article(['division' => 'dhaka', 'title' => 'Dhaka news']);
        $this->article(['division' => 'dhaka', 'title' => 'Draft dhaka', 'status' => 'draft']); // drafts never counted
        $this->article(['title' => 'No division']);

        $stats = collect($this->get('/')->assertOk()->viewData('page')['props']['divisionStats'])->keyBy('key');
        $this->assertCount(8, $stats);
        $this->assertSame(2, $stats['sylhet']['count']);
        $this->assertSame(1, $stats['dhaka']['count']);
        $this->assertSame(0, $stats['rangpur']['count']);
        $this->assertSame('সিলেট', $stats['sylhet']['name']);
        $this->assertCount(2, $stats['sylhet']['latest']);

        $page = $this->get('/archive?division=sylhet')->assertOk()->viewData('page')['props'];
        $this->assertSame(2, $page['pagination']['total']);
        $this->assertSame('সিলেট', $page['divisionName']);
        $this->get('/archive?division=atlantis')->assertSessionHasErrors('division');

        // admin: dropdown value is validated; empty division is derived from the district
        $base = ['title' => 'D', 'category' => 'national', 'category_name' => 'n', 'status' => 'published'];
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['district' => 'কক্সবাজার'])->assertSessionHasNoErrors();
        $this->assertSame('chittagong', Article::firstWhere('district', 'কক্সবাজার')->division);
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['division' => 'mars'])->assertSessionHasErrors('division');
        // all 64 districts are mapped to a division
        $geo = collect(json_decode(file_get_contents(resource_path('js/data/bd-geo.json')), true));
        $districts = $geo->flatMap(fn ($d) => $d['districts']);
        $this->assertSame(64, $districts->count());
        $this->assertSame(497, $districts->sum(fn ($d) => count($d['upazilas'])));
    }

    public function test_rich_text_body_is_sanitized_and_images_upload(): void
    {
        \Illuminate\Support\Facades\Storage::fake('public');

        $res = $this->actingAs($this->admin)->postJson('/backend/articles/image', ['image' => UploadedFile::fake()->image('a.png')])->assertOk();
        $this->assertStringContainsString('/storage/', $res->json('url'));
        $this->assertStringContainsString('articles/body/', $res->json('url'));
        $this->actingAs($this->admin)->postJson('/backend/articles/image', ['image' => UploadedFile::fake()->create('a.pdf', 10)])->assertStatus(422);

        $this->actingAs($this->admin)->post('/backend/articles', [
            'title' => 'Rich', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published',
            'content' => '<h2 onclick="x">T</h2><p style="text-align: center">a <a href="javascript:1">b</a><script>x</script></p><img src="/storage/a.png" alt="A"><p></p>',
        ])->assertSessionHasNoErrors();

        $this->assertSame(
            ['<h2>T</h2>', '<p style="text-align: center">a <a>b</a></p>', '<img src="/storage/a.png" alt="A">'],
            Article::firstWhere('title', 'Rich')->content,
        );
    }

    public function test_articles_take_multiple_tags_and_archive_filters_by_tag(): void
    {
        $base = ['category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published'];
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'One', 'tags' => 'বন্যা, Flood ,বন্যা,'])->assertSessionHasNoErrors();
        $this->actingAs($this->admin)->post('/backend/articles', $base + ['title' => 'Two', 'tags' => 'flood'])->assertSessionHasNoErrors();

        $one = Article::firstWhere('title', 'One');
        $this->assertSame(['বন্যা', 'Flood'], $one->tags()->orderBy('tags.id')->pluck('name')->all());
        $this->assertSame(1, \App\Models\Tag::where('slug', 'flood')->count()); // shared, case-insensitive

        $this->get('/archive?tag=flood')->assertOk()->assertInertia(fn ($p) => $p->where('pagination.total', 2)->where('tagName', 'Flood'));
        $this->get('/article/'.$one->slug)->assertInertia(fn ($p) => $p->has('article.tags', 2));

        // Update replaces the set; an empty value clears it.
        $this->actingAs($this->admin)->put("/backend/articles/{$one->id}", $base + ['title' => 'One', 'tags' => 'only'])->assertSessionHasNoErrors();
        $this->assertSame(['only'], $one->tags()->pluck('name')->all());
        $this->actingAs($this->admin)->put("/backend/articles/{$one->id}", $base + ['title' => 'One', 'tags' => ''])->assertSessionHasNoErrors();
        $this->assertSame(0, $one->tags()->count());
    }

    public function test_edit_page_has_every_field_and_body_images_round_trip(): void
    {
        $a = Article::create([
            'slug' => 'rt', 'title' => 'RT', 'kicker' => 'K', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published',
            'district' => 'সিলেট', 'author' => 'Me', 'video_url' => 'https://youtu.be/dQw4w9WgXcQ', 'is_lead' => true,
            'content' => ['<img src="/storage/articles/body/x.png" alt="">'],
        ]);
        $a->tags()->sync(\App\Models\Tag::idsFromString('one,two'));

        $this->actingAs($this->admin)->get("/backend/articles/{$a->id}/edit")->assertOk()->assertInertia(
            fn ($p) => $p->where('article.kicker', 'K')->where('article.category_name', 'জাতীয়')->where('article.district', 'সিলেট')
                ->where('article.author', 'Me')->where('article.is_lead', true)->has('article.tags', 2)
                ->where('article.content.0', fn ($html) => str_contains($html, 'http') && str_contains($html, '/storage/') && str_contains($html, 'articles/body/x.png'))
        );

        // The editor sends the resolved full URL back; it is stored host-independent again.
        $url = getPublicUrl('/storage/articles/body/x.png');
        $this->actingAs($this->admin)->put("/backend/articles/{$a->id}", [
            'title' => 'RT', 'category' => 'national', 'category_name' => 'জাতীয়', 'status' => 'published', 'content' => '<img src="'.$url.'" alt="">',
        ])->assertSessionHasNoErrors();
        $this->assertSame(['<img src="'.parse_url($url, PHP_URL_PATH).'" alt="">'], $a->fresh()->content);
    }
}
