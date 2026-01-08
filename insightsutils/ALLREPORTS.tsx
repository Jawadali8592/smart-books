'use client';

import Link from 'next/link';
import { star, yellowstar } from './SVG';
import React, { useRef, useEffect, MutableRefObject } from 'react';
import Dynamic_link from './components/Links/Dynamic_link';
import Reports_names_hook from './context/Reports_names_hook';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';

interface Report {
    name: string;
    description: string;
    type: string;
    link: string;
}

interface Category {
    id: string;
    category: string;
    reports: Report[];
}

interface MyComponentProps {
    link: string;
}

interface ALLREPORTSProps {
    selectedCategory: string | null;
    onCategoryChange: (id: string) => void;
    favourites: Report[];
    onToggleFavourite: (report: Report) => void;
}

export default function ALLREPORTS({ selectedCategory, onCategoryChange, favourites, onToggleFavourite }: ALLREPORTSProps) {
    const sectionRefs: MutableRefObject<{ [key: string]: HTMLDivElement | null }> = useRef({});

    const { reportsData } = Reports_names_hook();
    const { main_url } = main_url_hook();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        onCategoryChange(entry.target.id);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.5,
            }
        );

        reportsData.forEach((section) => {
            const sectionRef = sectionRefs.current[section.id];
            if (sectionRef) {
                observer.observe(sectionRef);
            }
        });

        return () => {
            reportsData.forEach((section) => {
                const sectionRef = sectionRefs.current[section.id];
                if (sectionRef) {
                    observer.unobserve(sectionRef);
                }
            });
        };
    }, [onCategoryChange]);

    return (
        <div className="mt-6 w-full bg-white dark:bg-black p-4 shadow-signshadow">
            <div className="p-6">
                <div className="flex justify-between bg-[#EFF0F6] dark:bg-dark dark:text-dark-light p-4 text-[14px] font-semibold text-[#0E1726]">
                    <h3>Report Name</h3>
                    <h3>Type</h3>
                    <h3>Created By</h3>
                </div>

                {reportsData.map((section) => (
                    <div
                        key={section.id}
                        id={section.id}
                        ref={(el: HTMLDivElement | null) => {
                            sectionRefs.current[section.id] = el;
                        }}
                        className="mb-6"
                    >
                        <h2 className="mb-2 bg-[#E7E7E7] dark:bg-gray-500 p-3 text-[14px] dark:text-dark-light font-semibold">{section.category}</h2>
                        {section.reports.map((report, reportIndex) => {
                            const isFavourite = favourites.some((fav) => fav.name === report.name);

                            return (
                                <div key={reportIndex} className="mt-3 flex items-center justify-between border-b dark:border-b-dark border-gray-200 py-3">
                                    <div className="cursor-pointer text-[14px] font-semibold text-primary">
                                        <div className="flex items-center gap-3">
                                            <span className="cursor-pointer" onClick={() => onToggleFavourite(report)}>
                                                {isFavourite ? yellowstar : star} {/* Filled star for favourites */}
                                            </span>

                                            <DynamicLinkCover link={main_url + '/insights' + report.link} className={''}>
                                                <span>{report.name}</span>
                                            </DynamicLinkCover>
                                     
                                        </div>
                                    </div>
                                    <div className="text-[14px] dark:text-dark-light font-semibold">{report.description}</div>
                                    <div className="text-[14px] dark:text-dark-light font-semibold">{report.type}</div>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}
