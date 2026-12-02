<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sholat_schedules', function (Blueprint $table) {
            $table->timestamp('sihat_synced_at')->nullable();
            $table->index('tanggal');
        });
    }

    public function down(): void
    {
        Schema::table('sholat_schedules', function (Blueprint $table) {
            $table->dropIndex(['tanggal']);
            $table->dropColumn('sihat_synced_at');
        });
    }
};
