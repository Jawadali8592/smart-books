'use client';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';

const GettingReadyAccount = () => {
    // const router = useRouter();
    // const searchParams = useSearchParams();
    // let gettingready = searchParams.get('gettingready');

    // useEffect(() => {
    //     if (gettingready) {
    //         const timer = setTimeout(() => {
    //             router.push('/');
    //         }, 2000);

    //         return () => clearTimeout(timer); // Cleanup on unmount
    //     }
    // }, [router]);

    return (
        <div className="relative flex h-[70vh] flex-col items-center justify-center bg-white">
            <p className="text-center text-lg text-gray-700">Thank you! We’re getting your account ready</p>
            <div className="absolute bottom-0 right-0">
                <Image src={'/books/assets/images/ready.svg'} width={500} height={500} />
            </div>
        </div>
    );
};

export default GettingReadyAccount;
