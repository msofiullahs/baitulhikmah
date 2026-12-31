<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('article_categories')) {
            Schema::create('article_categories', function (Blueprint $table) {
                $table->id();
                $table->string('name', 100)->unique();
                $table->timestamps();
            });
        } elseif (! Schema::hasIndex('article_categories', ['name'], 'unique')) {
            // MySQL can commit CREATE TABLE before Laravel adds the unique index.
            Schema::table('article_categories', fn (Blueprint $table) => $table->unique('name'));
        }

        if (! Schema::hasTable('articles')) {
            Schema::create('articles', function (Blueprint $table) {
                $table->id();
                $table->foreignId('category_id')->constrained('article_categories')->restrictOnDelete();
                $table->string('title');
                $table->longText('body')->nullable();
                // Article casts these fields to arrays, including on servers without native JSON.
                $table->longText('sections')->nullable();
                $table->longText('files')->nullable();
                $table->timestamps();
            });
        }

        // Avoid Laravel's full column metadata query on older MySQL versions.
        $hasImage = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true)
            ? DB::table('information_schema.columns')
                ->where('table_schema', DB::getDatabaseName())
                ->where('table_name', 'jumah_schedules')
                ->where('column_name', 'image')->exists()
            : Schema::hasColumn('jumah_schedules', 'image');

        if (! $hasImage) {
            Schema::table('jumah_schedules', fn (Blueprint $table) => $table->string('image')->nullable());
        }
    }

    public function down(): void
    {
        Schema::table('jumah_schedules', fn (Blueprint $table) => $table->dropColumn('image'));
        Schema::dropIfExists('articles');
        Schema::dropIfExists('article_categories');
    }
};
