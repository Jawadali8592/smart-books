import React from 'react';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
import Link from 'next/link';
import SelectDropdown from '@/books-utilities/components/selectcompany/SelectDropdown';

const ManageOrganization = async ({ organizations }) => {
    const org_svg = (
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 36 36" fill="none">
            <path
                d="M33.4286 0H18C17.318 0 16.664 0.270918 16.1817 0.753154C15.6995 1.23539 15.4286 1.88944 15.4286 2.57143V15.4286H2.57143C1.88944 15.4286 1.23539 15.6995 0.753154 16.1817C0.270918 16.664 0 17.318 0 18V36H36V2.57143C36 1.88944 35.7291 1.23539 35.2468 0.753154C34.7646 0.270918 34.1106 0 33.4286 0ZM9 33.4286V24.4286H14.1429V33.4286H9ZM33.4286 33.4286H16.7143V23.1429C16.7143 22.8019 16.5788 22.4748 16.3377 22.2337C16.0966 21.9926 15.7696 21.8571 15.4286 21.8571H7.71429C7.37329 21.8571 7.04627 21.9926 6.80515 22.2337C6.56403 22.4748 6.42857 22.8019 6.42857 23.1429V33.4286H2.57143V18H18V2.57143H33.4286V33.4286Z"
                fill="#2D2D63"
            />
            <path
                d="M20.5714 7.71429H23.1429V10.2857H20.5714V7.71429ZM28.2857 7.71429H30.8571V10.2857H28.2857V7.71429ZM20.5714 15.4286H23.1429V18H20.5714V15.4286ZM28.2857 15.4286H30.8571V18H28.2857V15.4286ZM20.5714 23.1429H23.1429V25.7143H20.5714V23.1429ZM28.2857 23.1429H30.8571V25.7143H28.2857V23.1429Z"
                fill="#2D2D63"
            />
        </svg>
    );

    // console.log(organizations)

    return (
        <div>
            <div className="grid w-full gap-4">
                {organizations?.map((data, index) => (
                    <div key={index}>
                        <div className="grid grid-cols-6 gap-7 border-b border-t border-b-slate-200 border-t-slate-200 p-3 transition-all duration-300 hover:bg-[#4361EE12]">
                            <div className="col-span-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div>{org_svg}</div>
                                    <p className="text-xs ">{(data?.name?.length > 20 ? data?.name?.slice(0, 20).toUpperCase() + '....' : data?.name?.toUpperCase()) || ''}</p>
                                    <div
                                        className={`}  rounded-[5px]  border border-[#4361EE] bg-white px-2 py-1 text-xs uppercase
                                    text-[#4361EE]`}
                                    >
                                        {data.type == 'test' ? 'FREE' : 'TRAIL'}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    {/* <span className="cursor-pointer">{settings}</span> */}
                                    <Link href={`/${data?.id}/home`} className="block rounded-lg bg-[#4361EE] px-4 py-2 text-xs text-white">
                                        Open
                                    </Link>
                                </div>
                            </div>

                            <div className="col-span-2 flex items-center justify-end gap-5">
                                <div>
                                    <p className="text-xs text-[#4361EE] ">Location : {get_country(data?.country) ?? ''} </p>
                                    <p className="text-xs text-[#4361EE] ">BID : {data?.id?.slice(0, 7)}</p>
                                    <p className="text-xs text-[#4361EE] ">Created on {new Date(data.createdAt).toDateString()} </p>
                                </div>
                                <div>
                                    <SelectDropdown id={data?.id} index={index} user_id={data?.owner_id} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageOrganization;
