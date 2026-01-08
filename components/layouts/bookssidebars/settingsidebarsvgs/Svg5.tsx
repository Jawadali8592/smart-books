import { FC } from 'react';

interface Svg5Props {
    className?: string;
}

const Svg5: FC<Svg5Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" className={className} fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M14.1673 6.69401C14.1673 8.99518 12.3018 10.8607 10.0007 10.8607C7.69947 10.8607 5.83398 8.99518 5.83398 6.69401C5.83398 4.39283 7.69947 2.52734 10.0007 2.52734C12.3018 2.52734 14.1673 4.39283 14.1673 6.69401Z"
                    fill="currentColor"
                    opacity="0.1"
                />
                <path
                    d="M14.1673 6.69401C14.1673 8.99518 12.3018 10.8607 10.0007 10.8607C7.69947 10.8607 5.83398 8.99518 5.83398 6.69401C5.83398 4.39283 7.69947 2.52734 10.0007 2.52734C12.3018 2.52734 14.1673 4.39283 14.1673 6.69401Z"
                    stroke="currentColor"
                />
                <path d="M2.5 17.5277C3.29773 14.9641 5.34998 14.1943 10 14.1943C14.65 14.1943 16.7022 14.9641 17.5 17.5277" stroke="currentColor" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default Svg5;
