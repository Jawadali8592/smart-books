import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Positionsvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
   

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path
                    d="M10.5 9.1665C11.8807 9.1665 13 8.04722 13 6.6665C13 5.28579 11.8807 4.1665 10.5 4.1665C9.11929 4.1665 8 5.28579 8 6.6665C8 8.04722 9.11929 9.1665 10.5 9.1665Z"
                    stroke="currentColor"
                    stroke-width="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M15.5001 14.9998C15.5001 12.2386 13.2613 9.99984 10.5001 9.99984C7.73883 9.99984 5.50008 12.2386 5.50008 14.9998M15.5001 1.6665H18.8334V4.99984M5.50008 1.6665H2.16675V4.99984M15.5001 18.3332H18.8334V14.9998M5.50008 18.3332H2.16675V14.9998"
                    stroke="currentColor"
                    stroke-width="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default Positionsvgsidebar;
