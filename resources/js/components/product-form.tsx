import { Link, useForm } from '@inertiajs/react';
import { ChangeEvent, FormEventHandler, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type ProductData = {
    name: string;
    kode: string;
    category: string;
    description: string | null;
    harga_satuan: number;
    stock: number;
    satuan: string;
    foto_url: string | null;
};

type Props = {
    action: string;
    method: 'post' | 'put';
    category: string[];
    satuan: string[];
    product?: ProductData;
};

function generateProductCode() {
    const now = new Date();
    const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const sequence = String(Math.floor(Math.random() * 999) + 1).padStart(3, '0');

    return `K-${date}P${sequence}`;
}

export default function ProductForm({ action, method, category, satuan, product }: Props) {
    const { data, setData, post, transform, processing, errors } = useForm({
        name: product?.name ?? '',
        kode: product?.kode ?? generateProductCode(),
        category: product?.category ?? '',
        description: product?.description ?? '',
        harga_satuan: product ? String(product.harga_satuan) : '',
        stock: product ? String(product.stock) : '',
        satuan: product?.satuan ?? '',
        foto: null as File | null,
    });

    const [preview, setPreview] = useState<string | null>(product?.foto_url ?? null);

    const handleFoto = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('foto', file);
        setPreview(file ? URL.createObjectURL(file) : (product?.foto_url ?? null));
    };

    const submit: FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        if (method === 'put') {
            transform((d) => ({ ...d, _method: 'put' }));
        }
        post(action, { forceFormData: true });
    };

    const input = 'w-full rounded border px-3 py-2 text-sm';
    const error = 'mt-1 text-xs text-red-600';

    return (
        <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[36rem_1fr]">
            <div className="space-y-4">
                <div>
                    <Label htmlFor="kode" className="mb-1 block text-sm font-medium">Kode Produk</Label>
                    <Input id="kode" value={data.kode} readOnly required />
                    {errors.kode && <p className={error}>{errors.kode}</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <Label htmlFor="name" className="mb-1 block text-sm font-medium">Nama Produk</Label>
                        <Input id="name" value={data.name}
                            onChange={(e) => setData('name', e.target.value)} placeholder="Produk A" required />
                        {errors.name && <p className={error}>{errors.name}</p>}
                    </div>

                    <div>
                        <Label className="mb-1 block text-sm font-medium">Kategori</Label>
                        <Select
                            onValueChange={(value) => setData('category', value)}
                            value={data.category}
                        >
                            <SelectTrigger className="h-12 w-full text-base">
                                <SelectValue placeholder="-- Pilih kategori --" />
                            </SelectTrigger>
                            <SelectContent>
                                {category.map((c) => (
                                    <SelectItem key={c} value={c}>
                                        {c}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.category && <p className={error}>{errors.category}</p>}
                    </div>
                </div>

                <div>
                    <Label htmlFor="description" className="mb-1 block text-sm font-medium">Deskripsi</Label>
                    <textarea id="description" className={input} rows={3} value={data.description}
                        onChange={(e) => setData('description', e.target.value)} placeholder="Deskripsi produk" required />
                    {errors.description && <p className={error}>{errors.description}</p>}
                </div>

                <div className='grid gap-4 sm:grid-cols-2'>
                    <div>
                        <Label htmlFor="harga_satuan" className="mb-1 block text-sm font-medium">Harga Satuan</Label>
                        <Input id="harga_satuan" type="number" min={0} value={data.harga_satuan}
                            onChange={(e) => setData('harga_satuan', e.target.value)} placeholder="100000" />
                        {errors.harga_satuan && <p className={error}>{errors.harga_satuan}</p>}
                    </div>

                    <div>
                        <Label className="mb-1 block text-sm font-medium">Satuan</Label>
                        <Select onValueChange={(value) => setData('satuan', value)} value={data.satuan}>
                            <SelectTrigger className="h-12 w-full text-base">
                                <SelectValue placeholder="-- Pilih satuan --" />
                            </SelectTrigger>
                            <SelectContent className="w-full">
                                {satuan.map((u) => <SelectItem key={u} value={u} className="py-3 text-base">{u}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        {errors.satuan && <p className={error}>{errors.satuan}</p>}
                    </div>
                </div>

                <div>
                    <Label htmlFor="stock" className="mb-1 block text-sm font-medium">Stok</Label>
                    <Input id="stock" type="number" min={0} value={data.stock}
                        onChange={(e) => setData('stock', e.target.value)} placeholder="100" required />
                    {errors.stock && <p className={error}>{errors.stock}</p>}
                </div>

                <div className="flex gap-2">
                    <Button type="submit" disabled={processing}
                        className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900">
                        Simpan
                    </Button>
                    <Link href="/products" className="rounded border px-4 py-2 text-sm hover:bg-gray-200">
                        Batal
                    </Link>
                </div>
            </div>

            <div className="max-w-xs">
                <Label htmlFor="foto" className="mb-1 block text-sm font-medium">Foto Produk</Label>
                <div className="mb-2 flex aspect-square w-full items-center justify-center overflow-hidden rounded border bg-gray-50 dark:bg-neutral-900">
                    {preview ? (
                        <img src={preview} alt="Foto produk" className="h-full w-full object-cover" />
                    ) : (
                        <span className="text-sm text-gray-500">Belum ada foto</span>
                    )}
                </div>
                <Input
                    id="foto"
                    type="file"
                    accept="image/*"
                    className={`${input} py-10 pt-3 border-gray-300 bg-white text-gray-900 file:mr-4 file:rounded file:border-0 file:bg-green-800 file:px-3 file:py-1 file:text-white hover:file:bg-green-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white`}
                    onChange={handleFoto}
                />
                {errors.foto && <p className={error}>{errors.foto}</p>}
            </div>
        </form>
    );
}
