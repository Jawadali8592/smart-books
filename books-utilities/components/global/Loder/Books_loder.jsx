import React from 'react';

import Image from 'next/image';

export default function Books_loder() {

    return (
        <>
            {/* {loader_svg} */}
            <Image src={'/books/images/loader/book_loader.gif'} className="h-auto w-full" width={100} height={100} unoptimized={true} alt="loading" />
        </>
    );
}
