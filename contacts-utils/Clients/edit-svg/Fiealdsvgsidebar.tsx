import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Fiealdsvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
           

            <svg xmlns="http://www.w3.org/2000/svg" className={className}  width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path
                    d="M4.16699 7.65365H5.41699M5.41699 7.65365H6.66699M5.41699 7.65365V13.487M5.41699 13.487H4.16699M5.41699 13.487H6.66699M3.33366 5.57031H16.667C17.109 5.57031 17.5329 5.74591 17.8455 6.05847C18.1581 6.37103 18.3337 6.79495 18.3337 7.23698V13.9036C18.3337 14.3457 18.1581 14.7696 17.8455 15.0822C17.5329 15.3947 17.109 15.5703 16.667 15.5703H3.33366C2.89163 15.5703 2.46771 15.3947 2.15515 15.0822C1.84259 14.7696 1.66699 14.3457 1.66699 13.9036V7.23698C1.66699 6.79495 1.84259 6.37103 2.15515 6.05847C2.46771 5.74591 2.89163 5.57031 3.33366 5.57031Z"
                    stroke="currentColor"
                    stroke-width="1.07247"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default Fiealdsvgsidebar;
