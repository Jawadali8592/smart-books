import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const APPLICATIONSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M16.833 1.87305H19.333V4.37305H16.833V1.87305ZM16.833 5.62305H19.333V8.12305H16.833V5.62305ZM13.083 1.87305H15.583V4.37305H13.083V1.87305ZM13.083 5.62305H15.583V8.12305H13.083V5.62305Z"
                    fill="currentColor"
                />
                <path
                    d="M18.083 10.623V14.373H3.08301V4.37305H10.583V3.12305H3.08301C2.75149 3.12305 2.43354 3.25474 2.19912 3.48916C1.9647 3.72358 1.83301 4.04153 1.83301 4.37305V14.373C1.83301 14.7046 1.9647 15.0225 2.19912 15.2569C2.43354 15.4914 2.75149 15.623 3.08301 15.623H8.08301V18.123H5.58301V19.373H15.583V18.123H13.083V15.623H18.083C18.4145 15.623 18.7325 15.4914 18.9669 15.2569C19.2013 15.0225 19.333 14.7046 19.333 14.373V10.623H18.083ZM11.833 18.123H9.33301V15.623H11.833V18.123Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default APPLICATIONSVGSIDEBAR;
