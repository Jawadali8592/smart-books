'use client';
import React, { useEffect, useState } from 'react';
import SelectCountry from '../../../components/global/SelectCountry';
import Bluebtn from '../global/Bluebtn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import TransparentBtn from '../../../components/global/TransparentBtn';
// import GlobalDropdown from "../global/GlobalDropdown";
import { useForm } from 'react-hook-form';
import GlobalDropdown_advance from '../../../components/global/GlobalDropdown_advance';
import { DropDownDownArrow } from '../global/SVGS/AllSvgs';
import { c_types } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { fetchIpData } from '@/books-utilities/utils/helper_functions/IpFunctions/Current_IpData';

export default function SelectCompanyCountry({ step, countrylist, user_session }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [countryDetail, setcountryDetail] = useState(null);
    const [user_sesssion, setUser_session] = useState(null);
    const [IPData, setIPData] = useState(null);

    async function getuser_session() {
        let users_session = await loggeduser();
        setUser_session(() => users_session?.user);
        const ipData = await fetchIpData();
        setIPData(ipData);
    }

    useEffect(() => {
        let UserSesssion = getuser_session();
    }, []);

    const { push, back } = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    // const type = searchParams.get('type')
    const current = new URLSearchParams(Array.from(searchParams.entries()));

    const onSubmit = async (data) => {
        // console.log(countryDetail.code);

        if (countryDetail?.code == 'GB' && data.business_type == 'lc') {
            current.set('step', '1');
            current.set('country', countryDetail?.code);
            current.set('business_type', data?.business_type);
            current.set('samecountry', 'true');
            const search = current.toString();
            const query = search ? `?${search}` : '';
            push(`${pathname}${query}`);
        } else {
            current.set('step', '1');
            current.set('country', countryDetail?.code);
            current.set('business_type', data?.business_type);
            const search = current.toString();
            const query = search ? `?${search}` : '';
            push(`${pathname}${query}`);

            // push(
            //     pathname +
            //       `?step=3${type ? `&type=${type}` : ""}${
            //         countryDetail.code ? `&country=${countryDetail.code}` : ""
            //       }`
            //   );
        }
    };

    const BackToStep = async () => {
        back();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full py-[30px] pb-[40px] ">
            {/* <div className="rounded-[7px] p-[15px] w-full flex justify-center border-low items-center">
        Step {step} of 4
      </div> */}
            <div className="rounded-md bg-white p-5 dark:bg-black md:px-14">
                <h1 className="mt-10 text-center text-[24px] dark:text-dark-light font-semibold">Welcome {user_session?.user?.firstname || user_session?.user?.lastname}!</h1>
                <p className="text-md mt-[20px] text-center font-[400]  text-[#252525] dark:text-white-dark">Let us know where your business is & we’ll optimize smartbooks accordingly!</p>

                <div className="mt-7  rounded-lg  border dark:border-dark  border-slate-200 px-4 py-10 md:flex-row">
                    <div className="mx-auto flex max-w-[550px] flex-wrap items-center gap-5 xl:flex-nowrap">
                        <div className="w-full ">
                            <SelectCountry
                                label={'Organisation Location*'}
                                // countrylist={countrylist}
                                icon={DropDownDownArrow}
                                setcountryDetail={setcountryDetail}
                                defaultCountryCode={IPData?.country_code || ''}
                            />
                        </div>
                        <div className="w-full ">
                            <GlobalDropdown_advance
                                label={'Organisation type*'}
                                name={'business_type'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'Please choose your org type'}
                                setValue={setValue}
                                options={c_types}
                                searching={true}
                            />
                        </div>
                    </div>
                </div>

                <div className="mb-32 mt-[20px] flex flex-col items-start justify-start gap-[15px]">
                    <div className="text-xs font-semibold">
                        <span className="text-xs font-[400] dark:text-dark-light">Data Centre :</span>
                        {' ' + 'United Kingdom'}
                    </div>
                    <p className=" text-xs font-[400] text-light_grey dark:text-dark-light">
                        Your data will be securely stored in our state-of-the-art data centres, with the location tailored to your selected region. This ensures optimal performance, compliance, and
                        data sovereignty based on your preferences
                    </p>
                </div>
            </div>

            <div className="my-5 flex items-center justify-between">
                <TransparentBtn className={''} text={'Cancel'} type={'button'} onClick={BackToStep} />
                <Bluebtn className={'btn btn-primary'} text={'Next'} type={'submit'} />
            </div>
        </form>
    );
}
