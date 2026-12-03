<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('satuan')->default('PCS')->change();
        });

        DB::table('products')->update(['satuan' => DB::raw('UPPER(satuan)')]);

        Schema::table('products', function (Blueprint $table) {
            $table->enum('satuan', ['PCS', 'KG', 'LITER', 'BOX', 'PACK', 'Lainnya'])
                ->default('PCS')->change();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('is_active');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->string('foto')->nullable()->after('stock');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn('foto');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->boolean('is_active')->default(true)->after('stock');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->string('satuan')->default('pcs')->change();
        });

        DB::table('products')->update(['satuan' => DB::raw('LOWER(satuan)')]);

        Schema::table('products', function (Blueprint $table) {
            $table->enum('satuan', ['pcs', 'kg', 'liter', 'box', 'pack'])
                ->default('pcs')->change();
        });
    }
};
