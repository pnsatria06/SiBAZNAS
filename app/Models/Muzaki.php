<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Muzaki extends Model
{
    public const JENIS_ZAKAT = [
        'Zakat Fitrah',
        'Zakat Maal',
        'Zakat Penghasilan',
        'Infaq',
        'Sedekah',
    ];

    protected $fillable = [
        'user_id',
        'nama_muzaki',
        'alamat',
        'no_telepon',
        'jenis_zakat',
        'nominal',
        'tanggal_setor',
    ];

    protected function casts(): array
    {
        return [
            'nominal'       => 'float',
            'tanggal_setor' => 'date:Y-m-d',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}