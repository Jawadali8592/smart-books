'use client';
import React, { useState } from 'react';
import { search } from './SVG';
import Reports_names_hook from './context/Reports_names_hook';
import Dynamic_link from './components/Links/Dynamic_link';
import main_url_hook from '@/books-utilities/context/main_url_states';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

export default function REPORTSCENTER() {
    const { reportsData } = Reports_names_hook();
    const { main_url } = main_url_hook();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = reportsData
        .map((category) => ({
            ...category,
            reports: category.reports.filter((report) => report.name.toLowerCase().includes(searchTerm.toLowerCase())),
        }))
        .filter((category) => category.reports.length > 0);

    return (
        <div>
            <div className="h-[160px] w-full  bg-white px-2 shadow-signshadow dark:bg-black">
                <h3 className="mt-4 p-4 text-center text-[18px] font-semibold">Reports Center</h3>

                <div className="relative mx-auto mt-[21px] flex w-full max-w-[680px] items-center gap-2 rounded-lg border border-gray-300 px-4 py-2">
                    {/* <FontAwesomeIcon icon={faSearch} className="text-gray-400 mr-2" /> */}

                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                        <path
                            d="M21.6252 21.0002L17.2822 16.6572M17.2822 16.6572C18.0251 15.9143 18.6144 15.0324 19.0164 14.0618C19.4185 13.0911 19.6254 12.0508 19.6254 11.0002C19.6254 9.9496 19.4185 8.90929 19.0164 7.93866C18.6144 6.96803 18.0251 6.08609 17.2822 5.34321C16.5393 4.60032 15.6574 4.01103 14.6868 3.60898C13.7161 3.20693 12.6758 3 11.6252 3C10.5746 3 9.53429 3.20693 8.56366 3.60898C7.59303 4.01103 6.71109 4.60032 5.96821 5.34321C4.46788 6.84354 3.625 8.87842 3.625 11.0002C3.625 13.122 4.46788 15.1569 5.96821 16.6572C7.46854 18.1575 9.50342 19.0004 11.6252 19.0004C13.747 19.0004 15.7819 18.1575 17.2822 16.6572Z"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <input
                        type="search"
                        placeholder="Search Report"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full border-none text-gray-700 placeholder-gray-400 outline-none focus:ring-0 dark:bg-transparent dark:text-dark-light"
                    />

                    {searchTerm && filteredData.length > 0 && (
                        <div className="absolute left-0 top-[35px] mt-2 max-h-60 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
                            {filteredData.map((category) => (
                                <div key={category.id}>
                                    <div className="bg-gray-100 px-4 py-2 text-sm font-bold text-gray-600">{category.category}</div>
                                    {category.reports.map((report, index) => (
                                        <>
                                            <DynamicLinkCover link={main_url + '/insights' + report.link} className={''}>
                                                <div className="cursor-pointer p-2 px-5 text-[14px] font-semibold text-primary">{report.name}</div>
                                            </DynamicLinkCover>
                                        </>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
