'use client';
// import { dropsv } from '@/signutils/utils/SVG';
import { Metadata } from 'next';
import React, { useState } from 'react';
import { copy, copywhite, email, emailwhite, facebook, facebookwhite, linkdin, linkdinwhite, twitter, twitterwhite, whatsapp, whatsappwhite } from './Svgrefer';

import Email from './Email';
import Copy from './Copy';
import Whatsapp from './Whatsapp';

export const metadata: Metadata = {
    title: 'Coming Soon Boxed',
};

const Refer = () => {
    const [showShareContent, setShowShareContent] = useState(false);

    const handleShareLinkClick = () => {
        setShowShareContent(true);
    };

    const [selectedTab, setSelectedTab] = useState('copy'); // Default selected tab

    // Function to handle tab click
    const handleTabClick = (tab) => {
        setSelectedTab(tab);
    };

    // Data to render for each tab
    const renderTabContent = () => {
        switch (selectedTab) {
            case 'copy':
                return <div><Copy/></div>;
            case 'email':
                return <div><Email/></div>;
            case 'facebook':
                return <div></div>;
            case 'twitter':
                return <div>Twitter Tab Content</div>;
            case 'linkedin':
                return <div>LinkedIn Tab Content</div>;
            case 'whatsapp':
                return <div><Whatsapp/></div>;
            default:
                return null;
        }
    };

    return (
        <div>
            <div className="absolute inset-0"></div>
            <div className="relative flex min-h-screen items-center justify-center bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
                <div className="relative w-full max-w-[870px] rounded-md bg-[linear-gradient(45deg,#fff9f9_0%,rgba(255,255,255,0)_25%,rgba(255,255,255,0)_75%,_#fff9f9_100%)] p-2 dark:bg-[linear-gradient(52.22deg,#0E1726_0%,rgba(14,23,38,0)_18.66%,rgba(14,23,38,0)_51.04%,rgba(14,23,38,0)_80.07%,#0E1726_100%)]">
                    <div className="rounded-md border-[1px] bg-white/60 p-4 backdrop-blur-lg dark:bg-black/50 sm:p-6">
                        {!showShareContent ? (
                            <div className="mt-5 w-full p-4">
                                <div className="mb-12">
                                    <h1 className="mt-3 text-[24px] font-bold">Refer a friend</h1>
                                    <div className="mt-6 h-[1px] w-full bg-[#E0E6ED]"></div>
                                    <p className="mt-6 max-w-[520px] text-[18px]">If your friend is thinking of subscribing to FreeAgent, share your referral code and get them 10% off.</p>
                                    <p className="mt-6 text-[18px] font-semibold">How to refer a friend:</p>

                                    <div className="mt-5 flex items-center gap-4">
                                        <h1 className="w-fit rounded-full border-[2px] border-gray-500 p-1.5 px-3 font-medium text-[#888EA8]">1</h1>
                                        <h3 className="text-[14px] dark:text-white text-[#0E1726]">Your friend starts a 30-day free trial via your unique link.</h3>
                                    </div>
                                    <div className="mx-4 h-7 w-[2px] bg-gray-300"></div>
                                    <div className="flex items-center gap-4">
                                        <h1 className="w-fit rounded-full border-[2px] border-gray-500 p-1.5 px-3 font-medium text-[#888EA8]">2</h1>
                                        <h3 className="text-[14px] dark:text-white text-[#0E1726]">Your friend subscribes to FreeAgent.</h3>
                                    </div>
                                    <div className="mx-4 h-7 w-[2px] bg-gray-300"></div>
                                    <div className="flex items-center gap-4">
                                        <h1 className="w-fit rounded-full border-[2px] border-gray-500 p-1.5 px-3 font-medium text-[#888EA8]">3</h1>
                                        <h3 className="text-[14px] dark:text-white text-[#0E1726]">They get 10% off their subscription!</h3>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="relative mb-10 mt-8 w-full max-w-[480px]">
                                            <input
                                                type="text"
                                                value="https://fre.ag/4pdxOnng"
                                                readOnly
                                                className="form-input mb-5 py-3.5 placeholder:text-base placeholder:text-white-dark sm:mb-0 sm:pe-32"
                                            />
                                            <button type="button" className="btn btn-gradient end-1.5 top-1/2 inline-flex border-0 px-4 py-1.5 text-base shadow-none sm:absolute sm:-translate-y-1/2">
                                                Copy link
                                            </button>
                                        </div>

                                        <button type="button" className="btn btn-gradient end-1.5 top-1/2 inline-flex border-0 px-3 py-1.5 text-base shadow-none" onClick={handleShareLinkClick}>
                                            Share link
                                           
                                        </button>
                                    </div>

                                    <p className="text-[18px] font-bold">Have they already signed up for a free trial?</p>

                                    <p className="mt-3 text-[14px]">Your friend can still take advantage of the referral discount. Ask them to enter your unique code 4pdxOnng when they subscribe.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-8 w-full ">
                                <h1 className="text-center text-[24px] font-bold">Love using BryxoOne and want to refer it to a friend?</h1>
                          <div className='shadow-md pb-4 max-w-[700px] mx-auto'>     
                             <div className="flex flex-col items-center  mt-4">
                              
                                      {/* Tabs */}
                                      <div className="mt-10 flex items-center justify-center gap-4">
                                        <div
                                            onClick={() => handleTabClick('copy')}
                                            className={`cursor-pointer rounded-full border-[1px] p-3 px-[14px] ${
                                                selectedTab === 'copy' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {/* Icons */}
                                            {selectedTab === 'copy' ? copywhite : copy}
                                        </div>
                                        <div
                                            onClick={() => handleTabClick('email')}
                                            className={`cursor-pointer rounded-full border-[1px] p-3 px-[14px]  ${
                                                selectedTab === 'email' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {selectedTab === 'email' ? emailwhite : email}
                                        </div>
                                        <button
                                        disabled
                                            onClick={() => handleTabClick('facebook')}
                                            className={`cursor-not-allowed rounded-full border-[1px] py-[10px] px-[10px] ${
                                                selectedTab === 'facebook' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {selectedTab === 'facebook' ? facebookwhite : facebook}
                                        </button>
                                        <button
                                        disabled
                                            onClick={() => handleTabClick('twitter')}
                                            className={`cursor-not-allowed  rounded-full border-[1px]  p-3 px-[12px] ${
                                                selectedTab === 'twitter' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {selectedTab === 'twitter' ? twitterwhite : twitter}
                                        </button>
                                        <button
                                        disabled
                                            onClick={() => handleTabClick('linkedin')}
                                            className={`cursor-not-allowed rounded-full border-[1px]  p-3 px-[12px] ${
                                                selectedTab === 'linkedin' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {selectedTab === 'linkedin' ? linkdinwhite : linkdin}
                                        </button>
                                        <div
                                            onClick={() => handleTabClick('whatsapp')}
                                            className={`cursor-pointer rounded-full border-[1px]  p-3 px-[12px] ${
                                                selectedTab === 'whatsapp' ? 'btn btn btn-gradient' : ''
                                            }`}
                                        >
                                            {selectedTab === 'whatsapp' ? whatsappwhite : whatsapp}
                                        </div>
                                   
                                    
                               
                              </div>

                                    {/* Render Tab Content */}
                                   
                                </div>
                                
                                <div className="mt-10">{renderTabContent()}</div>
                                </div>
                                <div className='flex gap-3 justify-center items-center px-10 mt-8'>
           <p>For more detailed information on the customer referral program, please</p>
           <button type="button" className="btn btn-gradient  border-0 px-4 py-1.5 text-base !text-[12px] ">
           Check here
                                            </button>
           </div>
                               
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Refer;
