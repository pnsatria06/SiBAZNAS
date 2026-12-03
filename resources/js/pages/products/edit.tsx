import ProductForm from '@/components/product-form';
import { Head } from '@inertiajs/react';

type Props = {
    category: string[];
    satuan: string[];
    action: string;
    product: {
        name: string;
        kode: string;
        category: string | null;
        description: string | null;
        harga_satuan: number;
        stock: number;
        satuan: string;
        foto_url: string | null;
    };
};

export default function Edit({ category, satuan, action, product }: Props) {
    return (
        <>
            <Head title="Edit Produk" />
            <div className="p-6">
                <ProductForm
                    action={action}
                    method="put"
                    category={category}
                    satuan={satuan}
                    product={{ ...product, category: product.category ?? '' }}
                />
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        { title: 'Produk', href: '/products' },
        { title: 'Edit', href: '#' },
    ],
};
