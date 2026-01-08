import { FC } from 'react';

interface IconMyBryxo {
    className?: string;
}

const IconMyBryxo: FC<IconMyBryxo> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" fill="none" viewBox="0 0 16 15" className={className}>
            <path
                fill="#21649C"
                d="M7.656 8.623v5h-6.25v-5h6.25zm0-1.25h-6.25a1.25 1.25 0 00-1.25 1.25v5a1.25 1.25 0 001.25 1.25h6.25a1.25 1.25 0 001.25-1.25v-5a1.25 1.25 0 00-1.25-1.25zm6.875-5.625v3.125h-6.25V1.748h6.25zm0-1.25h-6.25a1.25 1.25 0 00-1.25 1.25v3.125a1.25 1.25 0 001.25 1.25h6.25a1.25 1.25 0 001.25-1.25V1.748a1.25 1.25 0 00-1.25-1.25zm0 8.125v3.125h-3.125V8.623h3.125zm0-1.25h-3.125a1.25 1.25 0 00-1.25 1.25v3.125a1.25 1.25 0 001.25 1.25h3.125a1.25 1.25 0 001.25-1.25V8.623a1.25 1.25 0 00-1.25-1.25zm-10-5.625v3.125H1.406V1.748h3.125zm0-1.25H1.406a1.25 1.25 0 00-1.25 1.25v3.125a1.25 1.25 0 001.25 1.25h3.125a1.25 1.25 0 001.25-1.25V1.748a1.25 1.25 0 00-1.25-1.25z"
            ></path>
        </svg>
    );
};

export default IconMyBryxo;
