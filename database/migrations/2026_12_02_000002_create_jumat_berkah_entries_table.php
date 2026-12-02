<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jumat_berkah_entries', function (Blueprint $table) {
            $table->id();
            $table->date('friday')->index();
            $table->string('type', 20);
            $table->unsignedBigInteger('quantity');
            $table->string('item', 100)->nullable();
            $table->string('unit', 30)->nullable();
            $table->string('donor', 100)->nullable();
            $table->string('note', 255)->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jumat_berkah_entries');
    }
};
