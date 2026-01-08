import { arrowleft } from '@/sync-utils/integrations/Allsvgs';
import SlugTab from '@/sync-utils/integrations/slug/SlugTab';

export default async function Page({ params, searchParams }: { params: Promise<{ integration: string }>; searchParams: Promise<{ tab: string }> }) {
    const list = [
        {
            logo: '/books/assets/images/sync/synclogo1.webp',
            name: 'Twilio',
            para: 'Smartbooks is an accounting software package developed and marketed by Intuit. ',
            filters: ['HR'],
            isrecent: true,
            ispopular: true,
            intigration: ['API Key'],
            slug: 'twilio',
        },

        {
            logo: '/books/assets/images/sync/synclogo2.webp',
            name: 'Adfin',
            para: 'BigCommerce is a leading e-commerce software platform that provides startups and established companies',
            filters: ['Featured', 'Marketing', 'CRM', 'HR'],
            isrecent: true,
            ispopular: false,
            intigration: ['API Key'],
            slug: 'adfin',
        },
        {
            logo: '/books/assets/images/sync/synclogo3.webp',
            name: 'Yay',
            para: "Make smarter, faster decisions using the world's most deployed cloud ERP solution.",
            isrecent: false,
            ispopular: true,
            intigration: ['OAuth 2'],
            slug: 'yay',
        },
        {
            logo: '/books/assets/images/sync/synclogo4.webp',
            name: 'ycloud',
            para: "Make smarter, faster decisions using the world's most deployed cloud ERP solution.",
            filters: ['HR'],
            isrecent: true,
            ispopular: true,
            intigration: ['OAuth 2'],
            slug: 'ycloud',
        },
    ];

    const integration = (await params).integration;
    const tab = (await searchParams).tab || 'auth';
    const filteredList = list.filter((data) => data.slug == integration);

    return (
        <div className="mx-auto max-w-[1000px] px-6 py-20">
            <div className="flex gap-2 pb-3 ">App Integrations</div>

            <div className="relative flex h-full items-start gap-5 ">
                <div className="w-full">
                    <SlugTab filteredList={filteredList} tab={tab} integration={integration} />
                </div>
            </div>
        </div>
    );
}
