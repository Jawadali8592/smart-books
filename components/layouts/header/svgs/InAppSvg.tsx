import { FC } from 'react';

interface InAppSvgProps {
    className?: string;
}

const InAppSvg: FC<InAppSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10 18.3335C10.9167 18.3335 11.6667 17.5835 11.6667 16.6668H8.33337C8.33337 17.5835 9.08337 18.3335 10 18.3335ZM15 13.3335V9.16683C15 6.6085 13.6417 4.46683 11.25 3.90016V3.3335C11.25 2.64183 10.6917 2.0835 10 2.0835C9.30837 2.0835 8.75004 2.64183 8.75004 3.3335V3.90016C6.36671 4.46683 5.00004 6.60016 5.00004 9.16683V13.3335L3.33337 15.0002V15.8335H16.6667V15.0002L15 13.3335ZM13.3334 14.1668H6.66671V9.16683C6.66671 7.10016 7.92504 5.41683 10 5.41683C12.075 5.41683 13.3334 7.10016 13.3334 9.16683V14.1668Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default InAppSvg;
