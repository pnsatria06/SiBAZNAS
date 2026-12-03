import ProductForm from '@/components/product-form';
import { Head } from '@inertiajs/react';

type Props = { category: string[]; satuan: string[]; action: string };

export default function Create({ category, satuan, action }: Props) {
    return (
        <>
            <Head title="Tambah Produk" />
            <div className="p-6">
                <ProductForm 
                    action={action} 
                    method="post" 
                    category={category} 
                    satuan={satuan} 
                />
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Produk', href: '/products' },
        { title: 'Tambah', href: '/products/create' },
    ],
};