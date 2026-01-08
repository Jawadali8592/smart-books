'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import ConsoleOrgsDropdowns from '../dropdowns/ConsoleOrgsDropdowns';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { console_create_orgs_page_path, create_books_orgs_page_path } from '@/books-utilities/links/ALL_links';

const FormToSelectInBooks = ({ orgs }) => {
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    let org_field = 'org';
    let selectedorg = watch(org_field);
    const { start_routing } = custom_router_hook();
    const onSubmit = async (data) => {
        // const path = `/${data?.org}${create_books_orgs_page_path}`;
        const path = `${console_create_orgs_page_path}?step=1&books_org=true&console_org_id=${data?.org}`;
        start_routing(path, 'push');
    };

    return (
        <div className="relative h-full border border-white dark:border-none">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mx-auto w-full md:w-[70%]">
                    <div className="mx-auto mb-70">
                        <ConsoleOrgsDropdowns
                            label={'Organisation'}
                            name={org_field}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Find or add an organisation'}
                            setValue={setValue}
                            label_style={'text-[14px] font-[400]'}
                            options={orgs?.data}
                            show_add_new_btn={true}
                        />
                    </div>
                </div>

                <div className="mx-auto mt-[60%] md:left-10 lg:left-0">
                    <button type="submit" className="btn btn-primary mx-auto" disabled={selectedorg ? false : true}>
                        Continue
                    </button>

                    <h3 className="mt-6 text-center text-[14px] font-[600px]">
                        By creating a new account, you agree to our <span className="text-primary">Terms of Service.</span>
                    </h3>
                </div>
            </form>
        </div>
    );
};

export default FormToSelectInBooks;
