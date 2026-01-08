'use client';

import IconDownload from '@/components/icon/icon-download';

import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';

import IconMicrophoneOff from '@/components/icon/icon-microphone-off';
import IconMoodSmile from '@/components/icon/icon-mood-smile';

import IconPhoneCall from '@/components/icon/icon-phone-call';

import IconSend from '@/components/icon/icon-send';

import IconVideo from '@/components/icon/icon-video';
import PerfectScrollbar from 'react-perfect-scrollbar';

import React, { useEffect, useState } from 'react';

import { imge, aerro, back, closesvg, exporrt, mainprofile, me, messageexport, profileimg, smalldot } from '@/components/global-chat-utils/Chatsvgs';
import AfterEmail from '@/components/global-chat-utils/AfterEmail';
import MoreHelpCenter from '@/components/global-chat-utils/MoreHelpCenter';
import ConversationEnd from '@/components/global-chat-utils/ConversationEnd';

const contactList = [
    {
        userId: 1,
        name: 'Emily',
        lastseen: '37w ago',
        path: '/books/assets/images/user-profile.jpeg',
        time: '2:09 PM',

        preview: 'How do you do?',
        messages: [
            {
                fromUserId: 0,
                toUserId: 1,
                text: 'Hi, I am back from vacation',
            },
            {
                fromUserId: 0,
                toUserId: 1,
                text: 'How are you?',
            },
            {
                fromUserId: 1,
                toUserId: 0,
                text: 'Welcom Back',
            },
            {
                fromUserId: 1,
                toUserId: 0,
                text: 'I am all well',
            },
            {
                fromUserId: 0,
                toUserId: 1,
                text: 'Coffee?',
            },
        ],
        active: true,
    },
    {
        userId: 2,
        name: 'Maria',
        lastseen: '37w ago',
        path: '/books/assets/images/user-profile.jpeg',
        time: '12:09 PM',
        preview: 'I was wondering...',
        messages: [
            {
                fromUserId: 0,
                toUserId: 2,
                text: 'Hello',
            },
            {
                fromUserId: 0,
                toUserId: 2,
                text: "It's me",
            },
            {
                fromUserId: 0,
                toUserId: 2,
                text: 'I have a question regarding project.',
            },
        ],
        active: false,
        isEmail: true,
    },
];

