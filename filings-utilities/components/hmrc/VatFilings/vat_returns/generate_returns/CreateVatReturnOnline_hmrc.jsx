import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';

import { rq_get_tax_filing_settings_key, rq_get_vat_returns } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import PopUp from '@/components/PopUp';
import { Loader } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import React, { Suspense, useState } from 'react';
import { toast } from 'sonner';

const CreateVatReturnOnlineModal = dynamic(() => import('./modals/CreateVatReturnOnlineModal'), {
    ssr: false,
});

const CreateVatReturnOnline_hmrc = () => {
    const [modal, setModal] = useState(false);

    return (
        <>
            <div>
                <button
                    className="btn btn-outline-primary"
                    onClick={() => {
                        setModal(true);
                    }}
                >
                    File Online
                </button>
            </div>
            <PopUp modal={modal} setModal={setModal} maxWidth={'max-w-xl'} modalTitle={'Create Online'}>
                <Suspense fallback={<WheelLoaderIcon className='h-5 w-5' />}>
                    {modal && (
                        <CreateVatReturnOnlineModal
                            open={modal}
                            onClose={() => {
                                setModal(false);
                            }}
                        />
                    )}
                </Suspense>
            </PopUp>
        </>
    );
};

export default CreateVatReturnOnline_hmrc;
