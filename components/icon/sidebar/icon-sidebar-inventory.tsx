import { FC } from 'react';

interface IconSideBarInventoryProps {
    className?: string;
}

const IconSideBarInventory: FC<IconSideBarInventoryProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" fill="none" viewBox="0 0 22 23" className={className}>
            <path stroke="#888EA8" strokeLinecap="round" strokeMiterlimit="10" d="M19.25 6.917V17.55c0 1.22-.98 2.2-2.2 2.2H4.95c-1.22 0-2.2-.98-2.2-2.2V6.917"></path>
            <path
                stroke="#888EA8"
                strokeMiterlimit="10"
                d="M19.616 3.25H2.383A1.467 1.467 0 00.916 4.717v.733a1.467 1.467 0 001.467 1.467h17.233a1.467 1.467 0 001.467-1.467v-.733a1.467 1.467 0 00-1.467-1.467z"
            ></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeMiterlimit="10" d="M7.334 10.583h7.333"></path>
        </svg>
    );
};

export default IconSideBarInventory;
