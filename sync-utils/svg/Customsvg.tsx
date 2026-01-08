import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Customsvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
          

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="21" viewBox="0 0 21 21" fill="none">
                <path
                    d="M10.6566 11.5832V14.9165M8.98991 13.2499H12.3232M6.48991 18.2499C6.04788 18.2499 5.62396 18.0743 5.3114 17.7617C4.99884 17.4492 4.82324 17.0252 4.82324 16.5832V3.24988H12.3232L16.4899 7.41654V16.5832C16.4899 17.0252 16.3143 17.4492 16.0018 17.7617C15.6892 18.0743 15.2653 18.2499 14.8232 18.2499H6.48991Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M11.4902 3.24988V8.24988H16.4902" stroke="currentColor" strokeLinejoin="round" />
            </svg>
        </>
    );
};
export default Customsvg;
