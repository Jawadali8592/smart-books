import Newproductsidebar from '@/books-utilities/components/items/new-product-components/Newproductsidebar';
import getpath from '@/books-utilities/utils/actions/get_path';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';
import MainContainer from '@/components/layouts/main-container';

import Link from 'next/link';

export default async function DefaultLayout({ children }: { children: React.ReactNode }) {
    // console.log(path.split('/')[1]);
    const orgid = await getOrgIdfromURL();
    return (
        <MainContainer>
            <div>
                <ul className="flex space-x-2 p-6 rtl:space-x-reverse ">
                    <li>
                        <Link href="/contacts" className="text-primary hover:underline">
                            Products & Services
                        </Link>
                    </li>

                    <li className="text-light_grey before:content-['.'] ltr:before:mr-2 rtl:before:ml-2">
                        <span>Items</span>
                    </li>
                </ul>

                <div className="flex h-full  gap-5 px-6">
                    <Newproductsidebar orgid={orgid} />
                    <div className="w-full bg-white p-3.5 dark:bg-black md:px-6">
                        <div className=""> {children}</div>
                    </div>
                </div>
            </div>
        </MainContainer>
    );
}
