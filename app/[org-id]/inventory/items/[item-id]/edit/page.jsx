import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import Create_product from '@/books-utilities/components/products/create_products/Create_product';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { products_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import moment from 'moment';
import React from 'react';

const page = async ({ params }) => {
    let item_id = params['item-id'];
    let item = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${products_api_path}${item_id ? `/${item_id}` : ''}`);
        item = data?.payload?.item;
    } catch (error) {
        console.log(error.message);
    }

    if (!item) {
        return <Resource_not_found />;
    }

    // console.log(item);
    return (
        <>
            <div>
                <div className="sticky top-[58px] z-10 border-b flex items-center justify-between bg-white p-4 dark:bg-black">
                    <h1 className="text-xl font-bold">Edit : {item?.name || ''}</h1>
                    <div>
                        <Side_single_entity_view_back_button path={'back'} />
                    </div>
                </div>

                <div className="panel container my-5">
                    <Create_product modal={false} itemForEdit={item} />
                </div>
            </div>
        </>
    );
};

export default page;
