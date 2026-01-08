import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Variantssvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
         

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path
                    d="M11.1917 13.2036H3.66678C2.15012 13.2036 1.18345 11.5786 1.91678 10.2453L3.85845 6.7119L5.67512 3.40356C6.43345 2.02856 8.41675 2.02856 9.17508 3.40356L11.0001 6.7119L11.8751 8.30357L12.9417 10.2453C13.6751 11.5786 12.7084 13.2036 11.1917 13.2036Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    opacity="0.4"
                    d="M18.3333 13.6203C18.3333 16.6119 15.9083 19.0369 12.9167 19.0369C9.925 19.0369 7.5 16.6119 7.5 13.6203C7.5 13.4786 7.50833 13.3453 7.51667 13.2036H11.1917C12.7083 13.2036 13.675 11.5786 12.9417 10.2453L11.875 8.30361C12.2083 8.23695 12.5583 8.20361 12.9167 8.20361C15.9083 8.20361 18.3333 10.6286 18.3333 13.6203Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default Variantssvgsidebar;
