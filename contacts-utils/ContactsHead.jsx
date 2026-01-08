import Image from 'next/image';
import React from 'react';
import ContactDeaitSvg from './svgs/ContactDeaitSvg';
import WebsiteLinkSvg from './svgs/contactheadsvg/WebsiteLinkSvg';
import CallSvg from './svgs/CallSvg';
import MailsSvg from './svgs/MailsSvg';
import Link from 'next/link';
import NoteSvg from './svgs/contactheadsvg/NoteSvg';
import IncomingCallSvg from './svgs/contactheadsvg/IncomingCallSvg';
import TaskSvg from './svgs/contactheadsvg/TaskSvg';
import MeetingSvg from './svgs/contactheadsvg/MeetingSvg';
import MenuSvg from './svgs/contactheadsvg/MenuSvg';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import IconDollarSignCircle from '@/components/icon/icon-dollar-sign-circle';

export default function ContactsHead({ contactInfo }) {

    return (
        <div className="rounded-md bg-primary bg-opacity-5 p-3  dark:border-dark md:p-6">
            <div className="flex w-full flex-wrap items-center justify-center gap-4 lg:flex-nowrap lg:justify-between">
                <div className="flex justify-start gap-3">
                    <div>
                        {contactInfo?.profile_image ? (
                            <>
                                <Image src={contactInfo?.profile_image} alt="DP" width={44} height={44} className="rounded-full object-contain" />
                            </>
                        ) : (
                            <>
                                <Image
                                    src={`https://cloud.appwrite.io/v1/avatars/initials?name=${contactInfo?.name}&background=2D2D63`}
                                    alt="profile_img"
                                    width={100}
                                    height={100}
                                    className="h-[35px] w-[35px] rounded-full"
                                />
                            </>
                        )}
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-4">
                            <p className="font-bold dark:text-dark-light">{contactInfo?.name || ''}</p>
                            <ContactDeaitSvg className=" text-success" />
                        </div>
                        <div className="flex flex-wrap items-center  gap-3">
                            {/* <div className="flex items-center gap-2">
                                <WebsiteLinkSvg />
                                <p>rajoka.com</p>
                            </div> */}
                            <div className="flex items-center gap-2 dark:text-dark-light">
                                <MailsSvg className="h-4 w-4" />
                                <p className='text-[14px] '>{contactInfo?.email || ''}</p>
                            </div>
                            <div className="flex items-center gap-2 dark:text-dark-light">
                                {contactInfo?.phone && (
                                    <>
                                        <CallSvg />
                                        <p className='text-[14px]'>{contactInfo?.phone || ''}</p>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-2 dark:text-dark-light">
                                {contactInfo?.currency && (
                                    <>
                                        <IconDollarSignCircle />
                                        <p className='text-[14px]'>{contactInfo?.currency || ''}</p>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <DynamicLinkCover link={'view?module=basic'} className="text-[12px] text-primary dark:text-gray-300">
                                Edit
                            </DynamicLinkCover>

                            {/* <Link href={'#'} className="text-[12px] text-primary dark:text-gray-300">
                                Resend Portal Link
                            </Link>
                            <Link href={'#'} className="text-[12px] text-primary dark:text-gray-300">
                                Settings
                            </Link> */}
                        </div>
                    </div>
                </div>
                {/* <div className="flex flex-wrap items-center justify-center gap-4 md:gap-7 lg:justify-end">
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <NoteSvg />
                        </div>
                        <p className="text-center text-[12px]">Note</p>
                    </div>
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <MailsSvg className="h-4 w-4" />
                        </div>
                        <p className="text-center text-[12px]">Email</p>
                    </div>
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <IncomingCallSvg />
                        </div>
                        <p className="text-center text-[12px]">Call</p>
                    </div>
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <TaskSvg />
                        </div>
                        <p className="text-center text-[12px]">Task</p>
                    </div>
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <MeetingSvg />
                        </div>
                        <p className="text-center text-[12px]">Meeting</p>
                    </div>
                    <div className="grid gap-2 text-primary dark:text-gray-300">
                        <div className="h-fit w-fit rounded-full bg-primary bg-opacity-[3%] p-2">
                            <MenuSvg />
                        </div>
                        <p className="text-center text-[12px]">More</p>
                    </div>
                </div> */}
            </div>
        </div>
    );
}
