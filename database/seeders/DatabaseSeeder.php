<?php

namespace Database\Seeders;

use App\Models\User;
use App\Support\Permissions;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the whole application. Every seeder is insert-only and safe to re-run:
     * nothing is deleted and existing rows (including admin edits) are left as they are.
     */
    public function run(): void
    {
        $this->call(RolesAndPermissionsSeeder::class);

        $admin = User::firstOrCreate(
            ['email' => 'test@example.com'],
            ['name' => 'Admin', 'password' => 'password', 'email_verified_at' => now()]
        );
        $admin->assignRole(Permissions::SUPER_ADMIN);

        $this->call([
            CategoriesSeeder::class,
            ArticlesSeeder::class,
            SiteSettingsSeeder::class,
            PagesSeeder::class,
            VideosSeeder::class,
            AdsSeeder::class,
            CommentsSeeder::class,
        ]);
    }
}
