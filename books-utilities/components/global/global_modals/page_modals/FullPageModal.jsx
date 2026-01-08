'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, Transition } from '@headlessui/react';
import { useState, Fragment } from 'react';
import IconX from '@/components/icon/icon-x';
import custom_router_hook from '@/books-utilities/context/custom_router';

import { receivables_path } from '@/books-utilities/links/ALL_links';

function FullPageModal({ children, navbar }) {
    // Animation variants for smooth appearance
    const modalVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    };

    return (
        <>
            <motion.div
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={modalVariants}
                transition={{ duration: 0.6 }}
                className="fixed left-0 top-0 z-40 h-full w-full overflow-hidden rounded-none border-0 p-0 text-black dark:text-white-dark"
            >
                {/* Navbar */}
                <div className="border-b border-b-[#0E172680]/50 bg-[#fbfbfb] px-7  py-5 dark:border-b-dark dark:bg-[#121c2c]">
                    <div className="flex justify-between">{navbar ? navbar : null}</div>
                </div>

                {/* Modal Content */}

                {/* Modal Content */}
                <div className="h-full overflow-scroll pb-[40px]">{children}</div>
            </motion.div>
        </>
    );
}

export default FullPageModal;
