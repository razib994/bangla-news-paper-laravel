<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('kicker')->nullable();
            $table->text('excerpt')->nullable();
            $table->json('content')->nullable();
            $table->string('category');
            $table->string('category_name');
            $table->string('division')->nullable();
            $table->string('district')->nullable();
            $table->string('upazila')->nullable();
            $table->string('image_url')->nullable();
            $table->string('author')->nullable();
            $table->string('read_time')->nullable();
            $table->unsignedBigInteger('views')->default(0);
            $table->unsignedInteger('comments_count')->default(0);
            $table->boolean('is_lead')->default(false);
            $table->boolean('is_breaking')->default(false);
            $table->boolean('is_live')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->string('published_at_label')->nullable();
            $table->timestamps();

            $table->index(['category', 'published_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
