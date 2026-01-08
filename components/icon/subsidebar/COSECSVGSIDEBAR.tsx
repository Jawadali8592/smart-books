import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const COSECSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
        

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M13.3334 8.91488L15.125 9.45238C16.2692 9.79571 16.8417 9.96738 17.1709 10.4107C17.5 10.8524 17.5 11.4507 17.5 12.6449V18.9149M6.66669 8.08154H9.16669M6.66669 11.4149H9.16669M10 18.9149V16.4149C10 15.629 10 15.2365 9.75585 14.9924C9.51169 14.7482 9.11919 14.7482 8.33335 14.7482H7.50002C6.71419 14.7482 6.32169 14.7482 6.07752 14.9924C5.83335 15.2365 5.83335 15.629 5.83335 16.4149V18.9149M1.66669 18.9149H18.3334"
                    stroke="#888EA8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M2.5 18.9148V6.17897C2.5 4.0873 2.5 3.04064 3.15917 2.52147C3.81833 2.0023 4.78917 2.2848 6.73167 2.84814L10.8983 4.0573C12.07 4.3973 12.6558 4.5673 12.9942 5.03147C13.3333 5.4948 13.3333 6.12563 13.3333 7.38897V18.9148"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default COSECSVGSIDEBAR;
