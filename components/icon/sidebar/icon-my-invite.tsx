import { FC } from 'react';

interface InviteSvg {
    className?: string;
}

const InviteSvg: FC<InviteSvg> = ({ className }) => {
    return (
        <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M10.8333 7.91667C10.8333 9.5275 9.5275 10.8333 7.91667 10.8333C6.30583 10.8333 5 9.5275 5 7.91667C5 6.30583 6.30583 5 7.91667 5C9.5275 5 10.8333 6.30583 10.8333 7.91667Z"
                fill="currentColor"
                opacity="0.1"
            />
            <path d="M2.5 15.833C3.07614 13.9103 4.55832 13.333 7.91667 13.333C11.275 13.333 12.7572 13.9103 13.3333 15.833" stroke="currentColor" strokeLinecap="round" />
            <path
                d="M10.8333 7.91667C10.8333 9.5275 9.5275 10.8333 7.91667 10.8333C6.30583 10.8333 5 9.5275 5 7.91667C5 6.30583 6.30583 5 7.91667 5C9.5275 5 10.8333 6.30583 10.8333 7.91667Z"
                stroke="currentColor"
            />
            <path d="M12.5 5H17.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 2.5V7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

export default InviteSvg;
