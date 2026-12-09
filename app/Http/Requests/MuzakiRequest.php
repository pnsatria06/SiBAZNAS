<?php

namespace App\Http\Requests;

use App\Models\Muzaki;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class MuzakiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_muzaki'   => ['required', 'string', 'max:255'],
            'alamat'        => ['required', 'string'],
            'no_telepon'    => ['required', 'string', 'max:20'],
            'jenis_zakat'   => ['required', 'string', Rule::in(Muzaki::JENIS_ZAKAT)],
            'nominal'       => ['required', 'numeric', 'min:0'],
            'tanggal_setor' => ['required', 'date'],
        ];
    }
}