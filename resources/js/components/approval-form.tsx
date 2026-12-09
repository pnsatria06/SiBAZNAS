import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type ApprovalData = {
    pengajuan_id: number;
    tahap_approval: string;
    status_approval: string;
    catatan: string;
    tanggal_approval: string;
};

type Props = {
    action: string;
    method: 'post' | 'put';
    tahap_list: string[];
    status_list: string[];
    approval?: ApprovalData;
};

export default function ApprovalForm({
    action,
    method,
    tahap_list,
    status_list,
    approval,
}: Props) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, put, processing, errors } = useForm({
        pengajuan_id: approval ? String(approval.pengajuan_id) : '',
        tahap_approval: approval?.tahap_approval ?? '',
        status_approval: approval?.status_approval ?? 'menunggu',
        catatan: approval?.catatan ?? '',
        tanggal_approval: approval?.tanggal_approval ?? today,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (method === 'put') {
            put(action);
        } else {
            post(action);
        }
    };

    const errorClass = 'mt-1 text-xs text-red-600';

    return (
        <form onSubmit={submit} className="max-w-xl space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label htmlFor="pengajuan_id" className="mb-1 block text-sm font-medium">
                        ID Pengajuan
                    </Label>
                    <Input
                        id="pengajuan_id"
                        type="number"
                        min={1}
                        value={data.pengajuan_id}
                        onChange={(e) => setData('pengajuan_id', e.target.value)}
                        placeholder="Contoh: 1"
                        required
                    />
                    {errors.pengajuan_id && <p className={errorClass}>{errors.pengajuan_id}</p>}
                </div>

                <div>
                    <Label htmlFor="tanggal_approval" className="mb-1 block text-sm font-medium">
                        Tanggal Approval
                    </Label>
                    <Input
                        id="tanggal_approval"
                        type="date"
                        value={data.tanggal_approval}
                        onChange={(e) => setData('tanggal_approval', e.target.value)}
                    />
                    {errors.tanggal_approval && (
                        <p className={errorClass}>{errors.tanggal_approval}</p>
                    )}
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label className="mb-1 block text-sm font-medium">Tahap Approval</Label>
                    <Select
                        onValueChange={(value) => setData('tahap_approval', value)}
                        value={data.tahap_approval}
                    >
                        <SelectTrigger className="h-10 w-full text-sm">
                            <SelectValue placeholder="-- Pilih tahap --" />
                        </SelectTrigger>
                        <SelectContent>
                            {tahap_list.map((t) => (
                                <SelectItem key={t} value={t}>
                                    {t}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.tahap_approval && <p className={errorClass}>{errors.tahap_approval}</p>}
                </div>

                <div>
                    <Label className="mb-1 block text-sm font-medium">Status Approval</Label>
                    <Select
                        onValueChange={(value) => setData('status_approval', value)}
                        value={data.status_approval}
                    >
                        <SelectTrigger className="h-10 w-full text-sm capitalize">
                            <SelectValue placeholder="-- Pilih status --" />
                        </SelectTrigger>
                        <SelectContent>
                            {status_list.map((s) => (
                                <SelectItem key={s} value={s} className="capitalize">
                                    {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.status_approval && (
                        <p className={errorClass}>{errors.status_approval}</p>
                    )}
                </div>
            </div>

            <div>
                <Label htmlFor="catatan" className="mb-1 block text-sm font-medium">
                    Catatan
                </Label>
                <textarea
                    id="catatan"
                    rows={3}
                    className="w-full rounded border px-3 py-2 text-sm"
                    value={data.catatan}
                    onChange={(e) => setData('catatan', e.target.value)}
                    placeholder="Tambahkan catatan (opsional)"
                />
                {errors.catatan && <p className={errorClass}>{errors.catatan}</p>}
            </div>

            <div className="flex gap-2">
                <Button
                    type="submit"
                    disabled={processing}
                    className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
                >
                    Simpan
                </Button>
                <Link
                    href="/approval"
                    className="rounded border px-4 py-2 text-sm hover:bg-gray-200"
                >
                    Batal
                </Link>
            </div>
        </form>
    );
}