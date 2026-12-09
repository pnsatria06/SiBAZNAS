<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('muzakis', function (Blueprint $table) {$table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();$table->string('nama_muzaki');
            $table->text('alamat');$table->string('no_telepon', 20);
            $table->string('jenis_zakat', 100);$table->decimal('nominal', 15, 2);
            $table->date('tanggal_setor');$table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('muzakis');
    }
};