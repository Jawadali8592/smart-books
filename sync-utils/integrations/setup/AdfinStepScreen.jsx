'use client';
import React, { useCallback, useMemo, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { adfin_biller_accesss } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'sonner';
import Link from 'next/link';
import Image from 'next/image';
import { Adfin_integration_api_path } from '@/books-utilities/utils/paths/Backend_paths';

const AdfinStepScreen = ({ tenantId, orgId }) => {
    const searchParams = useSearchParams();
    const { push } = useRouter();
    const pathname = usePathname();

    const code = useMemo(() => searchParams.get('code'), [searchParams]);

    const mutationStateRef = useRef({
        isProcessing: false,
        hasCompleted: false,
    });

    const handleGetBillerAccess = useCallback(
        async (tenantId) => {
            console.log('it runs');
            if (mutationStateRef.current.isProcessing || mutationStateRef.current.hasCompleted) {
                return null;
            }

            try {
                mutationStateRef.current.isProcessing = true;

                // console.log(`${process.env.NEXT_PUBLIC_PAY_BACKEND_URL}${adfin_biller_accesss}/${tenantId}`);

                const response = await axios.post(`${process.env.BACKEND_URL}${Adfin_integration_api_path}`, {
                    tenantId: tenantId,
                    org_id: orgId,
                    code: code?.trim(),
                });

                if (response?.data?.success && response?.data?.payload?.message) {
                    toast.success(response.data.payload.message);
                    push('/');
                    mutationStateRef.current.hasCompleted = true;
                }

                return response;
            } catch (error) {
                mutationStateRef.current.isProcessing = false;

                if (error.response) {
                    console.error('Server responded with error status:', error.response.status);
                    console.error('Error data:', error.response.data);
                    toast.error(error.response.data.message || 'Request failed with server error');
                } else if (error.request) {
                    console.error('No response received:', error.request);
                    toast.error('No response received from server');
                } else {
                    console.error('Request setup error:', error.message);
                    toast.error('Failed to setup request');
                }
                throw error;
            } finally {
                mutationStateRef.current.isProcessing = false;
            }
        },
        [code, push]
    );

    const mutation = useMutation({
        mutationFn: handleGetBillerAccess,
        onError: () => {
            mutationStateRef.current.isProcessing = false;
            mutationStateRef.current.hasCompleted = false;
        },
    });

    useMemo(() => {
        if (code && tenantId && !mutationStateRef.current.isProcessing && !mutationStateRef.current.hasCompleted) {
            mutation.mutate(tenantId);
        }
    }, [code, tenantId, mutation.mutate]);

    return (
        <div>
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
                <div className="px-6 py-16 text-center font-semibold before:container before:absolute before:left-1/2 before:aspect-square before:-translate-x-1/2 before:rounded-full before:bg-[linear-gradient(180deg,#4361EE_0%,rgba(67,97,238,0)_50.73%)] before:opacity-10 md:py-20">
                    <div className="relative">
                        <div className="light-img mx-auto -mt-10 w-full max-w-xs md:-mt-20 md:max-w-lg">
                            <Image src="/books/assets/images/error/maintenence-light.svg" alt="maintenance" layout="responsive" width={500} height={300} objectFit="cover" />
                        </div>

                        <div className="-mt-8 font-semibold dark:text-white">
                            <h2 className="mb-5 text-3xl font-bold text-primary md:text-5xl">Under Processing</h2>
                            <h4 className="mb-7 text-xl sm:text-2xl">Wait! while we are setting up for you.</h4>

                            <span className="m-auto mb-10 inline-block h-12 w-12 animate-spin rounded-full border-4 border-transparent border-l-primary align-middle"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdfinStepScreen;