const TestChat = ({ setIsOpen, isChatOpen, toggleChat }) => {
    const [isShowChatMenu, setIsShowChatMenu] = useState(false);
    const [searchUser, setSearchUser] = useState('');
    const [isShowUserChat, setIsShowUserChat] = useState(false);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [textMessage, setTextMessage] = useState('');
    const [filteredItems, setFilteredItems] = useState<any>(contactList);

    useEffect(() => {
        setFilteredItems(() => {
            return contactList.filter((d) => {
                return d.name.toLowerCase().includes(searchUser.toLowerCase());
            });
        });
    }, [searchUser]);

    const scrollToBottom = () => {
        if (isShowUserChat) {
            setTimeout(() => {
                const element: any = document.querySelector('.chat-conversation-box');
                element.behavior = 'smooth';
                element.scrollTop = element.scrollHeight;
            });
        }
    };
    const selectUser = (user: any) => {
        toggleChat();
        setSelectedUser(user);
        setIsShowUserChat(true);
        scrollToBottom();
        setIsShowChatMenu(false);
    };
    const sendMessage = () => {
        if (textMessage.trim()) {
            let list = contactList;
            let user: any = list.find((d) => d.userId === selectedUser.userId);
            user.messages.push({
                fromUserId: selectedUser.userId,
                toUserId: 0,
                text: textMessage,
                time: 'Just now',
            });
            setFilteredItems(list);
            setTextMessage('');
            scrollToBottom();
        }
    };
    const sendMessageHandle = (event: any) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <div>
            <div className={`relative h-full  ${isShowChatMenu ? '' : ''}`}>
                <div className={`   z-10 h-full  w-full flex-none  overflow-hidden  p-2  relative ${isShowChatMenu ? '!block' : ''}`}>
                    <div className="h-px w-full  border-white-light  dark:border-[#1b2e4b]"></div>

                    <div className="relative p-3">
                        {!selectedUser ? <h2 className="text-center text-[14px] font-bold text-[#174060]">Conversations</h2> : ''}
                        <button className="absolute right-2 top-2" onClick={() => setIsOpen(false)}>
                            {closesvg}
                        </button>
                    </div>
                    {!selectedUser ? (
                        <div className="p-2 pr-5">
                            <PerfectScrollbar className=" relative max-h-[425px] min-h-[300px]  space-y-0.5   rounded-[6px] border p-3  sm:h-[calc(100vh_-_298px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                                {filteredItems.map((person: any) => {
                                    return (
                                        <div key={person.userId}>
                                            <button
                                                type="button"
                                                className={`flex w-full items-center justify-between border-b p-2 hover:rounded-md  hover:bg-gray-100 hover:text-primary dark:hover:bg-[#050b14] dark:hover:text-primary ${
                                                    selectedUser && selectedUser.userId === person.userId ? 'bg-gray-100 text-primary dark:bg-[#050b14] dark:text-primary' : ''
                                                }`}
                                                onClick={() => selectUser(person)}
                                                // onClick={()=>setShowScreen("2")}
                                            >
                                                <div className="flex-1">
                                                    <div className="flex items-center">
                                                        <div className="relative flex-shrink-0">{profileimg}</div>
                                                        <div className="mx-3 ltr:text-left rtl:text-right">
                                                            <p className="max-w-[185px] truncate text-[12px] font-normal">{person.preview}</p>
                                                            <div className="flex items-center gap-[2px]">
                                                                <p className="mb-1 text-[12px] text-[#888EA8]">{person.name}</p>
                                                                <p className="-mt-1">{smalldot}</p>
                                                                <p className="mb-1 text-[12px] text-[#888EA8]">{person.lastseen}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="whitespace-nowrap text-xs font-semibold">
                                                    <p>{aerro}</p>
                                                </div>
                                            </button>
                                        </div>
                                    );
                                })}
                            </PerfectScrollbar>
                        </div>
                    ) : (
                        <div>
                      

                            <div className=" flex-1 p-0">
                                {isShowUserChat && selectedUser ? (
                                    <div>
                                              <div className="ml-5 flex max-w-[170px] items-center justify-between pb-4">
                                <div
                                    className="cursor-pointer"
                                    onClick={() => {
                                        setSelectedUser(null);
                                        toggleChat();
                                    }}
                                >
                                    {back}
                                </div>

                                <div className="text-[14px] font-bold">Emily</div>
                            </div>
                                        <div className="relative mx-3 mb-3 h-full rounded-[6px] border">
                                            <div className="flex items-center justify-between px-4 pt-4">
                                                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                    <div className="relative flex-none">
                                                        {mainprofile}

                                                        <div className="absolute bottom-0 ltr:right-0 rtl:left-0">
                                                            <div className="h-4 w-4 rounded-full bg-success"></div>
                                                        </div>
                                                    </div>
                                                    <div className="mx-3">
                                                        <p className="font-semibold">{selectedUser.name}</p>
                                                        <p className="text-xs text-white-dark">{selectedUser.active ? 'Active now' : 'Last seen at ' + selectedUser.time}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3 sm:gap-5">
                                                    <button type="button">
                                                        <IconPhoneCall className="hover:text-primary" />
                                                    </button>

                                                    <button type="button">
                                                        <IconVideo className="h-5 w-5 hover:text-primary" />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="pb-14">
                                                <PerfectScrollbar className="chat-conversation-box relative h-full sm:h-[calc(100vh_-_298px)] max-h-[380px] min-h-[300px]">
                                                    <div className="min-h-[400px] space-y-5 p-4 pb-[68px] sm:min-h-[300px] sm:pb-0">
                                                        <div className="m-6 mt-0 block">
                                                            <h4 className="relative border-b border-[#f4f4f4] text-center text-xs dark:border-gray-800">
                                                                <span className="relative top-2 bg-white px-3 dark:bg-black">{'Today, ' + selectedUser.time}</span>
                                                            </h4>
                                                        </div>
                                                        {selectedUser.messages && selectedUser.messages.length ? (
                                                            <>
                                                                {selectedUser.messages.map((message: any, index: any) => {
                                                                    return (
                                                                        <div key={index}>
                                                                            <div className={`flex items-start gap-3 ${selectedUser.userId === message.fromUserId ? 'justify-end' : ''}`}>
                                                                                <div className={`flex-none ${selectedUser.userId === message.fromUserId ? 'order-2' : ''}`}>
                                                                                    {selectedUser.userId === message.fromUserId ? (
                                                                                        <img src={selectedUser.path} className="h-10 w-10 rounded-full object-cover" alt="" />
                                                                                    ) : (
                                                                                        ''
                                                                                    )}
                                                                                    {selectedUser.userId !== message.fromUserId ? (
                                                                                    <div>
                                                                                        {imge}
                                                                                    </div>
                                                                                        // <img src={''} className="h-10 w-10 rounded-full object-cover" alt="" />
                                                                                    ) : (
                                                                                        ''
                                                                                    )}
                                                                                </div>
                                                                                <div className="space-y-2">
                                                                                    <div className="flex items-center gap-3">
                                                                                        <div
                                                                                            className={`rounded-md bg-black/10 p-4 py-2 dark:bg-gray-800 ${
                                                                                                message.fromUserId === selectedUser.userId
                                                                                                    ? '!bg-primary text-white ltr:rounded-br-none rtl:rounded-bl-none'
                                                                                                    : 'ltr:rounded-bl-none rtl:rounded-br-none'
                                                                                            }`}
                                                                                        >
                                                                                            {message.text}
                                                                                        </div>

                                                                                        <div className={`${selectedUser.userId === message.fromUserId ? 'hidden' : ''}`}>
                                                                                            <IconMoodSmile className="hover:text-primary" />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div
                                                                                        className={`text-xs text-white-dark ${
                                                                                            selectedUser.userId === message.fromUserId ? 'ltr:text-right rtl:text-left' : ''
                                                                                        }`}
                                                                                    >
                                                                                        {message.time ? message.time : '5h ago'}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    );
                                                                })}
                                                            </>
                                                        ) : (
                                                            ''
                                                        )}
                                                    </div>
                                                </PerfectScrollbar>
                                            </div>

                                            <div className="absolute bottom-0 left-0 w-full bg-white p-4">
                                                <div className="w-full items-center space-x-3 sm:flex rtl:space-x-reverse">
                                                    <div className="relative flex-1">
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
                                                    </div>
                                                    <div className=" items-center space-x-1 py-3  sm:py-0 rtl:space-x-reverse">
                                                        <button type="button" className="mx-1">
                                                            <IconMicrophoneOff className="hover:text-primary" />
                                                        </button>
                                                        <button type="button" className="">
                                                            <IconDownload className="hover:text-primary" />
                                                        </button>

                                                        <button type="button" className="">
                                                            <IconHorizontalDots className="hover:text-primary" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* <div className="relative mx-3 mb-3 mt-4 h-full rounded-[6px] border px-4"><AfterEmail/> </div> */}
                                        {/* <MoreHelpCenter/> */}
                                        {/* <ConversationEnd/> */}
                                    </div>
                                ) : (
                                    ''
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TestChat;
