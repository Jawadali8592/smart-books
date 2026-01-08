import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const SVGCATALOGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12.5 7.23291H7.5V5.98291H12.5V7.23291ZM10 18.4829H3.75V15.9829H5V14.7329H3.75V11.6079H5V10.3579H3.75V7.23291H5V5.98291H3.75V3.48291H15V14.1079H16.25V3.48291C16.25 2.79541 15.6875 2.23291 15 2.23291H3.75C3.0625 2.23291 2.5 2.79541 2.5 3.48291V5.98291H1.25V7.23291H2.5V10.3579H1.25V11.6079H2.5V14.7329H1.25V15.9829H2.5V18.4829C2.5 19.1704 3.0625 19.7329 3.75 19.7329H10V18.4829ZM12.5 10.3579H7.5V11.6079H12.5V10.3579ZM14.375 17.9829L12.75 16.3579L11.875 17.2329L14.375 19.7329L18.75 15.3579L17.875 14.4829L14.375 17.9829Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default SVGCATALOGSIDEBAR;
