'use client';
import Swal from 'sweetalert2';
import { useState } from 'react';
import { doublearrowl, doublearrowr, grid1, grid2, singlearrowl, singlrarrowr } from '@/books-utilities/components/global/SVGS/AllSvgs';
import IconSearch from '@/components/icon/icon-search';

export default function Locationsection7() {
    const [gridView, setGridView] = useState(1); // 1 for single column, 2 for two columns, 3 for three columns

    const users = [
        'Incident Report',
        'Delete it',
        'MACAW DEMO  ',
        'Incident Report',
      

    ];

    const showAlert = (grid) => {
        Swal.fire({
            icon: 'success',
            title: `Grid View  is enabled`,
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 2000,
            padding: '10px 20px',
        });
    };

    return (
        <div>
            <h2 className="text-[14px] font-bold">Select the Incident Form Template  that can work in the 1-3 Faraday Close BN133RB site</h2>
            <div className="mt-6 flex items-center justify-between">
                <div className="flex w-full items-center gap-6">
                    <div className="relative w-full max-w-[330px]">
                        <input type="text" className="peer form-input ltr:pr-9 rtl:pl-9" placeholder="Search" />
                        <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-2 rtl:left-2">
                            <IconSearch />
                        </div>
                    </div>
                   
                </div>

                <div className="hidden items-center gap-4 xl:flex">
                    {/* Single Column View */}
                    <div
                        className="cursor-pointer"
                        onClick={() => {
                            setGridView(1);
                        }}
                    >
                        {grid1}
                    </div>
                    {/* Two Column View */}
                    <div
                        className="cursor-pointer"
                        onClick={() => {
                            setGridView(2);
                            showAlert(2);
                        }}
                    >
                        {grid2}
                    </div>
                </div>
            </div>

            {/* Change layout dynamically */}
            <div className={`mt-4 ${gridView === 1 ? 'block' : gridView === 2 ? 'grid gap-4 xl:grid-cols-2' : ''}`}>
                {users.map((user, index) => (
                    <div
                        key={index}
                        className={` p-3 transition hover:bg-gray-100 ${gridView === 1 ? 'items-center justify-between  border-b md:flex' : 'items-center  justify-between  border md:flex '}`}
                    >
                        <span className="text-[14px]">{user}</span>
                        <div className="mt-5  flex gap-3 md:mt-0">
                            <button className="btn btn-outline-primary">Disable</button>
                            <button className="btn btn-primary">Enable</button>
                        </div>
                    </div>
                ))}
            </div>

         
        </div>
    );
}
