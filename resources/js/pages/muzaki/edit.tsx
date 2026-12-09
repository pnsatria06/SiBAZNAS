import MuzakiForm from '@/components/muzaki-form';
import { Head } from '@inertiajs/react';

type Props = {
    jenis_zakat: string[];
    action: string;
    muzaki: {
        nama_muzaki: string;
        alamat: string;
        no_telepon: string;
        jenis_zakat: string;
        nominal: number;
        tanggal_setor: string;
    };
};

export default function Edit({ jenis_zakat, action, muzaki }: Props) {
    return (
        <>
            <Head title="Edit Muzaki" />
            <div className="p-6">
                <MuzakiForm
                    action={action}
                    method="put"
                    jenis_zakat={jenis_zakat}
                    muzaki={muzaki}
                />
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        { title: 'Manajemen Muzaki', href: '/muzaki' },
        { title: 'Edit', href: '#' },
    ],
};