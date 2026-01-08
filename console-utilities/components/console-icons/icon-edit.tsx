import { FC } from 'react';

interface EditPenMail {
    className?: string;
}

const EditPenMail: FC<EditPenMail> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20" className={className}>
            <path
                stroke="#000"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12.5 5 15 7.5m-4.167 9.167H17.5M4.166 13.333l-.833 3.334 3.333-.834 9.655-9.655a1.667 1.667 0 0 0 0-2.356l-.143-.144a1.667 1.667 0 0 0-2.357 0z"
            ></path>
        </svg>
    );
};

export default EditPenMail;
