import React from 'react';

const Resource_not_found = () => {
    return (
        <>
            <div className=" m-2 my-5 rounded-lg bg-red-100 p-2 py-5 text-center">
                {/* <div className="flex flex-col items-center justify-center">
                    <h1 className="text-6xl font-extrabold text-red-500">404</h1>
                    <p className="text-md font-medium text-red-900">We chould&apos;nt found the Resource</p>
                    <p className="text-md mt-4 text-red-700">We apologize for the inconvenience. Please try again later.</p>
                </div> */}
                <div className="relative">
                    <img src="/books/assets/images/error/404-dark.svg" alt="404" className="dark-img mx-auto -mt-10 w-full max-w-xs object-cover md:-mt-14 md:max-w-xs" />
                    <img src="/books/assets/images/error/404-light.svg" alt="404" className="light-img mx-auto -mt-10 w-full max-w-xs object-cover md:-mt-14 md:max-w-xs" />
                    <p className="mt-5 text-base dark:text-white">We chould&apos;nt found the Resource!</p>
                    <p className="mt-5 text-base dark:text-white">We apologize for the inconvenience. Please try again later.!</p>
                </div>
            </div>
        </>
    );
};

export default Resource_not_found;
