import ComponentsAppsScrumBoard from '@/components/apps/scrumboard/ComponentsAppsScrumBoard';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: 'Scrumboard',
};

const ScrumBoard = () => {
    return <ComponentsAppsScrumBoard modal={null} setModal={null} />;
};

export default ScrumBoard;
