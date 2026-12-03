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
        Schema::table('products', function (Blueprint $table) {
            $table->renameColumn('price', 'harga_satuan');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->enum('category', [
                'makanan', 'minuman', 'elektronik', 'pakaian', 'lainnya',
            ])->nullable()->change();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->enum('satuan', [
                'pcs', 'kg', 'box', 'pack', 'lainnya',
            ])->default('pcs')->after('harga_satuan');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('satuan');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->string('category')->nullable()->change();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->renameColumn('harga_satuan', 'price');
        });
    }
};
