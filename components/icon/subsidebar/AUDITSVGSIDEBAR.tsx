import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const AUDITSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
        

           

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
	<path d="M5.625 5.2373H16.875V18.9873H5.625V5.2373Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
	<path d="M14.375 5.1748V2.7373H3.125V16.4873H5.5625M9.375 10.2373H13.125M9.375 13.9873H13.125" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
        </>
    );
};

export default AUDITSVGSIDEBAR;
