'use client';
import React from 'react';
import BreadCrumb from './BreadCrumb';
import FallBackEmail from './FallBackEmail';
import AllowedSenders from './AllowedSenders';
import { useState } from 'react';
import MailBoxAndAcces from './mailbox-and-acces/MailBoxAndAcces';
import AddPopuMain from './addpopup/AddPopuMain';

const MailRootPage = ({ tenantInfo, tenantEmail }) => {
    const [IsOpen, setIsOpen] = useState({
        isFallBackMode: false,
        AllowSenderMode: false,
        isPopup: false,
    });
    return (
        <div>
            <BreadCrumb />
            <AddPopuMain setIsOpen={setIsOpen} IsOpen={IsOpen} />
            <div className="rounded-md bg-white shadow-sm dark:bg-black">
                <FallBackEmail IsOpen={IsOpen} setIsOpen={setIsOpen} tenantInfo={tenantInfo} tenantEmail={tenantEmail} />
                <AllowedSenders IsOpen={IsOpen} setIsOpen={setIsOpen} />
            </div>
            <MailBoxAndAcces setIsOpen={setIsOpen} IsOpen={IsOpen} />
        </div>
    );
};

export default MailRootPage;
