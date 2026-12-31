<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('article_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100)->unique();
            $table->timestamps();
        });
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('article_categories')->restrictOnDelete();
            $table->string('title');
            $table->longText('body')->nullable();
            $table->json('sections')->nullable();
            $table->json('files')->nullable();
            $table->timestamps();
        });
        Schema::table('jumah_schedules', fn (Blueprint $table) => $table->string('image')->nullable());
    }

    public function down(): void
    {
        Schema::table('jumah_schedules', fn (Blueprint $table) => $table->dropColumn('image'));
        Schema::dropIfExists('articles');
        Schema::dropIfExists('article_categories');
    }
};
