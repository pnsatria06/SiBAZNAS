import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

type ApprovalRow = {
    id: number;
    pengajuan_id: number;
    tahap_approval: string;
    status_approval: 'menunggu' | 'disetujui' | 'ditolak';
    catatan: string | null;
    tanggal_approval: string | null;
    approver_name: string;
    approver_role: string;
    setujui_url: string;
    tolak_url: string;
    riwayat_url: string;
    e_url: string;
    d_url: string;
};

type RiwayatItem = {
    id: number;
    tahap_approval: string;
    status_approval: string;
    catatan: string;
    tanggal_approval: string;
    approver_name: string;
    approver_role: string;
};

type PageLink = { url: string | null; label: string; active: boolean };

type Props = {
    approvals: { data: ApprovalRow[]; links: PageLink[] };
    statuses: string[];
    filters: { search?: string; status?: string };
    c_url?: string;
};

export default function Index({ approvals, statuses, filters, c_url }: Props) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>().props;
    const [search, setSearch] = useState(filters.search ?? '');
    const [statusFilter, setStatusFilter] = useState(filters.status ?? 'semua');

    // State modal aksi Setujui / Tolak
    const [actionModal, setActionModal] = useState<{
        open: boolean;
        type: 'setujui' | 'tolak';
        item: ApprovalRow | null;
    }>({ open: false, type: 'setujui', item: null });

    // State modal Riwayat Approval
    const [riwayatModal, setRiwayatModal] = useState<{
        open: boolean;
        pengajuanId: number | null;
        loading: boolean;
        items: RiwayatItem[];
    }>({ open: false, pengajuanId: null, loading: false, items: [] });

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        catatan: '',
    });

    const applyFilter = (nextSearch: string, nextStatus: string) => {
        router.get(
            window.location.pathname,
            { search: nextSearch, status: nextStatus },
            { preserveState: true, replace: true },
        );
    };

    const doSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter(search, statusFilter);
    };

    const openActionModal = (type: 'setujui' | 'tolak', item: ApprovalRow) => {
        reset('catatan');
        clearErrors();
        setActionModal({ open: true, type, item });
    };

    const submitAction = (e: FormEvent) => {
        e.preventDefault();
        if (!actionModal.item) return;

        const url =
            actionModal.type === 'setujui'
                ? actionModal.item.setujui_url
                : actionModal.item.tolak_url;

        post(url, {
            preserveScroll: true,
            onSuccess: () => {
                setActionModal({ open: false, type: 'setujui', item: null });
                reset('catatan');
            },
        });
    };

    const openRiwayat = async (item: ApprovalRow) => {
        setRiwayatModal({
            open: true,
            pengajuanId: item.pengajuan_id,
            loading: true,
            items: [],
        });

        try {
            const res = await fetch(item.riwayat_url, {
                headers: { Accept: 'application/json' },
            });
            const json = await res.json();
            setRiwayatModal((prev) => ({
                ...prev,
                loading: false,
                items: json.riwayat ?? [],
            }));
        } catch {
            setRiwayatModal((prev) => ({ ...prev, loading: false }));
        }
    };

    const statusBadge = (status: string) => {
        if (status === 'disetujui') return 'bg-green-100 text-green-800';
        if (status === 'ditolak') return 'bg-red-100 text-red-800';
        return 'bg-yellow-100 text-yellow-800';
    };

    return (
        <>
            <Head title="Approval Pengajuan" />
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
                    <form onSubmit={doSearch} className="flex flex-wrap items-center gap-2">
                        <input
                            className="w-72 max-w-full rounded border px-3 py-2 text-sm"
                            placeholder="Cari ID pengajuan, tahap, approver..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                            className="rounded border px-3 py-2 text-sm capitalize"
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                applyFilter(search, e.target.value);
                            }}
                        >
                            <option value="semua">Semua Status</option>
                            {statuses.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    </form>

                    <Link
                        href={c_url ?? '/approval/create'}
                        className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
                    >
                        + Tambah Approval
                    </Link>
                </div>

                <div className="overflow-x-auto rounded border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">ID Pengajuan</th>
                                <th className="p-3">Tahap Approval</th>
                                <th className="p-3">Approver</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Tgl Approval</th>
                                <th className="p-3">Catatan</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {approvals.data.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="p-4 text-center">
                                        Belum ada data approval pengajuan.
                                    </td>
                                </tr>
                            )}
                            {approvals.data.map((item, index) => (
                                <tr key={item.id} className="border-t">
                                    <td className="p-3">{index + 1}</td>
                                    <td className="p-3 font-medium">#{item.pengajuan_id}</td>
                                    <td className="p-3">{item.tahap_approval}</td>
                                    <td className="p-3">{item.approver_name}</td>
                                    <td className="p-3">
                                        <span
                                            className={`rounded-sm px-2 py-1 text-xs capitalize ${statusBadge(item.status_approval)}`}
                                        >
                                            {item.status_approval}
                                        </span>
                                    </td>
                                    <td className="p-3">{item.tanggal_approval ?? '-'}</td>
                                    <td className="max-w-xs truncate p-3">
                                        {item.catatan ?? '-'}
                                    </td>
                                    <td className="flex flex-wrap gap-2 p-3">
                                        <Link
                                            href={item.e_url}
                                            className="rounded bg-yellow-500 px-2.5 py-1.5 text-xs text-white hover:bg-yellow-600"
                                        >
                                            Edit
                                        </Link>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            className="bg-red-600 text-white hover:bg-red-700"
                                            onClick={() => {
                                                if (confirm('Yakin ingin menghapus data approval ini?')) {
                                                    router.delete(item.d_url, { preserveScroll: true });
                                                }
                                            }}
                                        >
                                            Hapus
                                        </Button>
                                        {item.status_approval === 'menunggu' && (
                                            <>
                                                <Button
                                                    size="sm"
                                                    className="bg-green-800 text-white hover:bg-green-900"
                                                    onClick={() => openActionModal('setujui', item)}
                                                >
                                                    Setujui
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    className="bg-red-600 text-white hover:bg-red-700"
                                                    onClick={() => openActionModal('tolak', item)}
                                                >
                                                    Tolak
                                                </Button>
                                            </>
                                        )}
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => openRiwayat(item)}
                                        >
                                            Riwayat
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-4 flex flex-wrap justify-end gap-1">
                    {approvals.links.map((l, i) =>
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

            {/* Modal Setujui / Tolak Pengajuan */}
            <AlertDialog
                open={actionModal.open}
                onOpenChange={(open) => setActionModal((prev) => ({ ...prev, open }))}
            >
                <AlertDialogContent>
                    <form onSubmit={submitAction}>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                {actionModal.type === 'setujui'
                                    ? 'Setujui Pengajuan'
                                    : 'Tolak Pengajuan'}
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Pengajuan #{actionModal.item?.pengajuan_id} — Tahap:{' '}
                                {actionModal.item?.tahap_approval}
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="my-4">
                            <Label htmlFor="catatan" className="mb-1 block text-sm font-medium">
                                Catatan{' '}
                                {actionModal.type === 'tolak' ? '(Wajib)' : '(Opsional)'}
                            </Label>
                            <textarea
                                id="catatan"
                                rows={3}
                                className="w-full rounded border px-3 py-2 text-sm"
                                placeholder={
                                    actionModal.type === 'tolak'
                                        ? 'Tuliskan alasan penolakan...'
                                        : 'Tambahkan catatan persetujuan (opsional)...'
                                }
                                value={data.catatan}
                                onChange={(e) => setData('catatan', e.target.value)}
                                required={actionModal.type === 'tolak'}
                            />
                            {errors.catatan && (
                                <p className="mt-1 text-xs text-red-600">{errors.catatan}</p>
                            )}
                        </div>

                        <AlertDialogFooter>
                            <AlertDialogCancel type="button">Batal</AlertDialogCancel>
                            <Button
                                type="submit"
                                disabled={processing}
                                className={
                                    actionModal.type === 'setujui'
                                        ? 'bg-green-800 text-white hover:bg-green-900'
                                        : 'bg-red-600 text-white hover:bg-red-700'
                                }
                            >
                                {actionModal.type === 'setujui'
                                    ? 'Ya, Setujui'
                                    : 'Ya, Tolak'}
                            </Button>
                        </AlertDialogFooter>
                    </form>
                </AlertDialogContent>
            </AlertDialog>

            {/* Modal Riwayat Approval */}
            <AlertDialog
                open={riwayatModal.open}
                onOpenChange={(open) => setRiwayatModal((prev) => ({ ...prev, open }))}
            >
                <AlertDialogContent className="sm:max-w-xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Riwayat Approval Pengajuan #{riwayatModal.pengajuanId}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Daftar tahapan persetujuan yang tercatat untuk pengajuan ini.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="my-3 max-h-80 space-y-3 overflow-y-auto text-sm">
                        {riwayatModal.loading && (
                            <p className="text-center text-gray-500">Memuat riwayat...</p>
                        )}
                        {!riwayatModal.loading && riwayatModal.items.length === 0 && (
                            <p className="text-center text-gray-500">Belum ada riwayat.</p>
                        )}
                        {!riwayatModal.loading &&
                            riwayatModal.items.map((r) => (
                                <div key={r.id} className="rounded border p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="font-semibold">{r.tahap_approval}</span>
                                        <span
                                            className={`rounded-sm px-2 py-0.5 text-xs capitalize ${statusBadge(r.status_approval)}`}
                                        >
                                            {r.status_approval}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs text-gray-600">
                                        Approver: {r.approver_name} ({r.approver_role}) • Tanggal:{' '}
                                        {r.tanggal_approval}
                                    </p>
                                    <p className="mt-1 text-xs">Catatan: {r.catatan}</p>
                                </div>
                            ))}
                    </div>

                    <AlertDialogFooter>
                        <AlertDialogCancel>Tutup</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}

Index.layout = {
    breadcrumbs: [{ title: 'Approval Pengajuan', href: '/approval' }],
};