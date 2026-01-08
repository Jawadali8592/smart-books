import { FC } from 'react';

interface ProductandServiceSvgProps {
    className?: string;
}

const ProductandServiceSvg: FC<ProductandServiceSvgProps> = ({ className }) => {
    return (
        <svg height="21" width="20" fill="none"  className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.5 6V15.6667C17.5 16.775 16.6083 17.6667 15.5 17.6667H4.5C3.39167 17.6667 2.5 16.775 2.5 15.6667V6" fill="currentColor" fillOpacity="0.16"/>
        <path d="M17.5 6V15.6667C17.5 16.775 16.6083 17.6667 15.5 17.6667H4.5C3.39167 17.6667 2.5 16.775 2.5 15.6667V6" stroke="currentColor" strokeLinecap="round" strokeMiterlimit="10"/>
        <path d="M17.8333 2.66663H2.16659C1.81296 2.66663 1.47382 2.8071 1.22378 3.05715C0.973728 3.3072 0.833252 3.64634 0.833252 3.99996V4.66663C0.833252 4.84172 0.86774 5.0151 0.934746 5.17687C1.00175 5.33864 1.09996 5.48562 1.22378 5.60943C1.47382 5.85948 1.81296 5.99996 2.16659 5.99996H17.8333C18.1869 5.99996 18.526 5.85948 18.7761 5.60943C19.0261 5.35939 19.1666 5.02025 19.1666 4.66663V3.99996C19.1666 3.82486 19.1321 3.65148 19.0651 3.48971C18.9981 3.32795 18.8999 3.18096 18.7761 3.05715C18.6522 2.93334 18.5053 2.83513 18.3435 2.76812C18.1817 2.70111 18.0083 2.66663 17.8333 2.66663Z" stroke="currentColor" strokeMiterlimit="10"/>
        <path d="M6.66675 9.33325H13.3334" stroke="currentColor" strokeLinecap="round" strokeMiterlimit="10"/>
    </svg>
    );
};

export default ProductandServiceSvg;
