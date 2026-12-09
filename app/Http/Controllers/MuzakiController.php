<?php

namespace App\Http\Controllers;

use App\Http\Requests\MuzakiRequest;
use App\Models\Muzaki;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class MuzakiController extends Controller
{
    public function index(Request $request)
    {
        $muzakis = Muzaki::query()
            ->with('user:id,name')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama_muzaki', 'like', "%{$search}%")
                        ->orWhere('no_telepon', 'like', "%{$search}%")
                        ->orWhere('jenis_zakat', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn ($muzaki) => [
                'id'            => $muzaki->id,
                'nama_muzaki'   => $muzaki->nama_muzaki,
                'alamat'        => $muzaki->alamat,
                'no_telepon'    => $muzaki->no_telepon,
                'jenis_zakat'   => $muzaki->jenis_zakat,
                'nominal'       => $muzaki->nominal,
                'tanggal_setor' => $muzaki->tanggal_setor?->format('Y-m-d'),
                'pencatat'      => $muzaki->user?->name ?? '-',
                'e_url'         => route('muzaki.edit', $muzaki->id),
                'd_url'         => route('muzaki.destroy', $muzaki->id),
            ]);

        return Inertia::render('muzaki/index', [
            'muzakis'    => $muzakis,
            'filters'    => $request->only('search'),
            'c_url'      => route('muzaki.create'),
            'import_url' => route('muzaki.import'),
        ]);
    }

    public function create()
    {
        return Inertia::render('muzaki/create', [
            'jenis_zakat' => Muzaki::JENIS_ZAKAT,
            'action'      => route('muzaki.store'),
        ]);
    }

    public function store(MuzakiRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = Auth::id();

        Muzaki::create($data);

        return redirect()->route('muzaki.index')
            ->with('success', 'Data muzaki berhasil ditambahkan.');
    }

    public function edit(Muzaki $muzaki)
    {
        return Inertia::render('muzaki/edit', [
            'jenis_zakat' => Muzaki::JENIS_ZAKAT,
            'action'      => route('muzaki.update', $muzaki->id),
            'muzaki'      => [
                'id'            => $muzaki->id,
                'nama_muzaki'   => $muzaki->nama_muzaki,
                'alamat'        => $muzaki->alamat,
                'no_telepon'    => $muzaki->no_telepon,
                'jenis_zakat'   => $muzaki->jenis_zakat,
                'nominal'       => $muzaki->nominal,
                'tanggal_setor' => $muzaki->tanggal_setor?->format('Y-m-d'),
            ],
        ]);
    }

    public function update(MuzakiRequest $request, Muzaki $muzaki)
    {
        $muzaki->update($request->validated());

        return redirect()->route('muzaki.index')
            ->with('success', 'Data muzaki berhasil diperbarui.');
    }

    public function destroy(Muzaki $muzaki)
    {
        $muzaki->delete();

        return redirect()->route('muzaki.index')
            ->with('success', 'Data muzaki berhasil dihapus.');
    }

    /**
     * Import data muzaki dari file CSV.
     * Format kolom CSV: nama_muzaki,alamat,no_telepon,jenis_zakat,nominal,tanggal_setor
     */
    public function import(Request $request)
    {
        $request->validate([
            'file' => ['required', 'file', 'mimes:csv,txt', 'max:2048'],
        ]);

        $handle = fopen($request->file('file')->getRealPath(), 'r');
        $header = fgetcsv($handle); // Lewati baris header
        $count = 0;

        while (($row = fgetcsv($handle)) !== false) {
            if (count($row) < 6) {
                continue;
            }

            Muzaki::create([
                'user_id'       => Auth::id(),
                'nama_muzaki'   => trim($row[0]),
                'alamat'        => trim($row[1]),
                'no_telepon'    => trim($row[2]),
                'jenis_zakat'   => trim($row[3]),
                'nominal'       => (float) $row[4],
                'tanggal_setor' => trim($row[5]),
            ]);
            $count++;
        }

        fclose($handle);

        return redirect()->route('muzaki.index')
            ->with('success', "{$count} data muzaki berhasil diimpor.");
    }
}