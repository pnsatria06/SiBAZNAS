import { Head, Link, router, usePage } from "@inertiajs/react";
import { FormEvent, useState } from "react";
import { X } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type ProductRow = {
    id: number;
    name: string;
    kode: string;
    category: string | null;
    satuan: string;
    harga_satuan: number;
    stock: number;
    foto_url: string | null;
    e_url: string;
    d_url: string;
};

type PageLink = { url: string | null; label: string; active: boolean };

type Props = {
    products: { data: ProductRow[]; links: PageLink[] };
    filters: { search?: string };
    c_url: string;
};

export default function Index({ products, filters, c_url }: Props) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>()
        .props;
    const [search, setSearch] = useState(filters.search ?? "");

    const doSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            window.location.pathname,
            { search },
            { preserveState: true, replace: true },
        );
    };

    const remove = (url: string) => {
        router.delete(url, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Manajemen Produk" />
            <div className="p-6">
                {flash?.success && (
                    <div className="mb-3 rounded bg-green-100 p-3 text-sm text-green-800">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="mb-3 rounded bg-red-100 p-3 text-sm text-red-800">
                        {flash.error}
                    </div>
                )}

                <div className="mb-4 flex items-center justify-between">
                    <form onSubmit={doSearch} className="mb-4">
                        <input
                            className="w-80 max-w-full rounded border px-3 py-2 text-sm"
                            placeholder="Cari nama atau kode, lalu Enter..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </form>
                    <Link
                        href={c_url}
                        className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
                    >
                        + Tambah Produk
                    </Link>
                </div>

                <div className="overflow-x-auto rounded border">
                    <table className="w-full table-fixed text-left text-sm">
                        <colgroup>
                            <col className="w-[5%]" />
                            <col className="w-[22%]" />
                            <col className="w-[17%]" />
                            <col className="w-[11%]" />
                            <col className="w-[10%]" />
                            <col className="w-[35%]" />
                        </colgroup>
                        <thead className="bg-gray-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Nama</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Satuan</th>
                                <th className="p-3">Stok</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-4 text-center">
                                        Tidak ada data.
                                    </td>
                                </tr>
                            )}
                            {[...products.data]
                                .sort((a, b) => a.id - b.id)
                                .map((p, index) => (
                                    <tr key={p.id} className="border-t">
                                        <td className="p-3">{index + 1}</td>
                                        <td className="p-3">{p.name}</td>
                                        <td className="p-3">
                                            {p.category ?? "-"}
                                        </td>
                                        <td className="p-3">{p.satuan}</td>
                                        <td className="p-3">{p.stock}</td>
                                        <td className="p-3">
                                            <div className="flex flex-wrap gap-2">
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button className="bg-blue-700 text-white hover:bg-blue-800">
                                                            Detail
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent className="gap-0 overflow-hidden p-0 sm:max-w-2xl">
                                                        <div className="flex items-center justify-between bg-green-800 px-6 py-4">
                                                            <AlertDialogTitle className="text-white">
                                                                Detail Produk
                                                            </AlertDialogTitle>
                                                            <AlertDialogCancel
                                                                aria-label="Tutup"
                                                                className="mt-0 h-8 w-8 shrink-0 border-0 bg-transparent p-0 text-white shadow-none hover:bg-white/20 hover:text-white dark:border-0 dark:bg-transparent dark:hover:bg-white/20"
                                                            >
                                                                <X className="h-5 w-5" />
                                                            </AlertDialogCancel>
                                                        </div>

                                                        <AlertDialogDescription
                                                            asChild
                                                        >
                                                            <div className="grid gap-6 p-6 text-sm text-foreground sm:grid-cols-[14rem_1fr]">
                                                                <div className="relative flex min-h-56 items-center justify-center overflow-hidden rounded-lg border bg-gray-50 dark:bg-neutral-900">
                                                                    {p.foto_url ? (
                                                                        <img
                                                                            src={
                                                                                p.foto_url
                                                                            }
                                                                            alt={
                                                                                p.name
                                                                            }
                                                                            className="absolute inset-0 h-full w-full object-cover"
                                                                        />
                                                                    ) : (
                                                                        <span className="text-sm text-gray-500">
                                                                            Belum
                                                                            ada
                                                                            foto
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                <div className="space-y-4">
                                                                    <div>
                                                                        <h3 className="text-lg font-semibold leading-tight text-foreground">
                                                                            {
                                                                                p.name
                                                                            }
                                                                        </h3>
                                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                                            {
                                                                                p.kode
                                                                            }
                                                                        </p>
                                                                    </div>

                                                                    <div>
                                                                        <p className="text-xs tracking-wide text-muted-foreground">
                                                                            Harga
                                                                            Satuan
                                                                        </p>
                                                                        <p className="text-2xl font-bold text-green-800 dark:text-green-400">
                                                                            Rp{" "}
                                                                            {p.harga_satuan.toLocaleString(
                                                                                "id-ID",
                                                                            )}
                                                                        </p>
                                                                    </div>

                                                                    <dl className="divide-y rounded-lg border">
                                                                        <div className="flex justify-between px-3 py-2">
                                                                            <dt className="text-muted-foreground">
                                                                                Kategori
                                                                            </dt>
                                                                            <dd className="font-medium capitalize">
                                                                                {p.category ??
                                                                                    "-"}
                                                                            </dd>
                                                                        </div>
                                                                        <div className="flex justify-between px-3 py-2">
                                                                            <dt className="text-muted-foreground">
                                                                                Satuan
                                                                            </dt>
                                                                            <dd className="font-medium">
                                                                                {
                                                                                    p.satuan
                                                                                }
                                                                            </dd>
                                                                        </div>
                                                                        <div className="flex justify-between px-3 py-2">
                                                                            <dt className="text-muted-foreground">
                                                                                Stok
                                                                            </dt>
                                                                            <dd className="font-medium">
                                                                                {p.stock.toLocaleString(
                                                                                    "id-ID",
                                                                                )}
                                                                            </dd>
                                                                        </div>
                                                                    </dl>
                                                                </div>
                                                            </div>
                                                        </AlertDialogDescription>
                                                    </AlertDialogContent>
                                                </AlertDialog>

                                                <Button
                                                    className="bg-yellow-500 px-2.5 py-1.5 text-white hover:bg-yellow-600"
                                                    onClick={() =>
                                                        router.visit(p.e_url)
                                                    }
                                                >
                                                    Edit
                                                </Button>

                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button
                                                            variant="destructive"
                                                            className="bg-red-600 text-white hover:bg-red-700"
                                                        >
                                                            Hapus
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>
                                                                Konfirmasi Hapus
                                                            </AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Apakah Anda
                                                                yakin ingin
                                                                menghapus produk
                                                                ini?
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>
                                                                Batal
                                                            </AlertDialogCancel>
                                                            <AlertDialogAction
                                                                className="bg-red-600 text-white hover:bg-red-700"
                                                                onClick={() =>
                                                                    remove(
                                                                        p.d_url,
                                                                    )
                                                                }
                                                            >
                                                                Hapus
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-1">
                    {products.links.map((l, i) =>
                        l.url ? (
                            <Link
                                key={i}
                                href={l.url}
                                preserveScroll
                                className={`rounded border px-3 py-1 text-sm ${l.active ? "bg-green-800 text-white hover:bg-green-900" : ""}`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ) : (
                            <span
                                key={i}
                                className="rounded border px-3 py-1 text-sm opacity-50"
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ),
                    )}
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [{ title: "Produk", href: "/products" }],
};
