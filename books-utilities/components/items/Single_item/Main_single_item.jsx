import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import { items_page_path } from '@/books-utilities/links/ALL_links';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { products_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';
import Item_tabs from './tabs/Item_tabs';
import Item_profile_dropdown from './dropdowns/Item_profile_dropdown';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import IconEdit from '@/components/icon/icon-edit';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';

const Main_single_item = async ({ params }) => {
    let item_id = params['item-id'];
    let item = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${products_api_path}${item_id ? `/${item_id}` : ''}`);
        item = data?.payload?.item;
    } catch (error) {
        console.log(error.message);
    }
    // console.log(item);

    if (!item) {
        // console.log(payment);

        return <Resource_not_found />;
    }

    return (
        <>
            <div className="sticky top-2 z-10 mx-4 shadow-cardbox rounded-[6px] bg-white dark:bg-black">
                {/* head */}
                <div className="flex w-full items-center justify-between  p-3">
                    <div>
                        <h1 className="font-inter text-[18px] dark:text-dark-light font-bold uppercase ">{item?.name}</h1>
                    </div>
                    <div className="flex gap-[14px] items-center">
                        <div className="" title="Edit">
                            <DynamicLinkCover className={" "} link={`${item_id}/edit`}>
                                <div className='border rounded-[6px] p-2'>
                                <IconEdit className="cursor-pointer" />
                                </div>
                            </DynamicLinkCover>
                        </div>
                        <div className="">
                            <Item_profile_dropdown item={item} />
                        </div>
                        <Side_single_entity_view_back_button path={items_page_path} />
                    </div>
                </div>
                {/* <div className="flex items-center justify-between p-2">
                    <div className="flex mr-3 "></div>
                </div> */}
                {/* head */}
            </div>

            <div className="pt-4 mx-4">
                <div className="">
                    <Item_tabs item={item} />
                </div>
            </div>
        </>
    );
};

export default Main_single_item;
