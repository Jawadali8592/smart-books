import { FC } from 'react';

interface EmailSvgProps {
    className?: string;
}

const EmailSvg: FC<EmailSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M16.6666 3.3335H3.33329C2.41663 3.3335 1.67496 4.0835 1.67496 5.00016L1.66663 15.0002C1.66663 15.9168 2.41663 16.6668 3.33329 16.6668H16.6666C17.5833 16.6668 18.3333 15.9168 18.3333 15.0002V5.00016C18.3333 4.0835 17.5833 3.3335 16.6666 3.3335ZM16.6666 15.0002H3.33329V6.66683L9.99996 10.8335L16.6666 6.66683V15.0002ZM9.99996 9.16683L3.33329 5.00016H16.6666L9.99996 9.16683Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default EmailSvg;
