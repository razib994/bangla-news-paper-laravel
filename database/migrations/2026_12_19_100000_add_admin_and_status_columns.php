<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false)->after('password');
        });
        // Existing users were created by the site owner: keep them able to log in to the backend.
        DB::table('users')->update(['is_admin' => true]);

        Schema::table('articles', function (Blueprint $table) {
            $table->string('status')->default('published')->after('is_live')->index();
            $table->string('video_url')->nullable()->after('image_url');
        });
    }

    public function down(): void
    {
        Schema::table('articles', fn (Blueprint $t) => $t->dropColumn(['status', 'video_url']));
        Schema::table('users', fn (Blueprint $t) => $t->dropColumn('is_admin'));
    }
};
