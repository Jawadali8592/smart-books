'use client';
import React, { useState } from 'react';
import { TreeDotforSelectCompnay } from '../global/SVGS/AllSvgs';
import Link from 'next/link';
import { set } from 'react-hook-form';
import { change_default_company } from '@/books-utilities/utils/paths/Backend_paths';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { default_company_change_fn } from '@/books-utilities/utils/All_apis/APIS';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Dots_svg from '../global/Special_svgs/Dots_svg';
import Loader from '../global/Loder/Loader';

const SelectDropdown = ({ id, user_id, index }) => {
    const [open, setopen] = useState(false);



     console.log(user_id, id)

    window.addEventListener(
        'click',
        (event) => {
            if (event.target.id != index) {
                setopen(false);
            }
        },
        true
    );

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => default_company_change_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`something went wrong.`);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            toast.success(`Your Company is Change`);
        },
    });

    async function change_defualt() {
        let payload = {
            org_id: id || undefined,
            user_id: user_id || undefined,
        };

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${change_default_company}`,
            payload: payload,
        });
    }

    return (
        <div className="relative">
            <div
                onClick={() => {
                    setopen(!open);
                }}
                className="cursor-pointer"
            >
                <i>
                    <Dots_svg id={index} />
                </i>
            </div>
            <div id={index} className={` absolute overflow-hidden  shadow-md ${open ? 'max-h-52' : 'max-h-0'}`}>
                <div id={index} className=" left-2 top-7 grid w-32 gap-2.5 rounded-[5px] bg-white p-2 ">
                    {mutation.isPending ? (
                        <Loader />
                    ) : (
                        <button
                            id={index}
                            disabled={mutation?.isPending}
                            onClick={() => {
                                change_defualt();
                            }}
                            className="flex w-fit items-center  justify-center rounded-[7px] bg-[#4361EE]  p-2.5           px-3"
                        >
                            <p id={index} className="font-helvatica  text-[12px] text-white">
                                Mark as default
                            </p>
                        </button>
                    )}

                    <button
                        id={index}
                        // href={"#"}
                        className="flex w-fit items-center  justify-center rounded-[7px] bg-white  p-2.5           px-3"
                    >
                        <p id={index} className="font-helvatica  text-[12px] text-[#F00]">
                            Delete
                        </p>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SelectDropdown;
