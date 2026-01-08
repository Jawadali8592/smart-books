import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const NOTESSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12.0576 2.52734H5.33925C4.8938 2.52734 4.46659 2.70294 4.15161 3.0155C3.83662 3.32806 3.65967 3.75198 3.65967 4.19401V17.5273C3.65967 17.9694 3.83662 18.3933 4.15161 18.7059C4.46659 19.0184 4.8938 19.194 5.33925 19.194H15.4168C15.8622 19.194 16.2894 19.0184 16.6044 18.7059C16.9194 18.3933 17.0964 17.9694 17.0964 17.5273V7.52734L12.0576 2.52734Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
                <path d="M12.0562 2.52734V7.52734H17.0949" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d="M13.7359 11.6943H7.01758" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d="M13.7359 15.0273H7.01758" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d="M8.69716 8.36084H7.85737H7.01758" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
        </>
    );
};

export default NOTESSVGSIDEBAR;
