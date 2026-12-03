<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductRequest;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $products = Product::query()
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('kode', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn ($product) => [
                'id'            => $product->id,
                'name'          => $product->name,
                'kode'          => $product->kode,
                'category'      => $product->category,
                'harga_satuan'  => $product->harga_satuan,
                'stock'         => $product->stock,
                'satuan'        => $product->satuan,
                'e_url'         => route('products.edit', $product->id),
                'd_url'         => route('products.destroy', $product->id),
                'foto_url'      => $product->foto ? 
                                        asset('storage/' . $product->foto)
                                        : null,
            ]);

        return Inertia::render('products/index', [
            'products' => $products,
            'filters'  => $request->only('search'),
            'c_url'    => route('products.create'),
        ]);
    }

    public function create()
    {
        return Inertia::render('products/create', [
            'category'  => Product::CATEGORY,
            'satuan'    => Product::SATUAN,
            'action'    => route('products.store'),
        ]);
    }

    public function store(ProductRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('foto')) {
            $data['foto'] = $request->file('foto')->store('products', 'public');
        }
        else {
            unset($data['foto']);
        }

        Product::create($data);

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    public function edit(Product $product)
    {
        return Inertia::render('products/edit', [
            'action'    => route('products.update', $product->id),
            'category'  => Product::CATEGORY,
            'satuan'    => Product::SATUAN,
            'product'   => [
                'id'            => $product->id,
                'name'          => $product->name,
                'kode'          => $product->kode,
                'category'      => $product->category,
                'description'   => $product->description,
                'harga_satuan'  => $product->harga_satuan,
                'stock'         => $product->stock,
                'satuan'        => $product->satuan,
                'foto_url'      => $product->foto ? 
                                        asset('storage/' . $product->foto) 
                                        : null,
            ],
        ]);
    }

    public function update(ProductRequest $request, Product $product)
    {
        $data = $request->validated();

        if ($request->hasFile('foto')) {
            if ($product->foto) {
                Storage::disk('public')->delete($product->foto);
            }
            $data['foto'] = $request->file('foto')->store('products', 'public');
        }
        else {
            unset($data['foto']);
        }

        $product->update($data);

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil diperbarui.');
    }

    public function destroy(Product $product)
    {
        if ($product->foto) {
            Storage::disk('public')->delete($product->foto);
        }

        $product->delete();

        return redirect()->route('products.index')
            ->with('success', 'Produk berhasil dihapus.');
    }
}
