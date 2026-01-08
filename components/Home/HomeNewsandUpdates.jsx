import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function HomeNewsandUpdates() {
    const data = [
        {
            img: '/books/images/blogimage.webp',
            text: 'Could your security firm be missing out on easy wins',
        },
        {
            img: '/books/images/blogimage.webp',
            text: 'Could your security firm be missing out on easy wins',
        },
        {
            img: '/books/images/blogimage.webp',
            text: 'Could your security firm be missing out on easy wins',
        },
        {
            img: '/books/images/blogimage.webp',
            text: 'Could your security firm be missing out on easy wins',
        },
    ];
    return (
        <div className="mt-10">
            <div className="flex items-center justify-between gap-4">
                <h2 className="text-[20px] font-semibold md:text-[24px]">News & Updates</h2>
                <Link href={'#'} className="text-primary">
                    View All
                </Link>
            </div>
            <div className="mt-6 rounded-md border border-[#ebedf2] bg-white p-4 py-5 dark:border-[#191e3a] dark:bg-black">
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {data.map((blog, i) => (
                        <div className="rounded-md border p-3 hover:border-primary xl:pb-10">
                            <Image src={blog.img} alt="Image" width={345} height={195} className="w-full object-contain" />
                            <p className="mt-4 text-[16px] md:text-[18px]">{blog.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
