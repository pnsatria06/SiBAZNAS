<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Models\Product;

class ProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $product = $this->route('product');

        return [
            'name'          => ['required', 'string', 'max:255'],
            'kode'          => ['required', 'string', 'max:100', Rule::unique('products', 'kode')->ignore($product?->id),],
            'category'      => ['nullable', 'string', 'max:100', Rule::in(Product::CATEGORY)],
            'description'   => ['nullable', 'string'],
            'harga_satuan'  => ['required', 'integer', 'min:0'],
            'stock'         => ['required', 'integer', 'min:0'],
            'satuan'        => ['required', 'string', 'max:100', Rule::in(Product::SATUAN)],
            'foto'          => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg', 'max:2048'],
        ];
    }
}
