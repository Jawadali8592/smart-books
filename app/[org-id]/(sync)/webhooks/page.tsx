import CardsSvg from '@/sync-utils/svg/CardsSvg';
import SyncSidebar from '@/sync-utils/SyncSidebar';
import HookTabs from '@/sync-utils/webhook/HookTabs';

import Link from 'next/link';

export default async function Page() {
    return (
        <div className='w-full'>
            <div className="flex items-center justify-between gap-4 space-x-2 p-6 rtl:space-x-reverse">
                <ul className="flex ">
                    <li>
                        <Link href="/sync" className=" text-primary hover:underline">
                            BryxoSync
                        </Link>
                    </li>
                    <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
                        <span>Advanced</span>
                    </li>
                </ul>
                <Link href={'/sync/integrations'} className="flex items-center gap-2 rounded-md border border-primary px-3 py-1 text-primary hover:bg-primary hover:text-white">
                    <CardsSvg />
                    <p>Manage Cards</p>
                </Link>
            </div>
            <div className="relative flex h-full items-start gap-5 px-6">
                <SyncSidebar />
                <div className="w-full">
                    <HookTabs />
                </div>
            </div>
        </div>
    );
}
