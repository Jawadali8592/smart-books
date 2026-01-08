import { FC } from 'react';

interface IconBankSvgProps {
    className?: string;
}

const IconBankSvg: FC<IconBankSvgProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="19" fill="none" viewBox="0 0 18 19">
            <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.883 5.095h.007m-6.67 2.5v7.084m3.333-7.084v7.084m6.666-7.084v7.084m3.334-7.084v7.084m-15-8.275c0-.998.401-1.609 1.233-2.072l3.425-1.906C7.005 1.43 7.903.93 8.886.93s1.88.5 3.675 1.497l3.425 1.906c.83.463 1.233 1.074 1.233 2.072 0 .27 0 .406-.029.516-.155.584-.684.676-1.195.676H1.777c-.51 0-1.04-.091-1.195-.676-.03-.111-.03-.246-.03-.516m14.166 8.275H3.053a2.5 2.5 0 0 0-2.5 2.5.417.417 0 0 0 .416.416h15.834a.417.417 0 0 0 .416-.416 2.5 2.5 0 0 0-2.5-2.5"
            ></path>
        </svg>
    );
};

export default IconBankSvg;
