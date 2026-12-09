import ApprovalForm from '@/components/approval-form';
import { Head } from '@inertiajs/react';

type Props = {
    tahap_list: string[];
    status_list: string[];
    action: string;
};

export default function Create({ tahap_list, status_list, action }: Props) {
    return (
        <>
            <Head title="Tambah Approval" />
            <div className="p-6">
                <ApprovalForm
                    action={action}
                    method="post"
                    tahap_list={tahap_list}
                    status_list={status_list}
                />
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Approval Pengajuan', href: '/approval' },
        { title: 'Tambah', href: '/approval/create' },
    ],
};