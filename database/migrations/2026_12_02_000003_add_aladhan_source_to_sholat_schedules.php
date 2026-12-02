<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sholat_schedules', fn (Blueprint $table) => $table->timestamp('aladhan_synced_at')->nullable());
    }

    public function down(): void
    {
        Schema::table('sholat_schedules', fn (Blueprint $table) => $table->dropColumn('aladhan_synced_at'));
    }
};
