import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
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
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

type MuzakiRow = {
    id: number;
    nama_muzaki: string;
    alamat: string;
    no_telepon: string;
    jenis_zakat: string;
    nominal: number;
    tanggal_setor: string;
    pencatat: string;
    e_url: string;
    d_url: string;
};

type PageLink = { url: string | null; label: string; active: boolean };

type Props = {
    muzakis: { data: MuzakiRow[]; links: PageLink[] };
    filters: { search?: string };
    c_url: string;
    import_url: string;
};

export default function Index({ muzakis, filters, c_url, import_url }: Props) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>().props;
    const [search, setSearch] = useState(filters.search ?? '');

    const importForm = useForm<{ file: File | null }>({ file: null });

    const doSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            window.location.pathname,
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleImport = (e: FormEvent) => {
        e.preventDefault();
        if (!importForm.data.file) return;
        importForm.post(import_url, {
            forceFormData: true,
            onSuccess: () => importForm.reset('file'),
        });
    };

    const remove = (url: string) => {
        router.delete(url, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Manajemen Muzaki" />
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

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <form onSubmit={doSearch}>
                        <input
                            className="w-80 max-w-full rounded border px-3 py-2 text-sm"
                            placeholder="Cari nama, telepon, atau jenis zakat..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </form>

                    <div className="flex flex-wrap items-center gap-2">
                        <form onSubmit={handleImport} className="flex items-center gap-2">
                            <input
                                type="file"
                                accept=".csv"
                                onChange={(e) =>
                                    importForm.setData('file', e.target.files?.[0] ?? null)
                                }
                                className="w-48 text-xs"
                            />
                            <Button
                                type="submit"
                                disabled={!importForm.data.file || importForm.processing}
                                variant="outline"
                                className="text-sm"
                            >
                                Import CSV
                            </Button>
                        </form>

                        <Link
                            href={c_url}
                            className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
                        >
                            + Tambah Muzaki
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto rounded border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Nama Muzaki</th>
                                <th className="p-3">No. Telepon</th>
                                <th className="p-3">Jenis Zakat</th>
                                <th className="p-3">Nominal</th>
                                <th className="p-3">Tgl Setor</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {muzakis.data.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-4 text-center">
                                        Belum ada data muzaki.
                                    </td>
                                </tr>
                            )}
                            {muzakis.data.map((m, index) => (
                                <tr key={m.id} className="border-t">
                                    <td className="p-3">{index + 1}</td>
                                    <td className="p-3 font-medium">{m.nama_muzaki}</td>
                                    <td className="p-3">{m.no_telepon}</td>
                                    <td className="p-3">{m.jenis_zakat}</td>
                                    <td className="p-3">
                                        Rp {m.nominal.toLocaleString('id-ID')}
                                    </td>
                                    <td className="p-3">{m.tanggal_setor}</td>
                                    <td className="flex gap-2 p-3">
                                        <Link
                                            href={m.e_url}
                                            className="rounded bg-yellow-500 px-2.5 py-1.5 text-white hover:bg-yellow-600"
                                        >
                                            Edit
                                        </Link>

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
                                                        Apakah Anda yakin ingin menghapus data
                                                        muzaki <strong>{m.nama_muzaki}</strong>?
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                                    <AlertDialogAction
                                                        className="bg-red-600 text-white hover:bg-red-700"
                                                        onClick={() => remove(m.d_url)}
                                                    >
                                                        Hapus
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-1">
                    {muzakis.links.map((l, i) =>
                        l.url ? (
                            <Link
                                key={i}
                                href={l.url}
                                preserveScroll
                                className={`rounded border px-3 py-1 text-sm ${
                                    l.active ? 'bg-green-800 text-white hover:bg-green-900' : ''
                                }`}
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
    breadcrumbs: [{ title: 'Manajemen Muzaki', href: '/muzaki' }],
};