<?php

namespace App\Http\Requests;

use App\Models\ApprovalPengajuan;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ApprovalPengajuanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        if ($this->routeIs('approval.setujui', 'approval.tolak')) {
            $isReject =$this->routeIs('approval.tolak');

            return [
                'catatan' => [$isReject ? 'required' : 'nullable', 'string', 'max:1000'],
            ];
        }

        return [
            'pengajuan_id'     => ['required', 'integer', 'min:1'],
            'tahap_approval'   => ['required', 'string', Rule::in(ApprovalPengajuan::TAHAP)],
            'status_approval'  => ['required', 'string', Rule::in(ApprovalPengajuan::STATUS)],
            'catatan'          => ['nullable', 'string', 'max:1000'],
            'tanggal_approval' => ['nullable', 'date'],
        ];
    }

    public function messages(): array
    {
        return [
            'catatan.required' => 'Catatan alasan penolakan wajib diisi.',
        ];
    }
}