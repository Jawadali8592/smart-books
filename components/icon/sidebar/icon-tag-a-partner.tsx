import { FC } from 'react';

interface MyTagAPartner {
    className?: string;
}

const MyTagAPartner: FC<MyTagAPartner> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21" className={className}>
            <path
                stroke="#888EA8"
                strokeWidth="1.5"
                d="M4.096 13.854c-1.287-1.288-1.931-1.932-2.17-2.768-.24-.835-.036-1.723.374-3.497l.236-1.024c.344-1.493.517-2.24 1.028-2.751.51-.512 1.258-.684 2.751-1.028L7.34 2.55c1.775-.41 2.661-.615 3.497-.375.836.24 1.48.884 2.767 2.171l1.525 1.525c2.242 2.242 3.362 3.362 3.362 4.754 0 1.392-1.12 2.512-3.361 4.753-2.242 2.242-3.362 3.362-4.754 3.362-1.392 0-2.513-1.12-4.754-3.361l-1.525-1.525z"
            ></path>
            <path stroke="#888EA8" strokeWidth="1.5" d="M8.507 8.984A1.667 1.667 0 106.15 6.627a1.667 1.667 0 002.357 2.357z"></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeWidth="1.5" d="M9.775 15.823l5.816-5.817"></path>
        </svg>
    );
};

export default MyTagAPartner;
