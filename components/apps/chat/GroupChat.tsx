'use client';
import Dropdown from '@/components/dropdown';

import IconCamera from '@/components/icon/icon-camera';
import IconCopy from '@/components/icon/icon-copy';
import IconDownload from '@/components/icon/icon-download';

import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';

import IconMenu from '@/components/icon/icon-menu';

import IconMicrophoneOff from '@/components/icon/icon-microphone-off';
import IconMoodSmile from '@/components/icon/icon-mood-smile';


import IconSearch from '@/components/icon/icon-search';
import IconSend from '@/components/icon/icon-send';

import PerfectScrollbar from 'react-perfect-scrollbar';

import React, { useRef } from 'react';

import {
    AddPeopleSvg,
    BellSvg,
    BellSvgwhite,
    ChatCallSvg,
    ChatCallSvgwhite,
    ChatExpandSvg,
    ChatExpandSvgwhite,
    ChatMenuSvg,
    ChatMenuSvgwhite,
    ChatVideoSvg,
    ChatVideoSvgwhite,
    CopyLinkSvg,
    CopyLinkSvgwhite,
    EditPenSvg,
    EditPenSvgwhite,
    FavChatSvg,
    FavChatSvgwhite,
    FbSvg,
    ForwordSvg,
    ForwordSvgwhite,
    InstagramSvg,
    LinkedSvg,
    MessengerSvg,
    MsgNotificationSvg,
    MsgNotificationSvgwhite,
    MsgSvg,
    StarChatSvg,
    StarChatSvgwhite,
    WhatsappSvg,
} from './ChatSvg';
import { NoteSvg, NoteSvgwhite, PlusIconSvg, PlusIconSvgWhite, AiBlackSvg, AiWhiteSvg, ArrowDropDownSvg, ArrowDropDownSvgwhite } from '@/components/GlobalSvg';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import IconXCircle from '@/components/icon/icon-x-circle';
import Image from 'next/image';
import Dropdown2 from '@/components/dropdown2';

