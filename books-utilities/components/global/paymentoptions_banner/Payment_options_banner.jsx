import React from 'react';

const Payment_options_banner = () => {
    return (
        <div className="order-1 flex flex-wrap items-center gap-3 rounded-[5px] border px-3 py-2 xl:order-2">
            <span className="flex items-center gap-3 text-[14px] font-[700] dark:text-dark-light">Get paid faster with BryxoPay</span>
            <div className="flex items-center gap-3">
                <img src="/books/images/visaa.webp" className="w-[150px]" alt="payments" />

                <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 2.5H12.5M17.5 2.5L10 10M17.5 2.5V7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                        d="M17.5 10.8333V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V4.16667C2.5 3.72464 2.67559 3.30072 2.98816 2.98816C3.30072 2.67559 3.72464 2.5 4.16667 2.5H9.16667"
                        stroke="currentColor"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
        </div>
    );
};

export default Payment_options_banner;
