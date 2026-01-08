import { FC } from 'react';

interface ChatSvgProps {
    className?: string;
}

const ChatSvg: FC<ChatSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className}  viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12.5 3.33317V9.1665H4.30829L3.33329 10.1415V3.33317H12.5ZM13.3333 1.6665H2.49996C2.04163 1.6665 1.66663 2.0415 1.66663 2.49984V14.1665L4.99996 10.8332H13.3333C13.7916 10.8332 14.1666 10.4582 14.1666 9.99984V2.49984C14.1666 2.0415 13.7916 1.6665 13.3333 1.6665ZM17.5 4.99984H15.8333V12.4998H4.99996V14.1665C4.99996 14.6248 5.37496 14.9998 5.83329 14.9998H15L18.3333 18.3332V5.83317C18.3333 5.37484 17.9583 4.99984 17.5 4.99984Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default ChatSvg;
