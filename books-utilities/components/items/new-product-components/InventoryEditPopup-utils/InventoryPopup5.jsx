'use client';

import React from 'react';
import { motion } from 'framer-motion'; // Importing motion from framer-motion

import Section2 from '../edit-new-product/Section2';

import Section3 from '../edit-new-product/Section3';
import Section6 from '../edit-new-product/Section6';

export default function InventoryPopup5({ setIsPopupOpen }) {
    // Animation variants for entry and exit
    const popupVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
    };

    return (
        <div>
            <motion.div initial="hidden" animate="visible" exit="hidden" variants={popupVariants} transition={{ duration: 0.3 }} className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                <div className="flex min-h-screen items-start justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`panel h-screen w-screen overflow-y-auto overflow-x-hidden rounded-lg border-0 bg-[#FAFBFA] p-0 text-black dark:bg-dark dark:text-white-dark`}
                    >
                        <div>
                            <div className="sticky top-0 h-fit bg-white dark:bg-black-dark-light">
                                <div className="mx-auto flex max-w-[1640px] items-center justify-between gap-4 p-4">
                                    <button type="button" className="main-logo group flex shrink-0 items-center outline-none">
                                        
                                    </button>
                                    <button type="button" onClick={() => setIsPopupOpen(false)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                            <path d="M19 1.08789L1.17676 18.9115" stroke="#EC563C" stroke-width="3" />
                                            <path d="M1.17676 1.08789L19 18.9115" stroke="#EC563C" stroke-width="3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="mx-auto mt-4 flex h-full max-w-[1200px] gap-5 px-4 md:mt-8">
                                <div className="flex-1 rounded-md bg-white p-6 shadow dark:bg-black">
                                    <Section6/>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
