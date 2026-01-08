import { FC } from 'react';

interface EditProfileIconProps {
    className?: string;
}

const EditProfileIcon: FC<EditProfileIconProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" fill="none" viewBox="0 0 25 24" className={className}>
                <path
                    stroke="#fff"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12.748 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10M22.139 16.35l-5.09 5.09c-.51.5-2 .74-2.35.4a2.48 2.48 0 0 1 .41-2.34l5.09-5.1a1.38 1.38 0 0 1 1.94 1.95M3.549 22a9.71 9.71 0 0 1 9-7"
                ></path>
            </svg>
        </>
    );
};

export default EditProfileIcon;
