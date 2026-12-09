import MuzakiForm from '@/components/muzaki-form';
import { Head } from '@inertiajs/react';

type Props = { jenis_zakat: string[]; action: string };

export default function Create({ jenis_zakat, action }: Props) {
    return (
        <>
            <Head title="Tambah Muzaki" />
            <div className="p-6">
                <MuzakiForm action={action} method="post" jenis_zakat={jenis_zakat} />
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Manajemen Muzaki', href: '/muzaki' },
        { title: 'Tambah', href: '/muzaki/create' },
    ],
};