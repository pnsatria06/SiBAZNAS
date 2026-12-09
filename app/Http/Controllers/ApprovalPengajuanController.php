<?php

namespace App\Http\Controllers;

use App\Http\Requests\ApprovalPengajuanRequest;
use App\Models\ApprovalPengajuan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ApprovalPengajuanController extends Controller
{
    public function index(Request $request)
    {
        $approvals = ApprovalPengajuan::query()
            ->with('approver:id,name,role')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('pengajuan_id', 'like', "%{$search}%")
                        ->orWhere('tahap_approval', 'like', "%{$search}%")
                        ->orWhere('catatan', 'like', "%{$search}%")
                        ->orWhereHas('approver', fn ($u) => $u->where('name', 'like', "%{$search}%"));
                });
            })
            ->when($request->status && $request->status !== 'semua', function ($query) use ($request) {
                $query->where('status_approval', $request->status);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn ($item) => [
                'id'               => $item->id,
                'pengajuan_id'     => $item->pengajuan_id,
                'tahap_approval'   => $item->tahap_approval,
                'status_approval'  => $item->status_approval,
                'catatan'          => $item->catatan,
                'tanggal_approval' => $item->tanggal_approval?->format('Y-m-d'),
                'approver_name'    => $item->approver?->name ?? '-',
                'approver_role'    => $item->approver?->role ?? '-',
                'setujui_url'      => route('approval.setujui', $item->id),
                'tolak_url'        => route('approval.tolak', $item->id),
                'riwayat_url'      => route('approval.riwayat', $item->pengajuan_id),
                'e_url' => route('approval.edit', $item->id),
                'd_url' => route('approval.destroy', $item->id),
            ]);

        return Inertia::render('approval/index', [
            'approvals' => $approvals,
            'statuses'  => ApprovalPengajuan::STATUS,
            'filters'   => $request->only(['search', 'status']),
            'c_url' => route('approval.create'),
        ]);
    }

    public function create()
    {
        return Inertia::render('approval/create', [
            'tahap_list'  => ApprovalPengajuan::TAHAP,
            'status_list' => ApprovalPengajuan::STATUS,
            'action'      => route('approval.store'),
        ]);
    }

    public function store(ApprovalPengajuanRequest $request)
    {
        $data = $request->validated();
        $data['approver_id'] = Auth::id();

        ApprovalPengajuan::create($data);

        return redirect()->route('approval.index')
            ->with('success', 'Data approval berhasil ditambahkan.');
    }

    public function edit(ApprovalPengajuan $approval)
    {
        return Inertia::render('approval/edit', [
            'tahap_list'  => ApprovalPengajuan::TAHAP,
            'status_list' => ApprovalPengajuan::STATUS,
            'action'      => route('approval.update', $approval->id),
            'approval'    => [
                'id'               => $approval->id,
                'pengajuan_id'     => $approval->pengajuan_id,
                'tahap_approval'   => $approval->tahap_approval,
                'status_approval'  => $approval->status_approval,
                'catatan'          => $approval->catatan ?? '',
                'tanggal_approval' => $approval->tanggal_approval?->format('Y-m-d') ?? '',
            ],
        ]);
    }

    public function update(ApprovalPengajuanRequest $request, ApprovalPengajuan $approval)
    {
        $approval->update($request->validated());

        return redirect()->route('approval.index')
            ->with('success', 'Data approval berhasil diperbarui.');
    }

    public function destroy(ApprovalPengajuan $approval)
    {
        $approval->delete();

        return redirect()->route('approval.index')
            ->with('success', 'Data approval berhasil dihapus.');
    }

    /**
     * Implementasi method setujuiPengajuan(idPengajuan, catatan)
     */
    public function setujui(ApprovalPengajuanRequest $request, ApprovalPengajuan $approval)
    {
        $approval->update([
            'approver_id'      => Auth::id(),
            'status_approval'  => 'disetujui',
            'catatan'          => $request->validated('catatan'),
            'tanggal_approval' => now()->toDateString(),
        ]);

        return redirect()->route('approval.index')
            ->with('success', "Pengajuan #{$approval->pengajuan_id} berhasil disetujui.");
    }

    /**
     * Implementasi method tolakPengajuan(idPengajuan, catatan)
     */
    public function tolak(ApprovalPengajuanRequest $request, ApprovalPengajuan $approval)
    {
        $approval->update([
            'approver_id'      => Auth::id(),
            'status_approval'  => 'ditolak',
            'catatan'          => $request->validated('catatan'),
            'tanggal_approval' => now()->toDateString(),
        ]);

        return redirect()->route('approval.index')
            ->with('success', "Pengajuan #{$approval->pengajuan_id} telah ditolak.");
    }

    /**
     * Implementasi method getRiwayatApproval(idPengajuan)
     */
    public function riwayat(int $pengajuanId)
    {
        $riwayat = ApprovalPengajuan::getRiwayatApproval($pengajuanId)
            ->map(fn ($item) => [
                'id'               => $item->id,
                'tahap_approval'   => $item->tahap_approval,
                'status_approval'  => $item->status_approval,
                'catatan'          => $item->catatan ?? '-',
                'tanggal_approval' => $item->tanggal_approval?->format('Y-m-d') ?? '-',
                'approver_name'    => $item->approver?->name ?? 'Belum diproses',
                'approver_role'    => $item->approver?->role ?? '-',
            ]);

        return response()->json([
            'pengajuan_id' => $pengajuanId,
            'riwayat'      => $riwayat,
        ]);
    }
}