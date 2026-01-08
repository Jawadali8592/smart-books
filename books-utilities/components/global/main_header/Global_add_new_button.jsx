'use client';
import DynamicLinkCover from '../Link_component/DynamicLinkCover';

const Global_add_new_button = ({ link, text, className }) => {
    return (
        <>
            <DynamicLinkCover link={link}>
                <button
                    type="button"
                    className={`flex cursor-pointer items-center gap-2 rounded-md bg-primary px-3.5 py-2 transition-all duration-150 ease-in [box-shadow:0px_10px_20px_-10px_#273B53] hover:shadow-none ${className}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    <span className="text-sm sr-only text-white lg:not-sr-only xl:not-sr-only">{text}</span>
                </button>
            </DynamicLinkCover>
        </>
    );
};

export default Global_add_new_button;

