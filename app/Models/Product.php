<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    public const CATEGORY   = ['makanan', 'minuman', 'elektronik', 'pakaian', 'lainnya'];
    public const SATUAN     = ['PCS', 'KG', 'LITER', 'BOX', 'PACK', 'Lainnya'];

    protected $fillable = [
        'name', 'kode', 'description', 'harga_satuan', 'stock', 'foto', 'category', 'satuan'
    ];

    protected function casts(): array
    {
        return [
            'harga_satuan' => 'integer',
            'stock'         => 'integer',
        ];
    }
}
