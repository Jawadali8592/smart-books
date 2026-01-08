import { FC } from 'react';

interface ProfilePlusSvgProps {
    className?: string;
}

const ProfilePlusSvg: FC<ProfilePlusSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="25" width="25" className={className} fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.8701 5.49023V19.4902" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d="M5.87012 12.4902H19.8701" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
        </>
    );
};

export default ProfilePlusSvg;
