import { FC } from 'react';

interface Svg10Props {
    className?: string;
}

const Svg10: FC<Svg10Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.3066 7.42676H14.6816" opacity="0.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.31836 7.42676L5.94336 8.05176L7.81836 6.17676" opacity="0.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10.3066 13.2607H14.6816" opacity="0.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.31836 13.2607L5.94336 13.8857L7.81836 12.0107" opacity="0.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M7.49935 18.361H12.4993C16.666 18.361 18.3327 16.6943 18.3327 12.5277V7.52767C18.3327 3.361 16.666 1.69434 12.4993 1.69434H7.49935C3.33268 1.69434 1.66602 3.361 1.66602 7.52767V12.5277C1.66602 16.6943 3.33268 18.361 7.49935 18.361Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default Svg10;
