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
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', [
                'administrator',
                'ketua',
                'wakil_ketua1',
                'wakil_ketua2',
                'wakil_ketua3',
                'wakil_ketua4',
                'kepapa_pelaksana',
                'divisi1',
                'divisi2',
                'divisi3',
                'divisi4',
            ])->default('administrator')->after('email');
            $table->boolean('is_active')->default(true)->after('role');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('role', 'is_active');
        });
    }
};
