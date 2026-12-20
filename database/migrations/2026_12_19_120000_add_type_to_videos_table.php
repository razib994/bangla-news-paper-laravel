<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('videos', function (Blueprint $table) {
            $table->string('type', 10)->default('video')->after('title')->index(); // video | short
        });
    }

    public function down(): void
    {
        Schema::table('videos', fn (Blueprint $t) => $t->dropColumn('type'));
    }
};
