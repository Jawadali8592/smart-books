import { FC } from 'react';

interface IconSideBarContactsProps {
    className?: string;
}

const IconSideBarContacts: FC<IconSideBarContactsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22" className={className}>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.083 3.183h5.5c1.013 0 1.834.8 1.834 1.788V17.492c0 .988-.821 1.788-1.834 1.788h-11c-1.012 0-1.833-.8-1.833-1.788V4.97c0-.987.82-1.788 1.833-1.788h5.5z"
            ></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" d="M10.084 3.183h8.25c1.012 0 1.833.8 1.833 1.788v12.52c0 .989-.82 1.79-1.833 1.79h-8.25"></path>
            <path stroke="#888EA8" d="M12.834 11.232c0 1.482-1.231 2.683-2.75 2.683s-2.75-1.201-2.75-2.683c0-1.482 1.231-2.683 2.75-2.683s2.75 1.201 2.75 2.683z"></path>
            <path stroke="#888EA8" strokeLinecap="round" d="M6.416 19.28c.39-2.063 1.393-2.682 3.667-2.682 2.273 0 3.276.574 3.666 2.638"></path>
        </svg>
    );
};

export default IconSideBarContacts;
