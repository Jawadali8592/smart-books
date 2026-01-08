'use client';
import React, { useState } from 'react';
import Dropdown from '@/components/dropdown';
import { add, associate, bundle, combine, Create, dele, drpsv, edit, Genrate, product, stock, update } from '../global/SVGS/AllSvgs';
import { useSelector } from 'react-redux';
import { purchasesvg } from '@/headerlayoututils/SVG';
import PopUp from '@/components/PopUp';
import Morefilterspopup from './Morefilterspopup';

export default function Searchbuttons() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const [modal, setModal] = useState(false);

    const Bulk = [
        { svg: product, text: 'Product operations (wizard)' },
        { svg: edit, text: 'Editing products in the sheet' },
        { svg: Genrate, text: 'Generate Text(AI)' },
        { svg: Create, text: 'Create offers in the marketplace' },
        { svg: update, text: 'Create/update products in the online store' },
        { svg: associate, text: 'Associate with products from the shop/wholesale' },
        { svg: bundle, text: 'Create a bundle from selected products' },
        { svg: combine, text: 'Combine as variants' },
        { svg: stock, text: 'Stocktake products' },
        { svg: add, text: 'Add to purchase order' },
        { svg: dele, text: 'Delete products from BL inventory' },
    ];

    return (
        <div className="mt-5 flex gap-4">
            <div className="dropdown">
                <Dropdown
                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                    btnClassName="btn shadow-none dropdown-toggle gap-2"
                    button={
                        <>
                            <h2>Bulk actions</h2>
                            {drpsv}
                        </>
                    }
                >
                    <ul className="!min-w-[350px]">
                        <h2 className="mx-1 p-2 text-[12px] font-semibold">Operations</h2>
                        {Bulk.map((item, index) => (
                            <div key={index} className="mx-2 flex items-center gap-3  rounded-[6px] p-3 hover:bg-primary hover:text-white">
                                {item.svg}
                                {item.text}
                            </div>
                        ))}
                    </ul>
                </Dropdown>
            </div>

            <div className="btn gap-2 shadow-none">
                <h2>Price Range</h2>
                {drpsv}
            </div>
            <div className="btn gap-2 shadow-none">
                <h2>Type</h2>
                {drpsv}
            </div>
            <div className="btn gap-2 shadow-none">
                <h2>Location</h2>
                {drpsv}
            </div>
            <div className="btn gap-2 shadow-none">
                <h2>Threshold</h2>
                {drpsv}
            </div>
            <div className="btn gap-2 shadow-none">
                <h2>Supplier</h2>
                {drpsv}
            </div>
            <div onClick={() => setModal(true)} className="btn gap-2 shadow-none">
                <h2>More Filters</h2>
                {drpsv}
            </div>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[1400px] h-auto">
                <div className=''>
            <Morefilterspopup/>
                </div>
            </PopUp>
        </div>
    );
}
