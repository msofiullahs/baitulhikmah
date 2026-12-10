<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gallery_photos', function (Blueprint $table) {
            $table->string('image')->nullable()->change();
            $table->string('video_url', 512)->nullable();
        });
    }

    public function down(): void
    {
        DB::table('gallery_photos')->whereNull('image')->delete();

        Schema::table('gallery_photos', function (Blueprint $table) {
            $table->dropColumn('video_url');
            $table->string('image')->nullable(false)->change();
        });
    }
};
