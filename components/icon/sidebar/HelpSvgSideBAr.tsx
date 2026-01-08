import { FC } from 'react';

interface HelpSvgSideBArProps {
    className?: string;
}

const HelpSvgSideBAr: FC<HelpSvgSideBArProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.0001 18.3334C14.6025 18.3334 18.3334 14.6024 18.3334 10C18.3334 5.39765 14.6025 1.66669 10.0001 1.66669C5.39771 1.66669 1.66675 5.39765 1.66675 10C1.66675 14.6024 5.39771 18.3334 10.0001 18.3334Z"
                    stroke="currentColor"
                />
                <path
                    d="M10.0001 13.3334C11.841 13.3334 13.3334 11.841 13.3334 10C13.3334 8.15907 11.841 6.66669 10.0001 6.66669C8.15913 6.66669 6.66675 8.15907 6.66675 10C6.66675 11.841 8.15913 13.3334 10.0001 13.3334Z"
                    stroke="currentColor"
                />
                <path d="M12.5 7.50002L15.8333 4.16669" opacity="0.5" stroke="currentColor" />
                <path d="M4.16675 15.8333L7.50008 12.5" opacity="0.5" stroke="currentColor" />
                <path d="M7.50008 7.50002L4.16675 4.16669" opacity="0.5" stroke="currentColor" />
                <path d="M15.8333 15.8333L12.5 12.5" opacity="0.5" stroke="currentColor" />
            </svg>
        </>
    );
};

export default HelpSvgSideBAr;
