import UserForm from '@/components/user-form';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Create({ roles, action }: { roles: string[]; action: string }) {
    return (
        <>
            <Head title="Tambah User" />
            <div className="p-6">
                <UserForm action={action} method="post" roles={roles} />
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        {
            title: "User Management",
            href: "/users",
        },
        {
            title: "Tambah",
            href: "/users/create",
        },
    ],
};
