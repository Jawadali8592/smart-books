import Loader from '@/books-utilities/components/global/Loder/Loader';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { approval_of_member } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import { redirect } from 'next/navigation';

const page = async ({ searchParams }) => {
    const token = searchParams?.token || '';

    if (!token) {
        redirect('/');
    }

    try {
        let url = `${process.env.BACKEND_URL}${approval_of_member}`;
        let payload = { token };

        const response = await upload_api_template_fn({ url, payload, method: 'PATCH' });

        if (response.success) {
            redirect('/');
        } else {
            redirect('/');
        }
    } catch (error) {
        console.error('Error during approval:', error);
        redirect('/');
    }

    return (
        <div>
            <Loader />
        </div>
    );
};

export default page;
