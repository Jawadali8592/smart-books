import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import { creditnotes_path, expenses_path, items_page_path, receivables_path } from '@/books-utilities/links/ALL_links';
import IconSearch from '@/components/icon/icon-search';

const HeaderSearchDropdown = () => {
    const dropdownLinks = [
        {
            id: 1,
            name: 'Customers',
            href: '',
        },
        {
            id: 2,
            name: 'Items',
            href: items_page_path,
        },
        {
            id: 3,
            name: 'Banking',
            href: '',
        },
        {
            id: 4,
            name: 'Invoices',
            href: receivables_path,
        },
        {
            id: 5,
            name: 'Credit Notes',
            href: creditnotes_path,
        },
        {
            id: 6,
            name: 'Expenses',
            href: expenses_path,
        },
        {
            id: 7,
            name: 'Chart of accounts ',
            href: '',
        }
    ];

    return (
        <div className="absolute left-0 top-[44px] flex w-full flex-col gap-1.5 rounded-md bg-white dark:bg-black px-4 py-5 shadow-[0px_24px_50px_0px_rgba(0,0,0,0.05)]">
            <div className="dynamic-links">
                {dropdownLinks.map(({ name, href, id }) => (
                    <DynamicLinkCover key={id} link={href} applybaseurl={true}>
                        <div className="group flex w-full items-center justify-between gap-2.5 rounded-md p-2.5 text-sm/normal font-normal dark:text-white-light/90 text-light_black_two transition-all duration-150 ease-in dark:hover:text-white dark:hover:bg-[#eee]/10 hover:bg-pink/50">
                            {name}
                            <svg
                                className="hidden size-5 transition-all duration-200 ease-in group-hover:inline-flex"
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 25 25"
                                fill="none"
                            >
                                <g clipPath="url(#clip0_746_19768)">
                                    <path d="M15.7615 9.23828L9.23853 15.7612" stroke="#252525" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M9.89082 9.23828H15.7615V15.1089" stroke="#252525" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_746_19768">
                                        <rect width={24} height={24} fill="white" transform="translate(0.5 0.499756)" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </DynamicLinkCover>
                ))}
            </div>
            <div className="advanced-search flex w-full items-center justify-between gap-2.5 rounded-md bg-primary/[7%] p-2.5">
                <div className="flex flex-1 items-center gap-2.5">
                    <div className="search-icon min-w-5">
                        <IconSearch className="mx-auto size-[18px] dark:text-[#d0d2d6]" />
                    </div>
                    <input
                        type="search"
                        id="advanced_search"
                        name="advanced_search"
                        className="leading-0 w-full border-0 bg-transparent outline-none dark:placeholder:text-white-light ring-0 placeholder:text-black"
                        placeholder="Advanced Search"
                    />
                </div>
                <button type="button" className="text-white text-sm/normal font-normal bg-primary rounded p-[5px] flex items-center justify-center gap-2.5">
                    Alt + /
                </button>
            </div>
            <div className="search-across-smartbooks flex w-full items-center justify-between gap-2.5 rounded-md bg-primary/[7%] p-2.5">
                <div className="flex flex-1 items-center gap-2.5">
                    <div className="search-icon min-w-5">
                        <IconSearch className="mx-auto size-[18px] dark:text-[#d0d2d6]" />
                    </div>
                    <input
                        type="search"
                        id="search-across-smartbooks"
                        name="search-across-smartbooks"
                        className="leading-0 w-full border-0 bg-transparent outline-none ring-0 dark:placeholder:text-white-light placeholder:text-black"
                        placeholder="Search across smartbooks"
                    />
                </div>
                <button type="button" className="text-white text-sm/normal font-normal bg-primary rounded p-[5px] flex items-center justify-center gap-2.5">
                    Ctrl + /
                </button>
            </div>
        </div>
    );
};

export default HeaderSearchDropdown;
