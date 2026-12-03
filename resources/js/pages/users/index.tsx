import AppLayout from "@/layouts/app-layout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { FormEvent, useState } from "react";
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

type UserRow = {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    e_url: string;
    d_url: string;
};

type PageLink = { url: string | null; label: string; active: boolean };

type Props = {
    users: { data: UserRow[]; links: PageLink[] };
    filters: { search?: string };
    c_url: string;
};

export default function Index({ users, filters, c_url }: Props) {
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
        if (confirm("Yakin hapus user ini?")) {
            router.delete(url, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manajemen User" />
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
                            placeholder="Cari nama atau email, lalu Enter..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </form>
                    <Link
                        href={c_url}
                        className="rounded bg-green-800 px-4 py-2 text-sm text-white hover:bg-green-900"
                    >
                        + Tambah User
                    </Link>
                </div>

                <div className="overflow-x-auto rounded border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">#</th>
                                <th className="p-3">Nama</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-4 text-center">
                                        Belum ada data.
                                    </td>
                                </tr>
                            )}
                            {[...users.data]
                                .sort((a, b) => a.id - b.id)
                                .map((u, index) => (
                                    <tr key={u.id} className="border-t">
                                        <td className="p-3">{index + 1}</td>
                                        <td className="p-3">{u.name}</td>
                                        <td className="p-3">{u.email}</td>
                                        <td className="p-3 capitalize">
                                            {u.role}
                                        </td>
                                        <td className="p-3">
                                            <span
                                                className={`rounded-sm px-2 py-1 text-xs ${
                                                    u.is_active
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-gray-200 text-gray-700"
                                                }`}
                                            >
                                                {u.is_active
                                                    ? "Aktif"
                                                    : "Nonaktif"}
                                            </span>
                                        </td>
                                        <td className="flex gap-2 p-3">
                                            <Link
                                                href={u.e_url}
                                                className="rounded bg-yellow-500 px-2.5 py-1.5 text-white hover:bg-yellow-600"
                                            >
                                                Edit
                                            </Link>

                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="destructive" className="bg-red-600 text-white hover:bg-red-700">
                                                        Hapus
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>
                                                            Konfirmasi Hapus
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Apakah Anda yakin
                                                            ingin menghapus user
                                                            ini?
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>

                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>
                                                            Batal
                                                        </AlertDialogCancel>
                                                        <AlertDialogAction className="bg-red-600 text-white hover:bg-red-700" onClick={() => remove(u.d_url)}>
                                                            Hapus
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                            {/* <button
                                                onClick={() => remove(u.d_url)}
                                                className="rounded bg-red-600 px-2.5 py-1.5 text-xs text-white hover:bg-red-700"
                                            >
                                                Hapus
                                            </button> */}
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-1">
                    {users.links.map((l, i) =>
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
    breadcrumbs: [
        {
            title: "User Management",
            href: "/users",
        },
    ],
};
