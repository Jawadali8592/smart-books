'use client';
import { useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
import ProfileSettingsSvg from '@/components/layouts/header/svgs/ProfileSettingsSvg';
import Basicsvgsidebar from './edit-svg/Basicsvgsidebar';
import Paymentsvgsidebar from './edit-svg/Paymentsvgsidebar';
import Addresssvgsidebar from './edit-svg/Addresssvgsidebar';
import Associationsvgsidebar from './edit-svg/Associationsvgsidebar';
import Mailsvgsidebar from './edit-svg/Mailsvgsidebar';
import Documentsvgsidebar from './edit-svg/Documentsvgsidebar';
import Fiealdsvgsidebar from './edit-svg/Fiealdsvgsidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useContactModule from '@/store/module-hooks/ContactAccess';
import { add_new_customer_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconPlus from '@/components/icon/icon-plus';
import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';

const Contacteditsidebar = () => {
    const pathname = usePathname();
    const [selectedTab, setSelectedTab] = useState('details');
    const newPath = pathname.split('/').slice(0, -1).join('/');
    var isCreate = useContactModule('create_customer');

    const links = [
        { url: `${pathname}?module=basic`, name: 'Basic Details', slug: 'details', svg: <Basicsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `${pathname}?module=payment`, name: 'Payment Details', slug: 'payment', svg: <Paymentsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `${pathname}?module=addresses`, name: 'Addresses', slug: 'addresses', svg: <Addresssvgsidebar className="h-5 w-5 shrink-0" /> },
        // { url: `${pathname}?module=associations`, name: 'Associations', slug: 'associations', svg: <Associationsvgsidebar className="h-5 w-5 shrink-0" /> },
        // { url: `${pathname}?module=accounting`, name: 'Accounting', slug: 'accounting', svg: <Mailsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `${pathname}?module=documents`, name: 'Documents', slug: 'documents', svg: <Documentsvgsidebar className="h-5 w-5 shrink-0" /> },
        { url: `${pathname}?module=feilds`, name: 'Custom Fields', slug: 'fields', svg: <Fiealdsvgsidebar className="h-5 w-5 shrink-0" /> },
    ];

    return (
      <div className="">
            <div
                className={`panel dark:gray-50 h-[80vh]  absolute z-10 hidden  w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4  xl:relative xl:block ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md `}
            >
                <div className="flex h-full flex-col pb-16 sm:h-full ">
                    {isCreate && (
                        <div className="pb-5">
                            <Add_new_customer_btn btnstyle={'btn btn-primary w-full'} text_style={''} text={'New Contact'} icon={<IconPlus />} keycode={add_new_customer_key} />
                        </div>
                    )}
                    <PerfectScrollbar className="relative  grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                        <div className="space-y-1">
                            {links.map((link, i) => (
                                <Link
                                    href={link?.url ? link?.url : '#'}
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        selectedTab === link.slug ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    key={i}
                                    onClick={() => {
                                        setSelectedTab(link.slug);
                                    }}
                                >
                                    <div className="flex items-center">
                                        {link.svg}
                                        <div className="ltr:ml-3 rtl:mr-3">{link.name}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </PerfectScrollbar>

                    <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                        <button
                            type="button"
                            className="group flex w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary"
                        >
                            <div className="flex items-center">
                                <ProfileSettingsSvg />
                                <div className="ltr:ml-3 rtl:mr-3">Sales Settings</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contacteditsidebar;