export default function GroupChat() {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.preventDefault();
        const startY = e.clientY;
        const startHeight = textareaRef.current ? textareaRef.current.offsetHeight : 0;

        const onMouseMove = (e: MouseEvent) => {
            let newHeight = startHeight - (e.clientY - startY);
            // Ensure the height doesn't exceed 300px
            if (newHeight > 300) {
                newHeight = 300;
            }

            if (textareaRef.current) {
                textareaRef.current.style.height = `${newHeight}px`;
            }
        };

        const onMouseUp = () => {
            window.removeEventListener('mousemove', onMouseMove as any);
            window.removeEventListener('mouseup', onMouseUp);
        };

        window.addEventListener('mousemove', onMouseMove as any);
        window.addEventListener('mouseup', onMouseUp);
    };

    return (
        <div className="h-full">
            <div className="relative h-full">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <button
                            type="button"
                            className="hover:text-primary xl:hidden"
                            // onClick={() => setIsShowChatMenu(!isShowChatMenu)}
                        >
                            <IconMenu />
                        </button>
                        <div className="relative flex-none">
                            <img src={`/books/assets/images/profile-16.jpeg`} className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12" alt="" />
                            <div className="absolute bottom-0 ltr:right-0 rtl:left-0">{/* <div className="h-4 w-4 rounded-full bg-success"></div> */}</div>
                        </div>
                        <div className="mx-3">
                            <p className="flex items-center gap-2 font-semibold">
                                Topic / Group Name
                                <div className="hidden sm:flex">
                                    <div className="dark:hidden">{EditPenSvg}</div>
                                    <div className="hidden dark:block">{EditPenSvgwhite}</div>
                                </div>
                            </p>
                            <p className="text-xs text-white-dark">Jhon, Usama, Zain, +3</p>
                        </div>
                        {/* <div className="hidden sm:flex">{AddPeopleSvg}</div> */}
                    </div>
                    <div className="flex gap-1.5 sm:gap-3">
                        <button type="button">
                            <div className="dark:hidden">{FavChatSvg}</div>
                            <div className="hidden dark:flex">{FavChatSvgwhite}</div>
                        </button>
                        <button type="button">
                            <div className="dark:hidden">{ForwordSvg}</div>
                            <div className="hidden dark:flex">{ForwordSvgwhite}</div>
                        </button>
                        <button type="button">
                            <div className="dark:hidden">{ChatCallSvg}</div>
                            <div className="hidden dark:flex">{ChatCallSvgwhite}</div>
                        </button>
                        <button type="button">
                            <div className="dark:hidden">{ChatVideoSvg}</div>
                            <div className="hidden dark:flex">{ChatVideoSvgwhite}</div>
                        </button>
                        <button type="button">
                            <div className="dark:hidden">{MsgNotificationSvg}</div>
                            <div className="hidden dark:flex">{MsgNotificationSvgwhite}</div>
                        </button>
                        <button type="button">
                            <div className="dark:hidden">{ChatMenuSvg}</div>
                            <div className="hidden dark:flex">{ChatMenuSvgwhite}</div>
                        </button>

                        {/* <button type="button">
                            <IconVideo className="h-5 w-5 hover:text-primary" />
                        </button> */}
                        <div className="dropdown">
                            <Dropdown2
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light w-8 h-8 rounded-full !flex justify-center items-center"
                                button={<IconHorizontalDots className="rotate-90 opacity-70 hover:text-primary" />}
                            >
                                <div className="w-[330px] rounded-md bg-white shadow-2xl dark:bg-black sm:w-[400px]">
                                    <div className="flex items-center gap-2 p-3 text-[12px] md:text-[14px]">
                                        <p className="font-bold">UI/UX Discussion</p>
                                        <p className="rounded-[3px] bg-[#EC563C2B] p-0.5 px-1 text-[8px] font-semibold text-[#EC563C] md:text-[10px]">Cancel</p>
                                    </div>
                                    <div className="flex items-center gap-2 p-3 text-[12px] md:text-[14px]">
                                        <div className="cursor-pointer rounded-md border p-2 hover:bg-primary-light dark:hover:bg-primary-dark-light">
                                            <div className="dark:hidden">{StarChatSvg}</div>
                                            <div className="hidden dark:flex">{StarChatSvgwhite}</div>
                                        </div>
                                        <Dropdown
                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                            btnClassName=" hover:bg-primary-light dark:hover:bg-primary-dark-light gap-2 rounded-md border px-2 py-1 !flex justify-center items-center"
                                            button={
                                                <>
                                                    <div className="dark:hidden">{BellSvg}</div>
                                                    <div className="hidden dark:flex">{BellSvgwhite}</div>
                                                    <p className="text-[12px] md:text-[14px]">Get Notifications for All Messages</p>
                                                    <div className="dark:hidden">{ArrowDropDownSvg}</div>
                                                    <div className="hidden dark:flex">{ArrowDropDownSvgwhite}</div>
                                                </>
                                            }
                                        >
                                            <div className="w-[280px] rounded-md bg-white shadow-2xl dark:bg-black sm:w-[350px]">
                                                <div className="cursor-pointer px-4 py-2 hover:bg-primary-light dark:hover:bg-primary-dark-light sm:px-8 sm:py-4">
                                                    {' '}
                                                    <p className="font-semibold">All messages</p>
                                                    <p className="font-semibold text-[#888EA8] ">Get notifications for all messages</p>
                                                </div>
                                                <div className=" cursor-pointer px-4 py-2 hover:bg-primary-light dark:hover:bg-primary-dark-light sm:px-8 sm:py-4">
                                                    {' '}
                                                    <p className="font-semibold">@Mentions</p>
                                                    <p className="font-semibold text-[#888EA8] ">Get notifications for @mentions, @here and @Channel only</p>
                                                </div>
                                                <div className="cursor-pointer px-4 py-2 hover:bg-primary-light dark:hover:bg-primary-dark-light  sm:px-8 sm:py-4">
                                                    {' '}
                                                    <p className="font-semibold">@Off</p>
                                                    <p className="font-semibold text-[#888EA8] ">You won’t get notifications</p>
                                                </div>
                                                <div className="cursor-pointer border-y px-4 py-2 hover:bg-primary-light dark:hover:bg-primary-dark-light  sm:px-8 sm:py-4">
                                                    {' '}
                                                    <p className="font-semibold">Mute channel</p>
                                                    <p className="font-semibold text-[#888EA8] ">Prevent this channel from bolding for unread messages and only receive a badge if you’re mentioned</p>
                                                </div>
                                                <div className="p-4">
                                                    <button className="flex w-full items-center justify-center rounded-md bg-[#4361EE] px-4 py-1.5 font-semibold text-white hover:-translate-y-1">
                                                        <p>More notification options</p>
                                                    </button>
                                                </div>
                                            </div>
                                        </Dropdown>
                                    </div>
                                    <div className="flex items-center border-b">
                                        <div className="cursor-pointer border-black px-4 py-2.5 text-[#888EA8] hover:border-b hover:text-black dark:hover:text-white">
                                            <p>Media</p>
                                        </div>
                                        <div className="cursor-pointer border-b border-black  px-4 py-2.5 text-black dark:text-white">
                                            <p>Members</p>
                                        </div>
                                        <div className="cursor-pointer border-black px-4 py-2.5 text-[#888EA8] hover:border-b hover:text-black dark:hover:text-white">
                                            <p>Files</p>
                                        </div>
                                        <div className="cursor-pointer border-black px-4 py-2.5 text-[#888EA8] hover:border-b hover:text-black dark:hover:text-white">
                                            <p>Settings</p>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        {' '}
                                        <div className="relative">
                                            <input
                                                type="text"
                                                className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                                placeholder="Searching..."
                                            />
                                            <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:left-auto rtl:right-auto">
                                                <IconSearch className="mx-auto" />
                                            </button>
                                            <button type="button" className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:left-2 rtl:right-2">
                                                <IconXCircle />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <div className="cursor-pointer rounded-full bg-[#DDF5F0] p-2 hover:bg-primary-light dark:bg-[#1b2e4b] dark:hover:bg-primary-dark-light">
                                            <div className="dark:hidden">{PlusIconSvg}</div>
                                            <div className="hidden dark:flex">{PlusIconSvgWhite}</div>
                                        </div>
                                        <p className="font-semibold text-[#888EA8]">Add people</p>
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <div className="cursor-pointer rounded-full bg-[#DDF5F0] p-2 hover:bg-primary-light dark:bg-[#1b2e4b] dark:hover:bg-primary-dark-light">
                                            <div className="dark:hidden">{CopyLinkSvg}</div>
                                            <div className="hidden dark:flex">{CopyLinkSvgwhite}</div>
                                        </div>
                                        <div>
                                            <p className="font-semibold">Invite to group via link</p>
                                            <p className="truncate text-[10px] font-semibold text-[#888EA8] md:text-[12px]">https://git.drupalcode.org/project/dummy_link.git</p>
                                        </div>
                                        <IconCopy className="h-4.5 w-4.5 shrink-0 cursor-pointer ltr:mr-2 rtl:ml-2" />
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <Image src={'/books/assets/images/user-profile.jpeg'} alt="Profile" height={36} width={36} className="rounded-full object-contain" />
                                        <div>
                                            <p className="font-semibold">Ashraf Ravat</p>
                                            <p className="truncate  font-semibold text-[#888EA8] ">Partner</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <Image src={'/books/assets/images/user-profile.jpeg'} alt="Profile" height={36} width={36} className="rounded-full object-contain" />
                                        <div>
                                            <p className="font-semibold">Zain (you)</p>
                                            <p className="truncate  font-semibold text-[#888EA8] ">Developer</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <Image src={'/books/assets/images/user-profile.jpeg'} alt="Profile" height={36} width={36} className="rounded-full object-contain" />
                                        <div>
                                            <p className="font-semibold">Husnain</p>
                                            <p className="truncate  font-semibold text-[#888EA8] ">Developer</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 px-3 py-1">
                                        <Image src={'/books/assets/images/user-profile.jpeg'} alt="Profile" height={36} width={36} className="rounded-full object-contain" />
                                        <div>
                                            <p className="font-semibold">Muneeb</p>
                                            <p className="truncate  font-semibold text-[#888EA8] ">Developer</p>
                                        </div>
                                    </div>
                                </div>
                            </Dropdown2>
                        </div>
                    </div>
                </div>
                <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>

                <PerfectScrollbar className="chat-conversation-box relative h-full sm:h-[calc(100vh_-_300px)]">
                    <div className="min-h-[400px] space-y-5 p-4 pb-[68px] sm:min-h-[300px] sm:pb-0">
                        <div className="m-6 mt-0 block">
                            <h4 className="relative border-b border-[#f4f4f4] text-center text-xs dark:border-gray-800">
                                <span className="relative top-2 bg-white px-3 dark:bg-black">Today, 2:09 PM</span>
                            </h4>
                        </div>
                    </div>
                </PerfectScrollbar>
                <div className="absolute bottom-0 left-0 w-full p-4">
                    <div className="w-full items-end space-x-3 sm:flex rtl:space-x-reverse">
                        <div className="relative -mb-1.5 flex-1">
                            <div className="relative">
                                <textarea
                                    ref={textareaRef}
                                    rows={1}
                                    className="form-input resize-none rounded-[25px] border-0 bg-[#f4f4f4] px-12 py-2 focus:outline-none"
                                    placeholder="Type a message"
                                    // value={textMessage}
                                    // onChange={(e: any) => setTextMessage(e.target.value)}
                                    // onKeyUp={sendMessageHandle}
                                ></textarea>
                                <div className="absolute left-1/2 top-[-8px] -translate-x-1/2 transform cursor-ns-resize " onMouseDown={handleMouseDown}>
                                    <div className="dark:hidden">{ChatExpandSvg}</div>
                                    <div className="hidden dark:block">{ChatExpandSvgwhite}</div>
                                </div>
                            </div>

                            <button type="button" className="absolute  top-2 hover:text-primary ltr:left-4 rtl:right-4">
                                <IconMoodSmile />
                            </button>
                            <button type="button" className="absolute  bottom-[14px] hover:text-primary ltr:right-4 rtl:left-4">
                                <IconSend />
                            </button>
                        </div>
                        {/* <div className="relative flex-1">
                                        <input
                                            className="form-input rounded-full border-0 bg-[#f4f4f4] px-12 py-2 focus:outline-none"
                                            placeholder="Type a message"
                                            value={textMessage}
                                            onChange={(e: any) => setTextMessage(e.target.value)}
                                            onKeyUp={sendMessageHandle}
                                        />
                                        <button type="button" className="absolute top-1/2 -translate-y-1/2 hover:text-primary ltr:left-4 rtl:right-4">
                                            <IconMoodSmile />
                                        </button>
                                        <button type="button" className="absolute top-1/2 -translate-y-1/2 hover:text-primary ltr:right-4 rtl:left-4" onClick={() => sendMessage()}>
                                            <IconSend />
                                        </button>
                                    </div> */}
                        <div className="hidden items-center space-x-3 py-3 sm:block sm:py-0 rtl:space-x-reverse">
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{AiBlackSvg}</div>
                                <div className="hidden dark:block">{AiWhiteSvg}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{PlusIconSvg}</div>
                                <div className="hidden dark:block">{PlusIconSvgWhite}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{NoteSvg}</div>
                                <div className="hidden dark:block">{NoteSvgwhite}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconMicrophoneOff />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconDownload />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconCamera />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconHorizontalDots className="opacity-70" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
