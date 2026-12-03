<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('jumat_berkah_entries', function (Blueprint $table) {
            $table->date('donation_date')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('jumat_berkah_entries', function (Blueprint $table) {
            $table->dropColumn('donation_date');
        });
    }
};
