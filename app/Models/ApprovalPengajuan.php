<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ApprovalPengajuan extends Model
{
    public const STATUS = [
        'menunggu',
        'disetujui',
        'ditolak',
    ];

    public const TAHAP = [
        'Verifikasi Divisi',
        'Kepala Pelaksana',
        'Wakil Ketua',
        'Ketua',
    ];

    protected $fillable = [
        'pengajuan_id',
        'approver_id',
        'tahap_approval',
        'status_approval',
        'catatan',
        'tanggal_approval',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_approval' => 'date:Y-m-d',
        ];
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approver_id');
    }

    /**
     * Mengambil riwayat approval berdasarkan ID pengajuan (getRiwayatApproval)
     */
    public static function getRiwayatApproval(int $pengajuanId): Collection
    {
        return self::query()
            ->with('approver:id,name,role')
            ->where('pengajuan_id', $pengajuanId)
            ->orderBy('created_at', 'asc')
            ->get();
    }
}