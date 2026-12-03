import UserForm from '@/components/user-form';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

type Props = {
    roles: string[];
    action: string;
    user: { name: string; email: string; role: string; is_active: boolean };
};

export default function Edit({ roles, action, user }: Props) {
    return (
        <>
            <Head title="Edit User" />
            <div className="p-6">
                <UserForm action={action} method="put" roles={roles} user={user} />
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: "User Management",
            href: "/users",
        },
        {
            title: "Edit",
            href: "#",
        },
    ],
};
