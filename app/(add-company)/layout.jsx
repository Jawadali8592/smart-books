import StartNavbar from '@/components/global/NavBars/StartNavbar';
// import Image from 'next/image'
import React from 'react';
import Header from '@/components/layouts/header';

export default function layout({ children }) {
    return (
        <>
            <div>{children}</div>
        </>
    );
}
