import ApprovalForm from '@/components/approval-form';
import { Head } from '@inertiajs/react';

type Props = {
    tahap_list: string[];
    status_list: string[];
    action: string;
    approval: {
        pengajuan_id: number;
        tahap_approval: string;
        status_approval: string;
        catatan: string;
        tanggal_approval: string;
    };
};

export default function Edit({ tahap_list, status_list, action, approval }: Props) {
    return (
        <>
            <Head title="Edit Approval" />
            <div className="p-6">
                <ApprovalForm
                    action={action}
                    method="put"
                    tahap_list={tahap_list}
                    status_list={status_list}
                    approval={approval}
                />
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        { title: 'Approval Pengajuan', href: '/approval' },
        { title: 'Edit', href: '#' },
    ],
};