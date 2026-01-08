import React from 'react';
import Link from 'next/link';
import MaterialSymbol from '../console-icons/material-symbol';
import { MainBreadCrumbImage } from '../console-icons/svg-images';

// image

const BreadCrumb = () => {
    return (
        <div className="mb-5 flex items-center justify-between rounded-md bg-primary bg-opacity-[0.07] px-7 py-10">
            <div className="flex flex-col items-center justify-center md:items-start md:justify-start">
                <h3 className="mb-5 text-xl font-bold">Email</h3>
                <p className="mb-5 text-center md:text-start">Personalize product emails with your own custom email addresses. To add an email address, make sure we've verified its domain.</p>
                <Link href={'/'} className="btn btn-outline-primary justify-center gap-3">
                    How to send emails from your domain
                    <MaterialSymbol />
                </Link>
            </div>
            <div className="hidden h-full items-end md:flex">{MainBreadCrumbImage}</div>
        </div>
    );
};

export default BreadCrumb;
