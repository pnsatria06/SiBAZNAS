import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
}
from "@/components/ui/table";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    e_url?: string;
    d_url?: string;
};

interface Props {
    filters?: {
        search?: string;
    };
    users: {
        data: User[];
    };
    c_url?: string;
}

export default function UserIndex({
    users,
    c_url,
    filters = {},
}: Props) {
    const [search, setSearch] = useState(filters.search ?? "");
    const userRows = users?.data ?? [];

    return (
        <>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="relative overflow-hidden rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h1 className="text-xl font-semibold">Daftar User</h1>

                        {c_url && (
                            <a
                                href={c_url}
                                className="inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                Tambah User
                            </a>
                        )}
                    </div>

                    <div className="mb-4">
                        <Input
                            value={search}
                            placeholder="Cari nama atau email..."
                            onChange={(e) => {
                                const value = e.target.value;
                                setSearch(value);

                                router.get(
                                    "/users",
                                    { search: value || undefined },
                                    {
                                        preserveState: true,
                                        preserveScroll: true,
                                        replace: true,
                                    }
                                );
                            }}
                        />
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userRows.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                                        Tidak ada data user.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                userRows.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>{user.id}</TableCell>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.role}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                {user.e_url && (
                                                    <a
                                                        href={user.e_url}
                                                        className="text-primary hover:underline"
                                                    >
                                                        Edit
                                                    </a>
                                                )}
                                                {user.d_url && (
                                                    <a
                                                        href={user.d_url}
                                                        className="text-destructive hover:underline"
                                                    >
                                                        Hapus
                                                    </a>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </>
    );
}

UserIndex.layout = {
    breadcrumbs: [
        {
            title: "Users Management",
            href: "users",
        },
    ],
};
