import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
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

type UserData = {
    name: string;
    email: string;
    role: string;
    is_active: boolean;
};

type Props = {
    action: string;
    method: 'post' | 'put';
    roles: string[];
    user?: UserData;
};

export default function UserForm({ action, method, roles, user }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: user?.role ?? (roles.includes('administrator') ? 'administrator' : roles[0] ?? ''),
        is_active: user?.is_active ?? true,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (method === 'put') {
            put(action);
        } else {
            post(action);
        }
    };

    const input = 'w-full rounded border px-3 py-2 text-sm';
    const error = 'mt-1 text-xs text-red-600';

    return (
        <form onSubmit={submit} className="max-w-xl space-y-4">
            <div>
                <Label htmlFor="name" className="mb-1 block text-sm font-medium">Nama</Label>
                <Input id="name" value={data.name}
                    onChange={(e) => setData('name', e.target.value)} placeholder="Nama pengguna" required />
                {errors.name && <p className={error}>{errors.name}</p>}
            </div>

            <div>
                <Label htmlFor="email" className="mb-1 block text-sm font-medium">Email</Label>
                <Input id="email" type="email" value={data.email}
                    onChange={(e) => setData('email', e.target.value)} placeholder="nama@email.com" required />
                {errors.email && <p className={error}>{errors.email}</p>}
            </div>

            <div>
                <Label htmlFor="password" className="mb-1 block text-sm font-medium">
                    Password {user && <span className="text-xs text-gray-500">(kosongkan jika tidak diubah)</span>}
                </Label>
                <Input id="password" type="password" value={data.password}
                    onChange={(e) => setData('password', e.target.value)} placeholder="Gunakan kombinasi simbol dan angka" />
                {errors.password && <p className={error}>{errors.password}</p>}
            </div>

            <div>
                <Label htmlFor="password_confirmation" className="mb-1 block text-sm font-medium">Konfirmasi Password</Label>
                <Input id="password_confirmation" type="password" value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)} placeholder="Konfirmasi password Anda" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <Label className="mb-1 block text-sm font-medium">Role</Label>
                    <Select onValueChange={(value) => setData('role', value)} value={data.role}>
                        <SelectTrigger className="h-12 w-full text-base">
                            <SelectValue placeholder="-- Pilih role --" />
                        </SelectTrigger>
                        <SelectContent className="w-full">
                            {roles.map((r) => (
                                <SelectItem key={r} value={r} className="py-3 text-base">
                                    {r.replaceAll('_', ' ').replace(/\b\w/g, (char) => char.toUpperCase())}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.role && <p className={error}>{errors.role}</p>}
                </div>

                <div>
                    <Label className="flex items-center gap-2 text-sm">Status</Label>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={data.is_active}
                        aria-label="Akun aktif"
                        onClick={() => setData('is_active', !data.is_active)}
                        className={`input mt-2 inline-flex h-6 w-11 items-center rounded-full transition-colors ${data.is_active ? 'bg-green-800' : 'bg-gray-300'}`}
                    >
                        <span className={`h-4 w-4 rounded-full bg-white transition-transform ${data.is_active ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            </div>

            <div className="flex gap-2">
                <Button type="submit" disabled={processing}
                    className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900">
                    Simpan
                </Button>
                <Link href="/users" className="rounded border px-4 py-2 text-sm hover:bg-gray-200">
                    Batal
                </Link>
            </div>
        </form>
    );
}
