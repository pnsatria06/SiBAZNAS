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

type MuzakiData = {
    nama_muzaki: string;
    alamat: string;
    no_telepon: string;
    jenis_zakat: string;
    nominal: number;
    tanggal_setor: string;
};

type Props = {
    action: string;
    method: 'post' | 'put';
    jenis_zakat: string[];
    muzaki?: MuzakiData;
};

export default function MuzakiForm({ action, method, jenis_zakat, muzaki }: Props) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, put, processing, errors } = useForm({
        nama_muzaki: muzaki?.nama_muzaki ?? '',
        alamat: muzaki?.alamat ?? '',
        no_telepon: muzaki?.no_telepon ?? '',
        jenis_zakat: muzaki?.jenis_zakat ?? '',
        nominal: muzaki ? String(muzaki.nominal) : '',
        tanggal_setor: muzaki?.tanggal_setor ?? today,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (method === 'put') {
            put(action);
        } else {
            post(action);
        }
    };

    const inputClass = 'w-full rounded border px-3 py-2 text-sm';
    const errorClass = 'mt-1 text-xs text-red-600';

    return (
        <form onSubmit={submit} className="max-w-xl space-y-4">
            <div>
                <Label htmlFor="nama_muzaki" className="mb-1 block text-sm font-medium">
                    Nama Muzaki
                </Label>
                <Input
                    id="nama_muzaki"
                    value={data.nama_muzaki}
                    onChange={(e) => setData('nama_muzaki', e.target.value)}
                    placeholder="Nama lengkap muzaki"
                    required
                />
                {errors.nama_muzaki && <p className={errorClass}>{errors.nama_muzaki}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label htmlFor="no_telepon" className="mb-1 block text-sm font-medium">
                        No. Telepon
                    </Label>
                    <Input
                        id="no_telepon"
                        value={data.no_telepon}
                        onChange={(e) => setData('no_telepon', e.target.value)}
                        placeholder="08xxxxxxxxxx"
                        required
                    />
                    {errors.no_telepon && <p className={errorClass}>{errors.no_telepon}</p>}
                </div>

                <div>
                    <Label htmlFor="tanggal_setor" className="mb-1 block text-sm font-medium">
                        Tanggal Setor
                    </Label>
                    <Input
                        id="tanggal_setor"
                        type="date"
                        value={data.tanggal_setor}
                        onChange={(e) => setData('tanggal_setor', e.target.value)}
                        required
                    />
                    {errors.tanggal_setor && <p className={errorClass}>{errors.tanggal_setor}</p>}
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label className="mb-1 block text-sm font-medium">Jenis Zakat</Label>
                    <Select
                        onValueChange={(value) => setData('jenis_zakat', value)}
                        value={data.jenis_zakat}
                    >
                        <SelectTrigger className="h-10 w-full text-sm">
                            <SelectValue placeholder="-- Pilih jenis zakat --" />
                        </SelectTrigger>
                        <SelectContent>
                            {jenis_zakat.map((j) => (
                                <SelectItem key={j} value={j}>
                                    {j}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.jenis_zakat && <p className={errorClass}>{errors.jenis_zakat}</p>}
                </div>

                <div>
                    <Label htmlFor="nominal" className="mb-1 block text-sm font-medium">
                        Nominal (Rp)
                    </Label>
                    <Input
                        id="nominal"
                        type="number"
                        min={0}
                        value={data.nominal}
                        onChange={(e) => setData('nominal', e.target.value)}
                        placeholder="500000"
                        required
                    />
                    {errors.nominal && <p className={errorClass}>{errors.nominal}</p>}
                </div>
            </div>

            <div>
                <Label htmlFor="alamat" className="mb-1 block text-sm font-medium">
                    Alamat
                </Label>
                <textarea
                    id="alamat"
                    rows={3}
                    className={inputClass}
                    value={data.alamat}
                    onChange={(e) => setData('alamat', e.target.value)}
                    placeholder="Alamat lengkap muzaki"
                    required
                />
                {errors.alamat && <p className={errorClass}>{errors.alamat}</p>}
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
                    href="/muzaki"
                    className="rounded border px-4 py-2 text-sm hover:bg-gray-200"
                >
                    Batal
                </Link>
            </div>
        </form>
    );
}