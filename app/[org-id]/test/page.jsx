'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { ErrorParserFn } from '@/books-utilities/utils/helper_functions/errors/errorParser';
import { fetchIpData } from '@/books-utilities/utils/helper_functions/IpFunctions/Current_IpData';
import fphHeaders from '@/books-utilities/utils/helper_functions/IpFunctions/fraudPreventionHeaders/FphHeaders';
import { test_fraud_prevention_hmrc_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { getTenantofOrg } from '@/console-utilities/hooks/get_tenant';
import { useMutation } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

const page = () => {
    const mutation = useMutation({
        mutationFn: ({ url, payload, headers }) => upload_api_template_fn({ url, payload, headers }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            toast.success(`${data?.msg}`);
        },
    });

    const testapi = async () => {
        const tenantOfOrg = await getTenantofOrg();
        console.log(tenantOfOrg?.tenant)
        // const headers = await fphHeaders();

        // let data = {};

        // mutation.mutate({
        //     url: test_fraud_prevention_hmrc_api_path,
        //     payload: data,
        //     headers: headers,
        // });
    };

    // const testapi2 = () => {
    //     try {
    //         let err = [
    //             'password: Password must contain at least one uppercase letter, one lowercase letter, and one number',
    //             'email: Validation len on email failed',
    //             'password: Password must be at least 8 characters long',
    //         ];
    //         // let err = 'hello error'
    //         ErrorParserFn(err)
    //     } catch (error) {
    //         // Convert \n to JSX lines
    //         toast.error(error.message);

    //     }
    // };
    // console.log(JSON.stringify(userData, null, 2));

    return (
        <div>
            <h1>HMRC Test Fraud Prevention Headers</h1>

            <>
                <Dynamic_btn
                    loading={mutation.isPending}
                    disabled={mutation.isPending}
                    text={'Test'}
                    onClick={() => {
                        testapi();
                    }}
                />

                {/* <Dynamic_btn
                    loading={null}
                    disabled={null}
                    text={'error'}
                    onClick={() => {
                        testapi2();
                    }}
                /> */}
            </>
        </div>
    );
};

export default page;
