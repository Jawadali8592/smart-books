import React from 'react';

const ItemsNotFoundGlobal = ({ text }) => {
    return (
        <div className="flex h-full flex-col items-center justify-center gap-5">
            <div>
                <img src="/books/assets/images/faq/faq-dark.svg" alt="faqs" className="dark-img w-56 object-cover xl:w-80" />
                <img src="/books/assets/images/faq/faq-light.svg" alt="faqs" className="light-img w-56 object-cover xl:w-80" />
            </div>
            <h3 className="text-lg font-medium tracking-wider md:text-2xl">{text}</h3>
        </div>
    );
};

export default ItemsNotFoundGlobal;
