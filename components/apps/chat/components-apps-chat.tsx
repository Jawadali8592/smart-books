'use client';
import Dropdown from '@/components/dropdown';
import IconBell from '@/components/icon/icon-bell';
import IconCamera from '@/components/icon/icon-camera';
import IconCopy from '@/components/icon/icon-copy';
import IconDownload from '@/components/icon/icon-download';
import IconHelpCircle from '@/components/icon/icon-help-circle';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import IconLogin from '@/components/icon/icon-login';
import IconMenu from '@/components/icon/icon-menu';
import IconMessage from '@/components/icon/icon-message';
import IconMessagesDot from '@/components/icon/icon-messages-dot';
import IconMicrophoneOff from '@/components/icon/icon-microphone-off';
import IconMoodSmile from '@/components/icon/icon-mood-smile';
import IconPhone from '@/components/icon/icon-phone';
import IconSearch from '@/components/icon/icon-search';
import IconSend from '@/components/icon/icon-send';
import IconSettings from '@/components/icon/icon-settings';
import IconShare from '@/components/icon/icon-share';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import IconUserPlus from '@/components/icon/icon-user-plus';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { IRootState } from '@/store';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import {
    AddPeopleSvg,
    ChatCallSvg,
    ChatCallSvgwhite,
    ChatEditSvg,
    ChatEditSvgwhite,
    ChatExpandSvg,
    ChatExpandSvgwhite,
    ChatMenuSvg,
    ChatMenuSvgwhite,
    ChatVideoSvg,
    ChatVideoSvgwhite,
    CrossSvg,
    EditPenSvg,
    EditPenSvgwhite,
    FavChatSvg,
    FavChatSvgwhite,
    FbSvg,
    ForwordSvg,
    ForwordSvgwhite,
    InstagramSvg,
    LeftFaceArrowSvg,
    LinkedSvg,
    LocationSvgblue,
    MailbSvg,
    MailbSvgwhite,
    MessengerSvg,
    MsgNotificationSvg,
    MsgNotificationSvgwhite,
    MsgSvg,
    ShareChatSvg,
    ShareSvg,
    ShareSvgwhite,
    ThreeDotsSvg,
    ThreeDotsSvgwhite,
    WhatsappSvg,
    WhatsappSvgblue,
} from './ChatSvg';
import { NoteSvg, NoteSvgwhite, PlusIconSvg, PlusIconSvgWhite, AiBlackSvg, AiWhiteSvg, MailSvg } from '@/components/GlobalSvg';

import GroupChat from './GroupChat';
import GlobalDropdown from './GlobalDropdown';

const userInfo = [
    {
        name: 'Owner',
        info: '+ Add',
    },
    {
        name: 'Source',
        info: 'Inbound message',
    },
    {
        name: 'Source ID',
        info: '-',
    },
    {
        name: 'Source URL',
        info: '-',
    },
    {
        name: 'Lead Stage',
        info: '+ Add',
    },
    {
        name: 'Lead Status',
        info: '+ Add',
    },
    {
        name: 'Create time',
        info: '2024-09-12 16:47:34',
    },
    {
        name: 'Last contact...',
        info: '2024-09-12 16:47:34',
    },
];

const companies = [
    {
        type: 'Primary',
        name: 'Secure Security GUARDS LTD',
        domain: '--',
        phone: '--',
    },
];

const conversations = [
    {
        to: 'Assigned to Tanveer Hussain',
        msg: 'Hi I need following 6 April 2023 to 5th April 24 self...',
        day: 'Latest message sent 4 days ago',
    },
    {
        to: 'Closed by Rabia.',
        msg: 'Hi Out of total shares of the company there ara 90...',
        day: 'Latest message sent 5 days ago',
    },
    {
        to: 'Unassigned conversation',
        msg: 'Hi Please reduce share of Sibtain from 60 percent to 7...',
        day: 'Latest message sent 5 days ago',
    },
];

const contactList = [
    {
        userId: 1,
        name: 'Nia Hillyer',
        path: 'profile-16.jpeg',
        time: '2:09 PM',
        preview: 'How do you do?',
        platform: 'whatsapp',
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
        name: 'Sean Freeman',
        path: 'profile-1.jpeg',
        time: '12:09 PM',
        preview: 'I was wondering...',
        platform: 'msg',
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
    },
    {
        userId: 3,
        name: 'Alma Clarke',
        path: 'profile-2.jpeg',
        time: '1:44 PM',
        preview: 'I’ve forgotten how it felt before',
        platform: 'messenger',
        messages: [
            {
                fromUserId: 0,
                toUserId: 3,
                text: 'Hey Buddy.',
            },
            {
                fromUserId: 0,
                toUserId: 3,
                text: "What's up",
            },
            {
                fromUserId: 3,
                toUserId: 0,
                text: 'I am sick',
            },
            {
                fromUserId: 0,
                toUserId: 3,
                text: 'Not comming to office today.',
            },
        ],
        active: true,
    },
    {
        userId: 4,
        name: 'Alan Green',
        path: 'profile-3.jpeg',
        time: '2:06 PM',
        preview: 'But we’re probably gonna need a new carpet.',
        platform: 'linkedin',
        messages: [
            {
                fromUserId: 0,
                toUserId: 4,
                text: 'Hi, collect your check',
            },
            {
                fromUserId: 4,
                toUserId: 0,
                text: 'Ok, I will be there in 10 mins',
            },
        ],
        active: true,
    },
    {
        userId: 5,
        name: 'Shaun Park',
        path: 'profile-4.jpeg',
        time: '2:05 PM',
        preview: 'It’s not that bad...',
        platform: 'facebook',
        messages: [
            {
                fromUserId: 0,
                toUserId: 3,
                text: 'Hi, I am back from vacation',
            },
            {
                fromUserId: 0,
                toUserId: 3,
                text: 'How are you?',
            },
            {
                fromUserId: 0,
                toUserId: 5,
                text: 'Welcom Back',
            },
            {
                fromUserId: 0,
                toUserId: 5,
                text: 'I am all well',
            },
            {
                fromUserId: 5,
                toUserId: 0,
                text: 'Coffee?',
            },
        ],
        active: false,
    },
    {
        userId: 6,
        name: 'Roxanne',
        path: 'profile-5.jpeg',
        time: '2:00 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        platform: 'linkedin',
        messages: [
            {
                fromUserId: 0,
                toUserId: 6,
                text: 'Hi',
            },
            {
                fromUserId: 0,
                toUserId: 6,
                text: 'Uploaded files to server.',
            },
        ],
        active: false,
    },
    {
        userId: 7,
        name: 'Ernest Reeves',
        path: 'profile-6.jpeg',
        time: '2:09 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        platform: 'instagram',
        messages: [],
        active: true,
    },
    {
        userId: 8,
        name: 'Laurie Fox',
        path: 'profile-7.jpeg',
        time: '12:09 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        platform: 'msg',
        messages: [],
        active: true,
    },
    {
        userId: 9,
        name: 'Xavier',
        path: 'profile-8.jpeg',
        time: '4:09 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        messages: [],
        active: false,
    },
    {
        userId: 10,
        name: 'Susan Phillips',
        path: 'profile-9.jpeg',
        time: '9:00 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        messages: [],
        active: true,
    },
    {
        userId: 11,
        name: 'Dale Butler',
        path: 'profile-10.jpeg',
        time: '5:09 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        messages: [],
        active: false,
    },
    {
        userId: 12,
        name: 'Grace Roberts',
        path: 'user-profile.jpeg',
        time: '8:01 PM',
        preview: 'Wasup for the third time like is you bling bitch',
        messages: [],
        active: true,
    },
];
const loginUser = {
    id: 0,
    name: 'Alon Smith',
    path: 'profile-34.jpeg',
    designation: 'Software Developer',
};

const ComponentsAppsChat = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const isDark = useSelector((state: IRootState) => state.themeConfig.theme === 'dark' || state.themeConfig.isDarkMode);

    const [isShowChatMenu, setIsShowChatMenu] = useState(false);
    const [searchUser, setSearchUser] = useState('');
    const [isShowUserChat, setIsShowUserChat] = useState(false);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [textMessage, setTextMessage] = useState('');
    const [filteredItems, setFilteredItems] = useState<any>(contactList);
    const [status, setStatus] = useState<boolean>(false);
    const [newChat, setNewChat] = useState<boolean>(false);
    const [sideBar, setSideBar] = useState<boolean>(false);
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
        <div>
            <div className={`relative flex h-full gap-5 sm:h-[calc(100vh_-_150px)] sm:min-h-0 ${isShowChatMenu ? 'min-h-[999px]' : ''}`}>
                <div className={`panel absolute z-10 hidden h-full w-full max-w-xs flex-none space-y-4 overflow-hidden p-4 xl:relative xl:block ${isShowChatMenu ? '!block' : ''}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="relative flex-none">
                                <img src="/books/assets/images/profile-34.jpeg" className="h-12 w-12 rounded-full object-cover" alt="" />
                                <span className={`absolute bottom-0 right-0 rounded-full p-1.5 ${status ? 'bg-success' : 'bg-[#FF2121]'}`} />
                            </div>
                            <div className="mx-3">
                                <p className="mb-1 font-semibold">Alon Smith</p>
                                <p className="text-xs text-white-dark">Software Developer</p>
                            </div>
                        </div>
                        <div className="dropdown">
                            <Dropdown
                                offset={[0, 5]}
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light w-8 h-8 rounded-full !flex justify-center items-center hover:text-primary"
                                button={<IconHorizontalDots className="opacity-70" />}
                            >
                                <ul className="whitespace-nowrap">
                                    <li>
                                        <button type="button">
                                            <IconSettings className="h-4.5 w-4.5 shrink-0 ltr:mr-1 rtl:ml-1" />
                                            Settings
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button">
                                            <IconHelpCircle className="h-4.5 w-4.5 shrink-0 ltr:mr-1 rtl:ml-1" />
                                            Help & feedback
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button">
                                            <IconLogin className="shrink-0 ltr:mr-1 rtl:ml-1" />
                                            Sign Out
                                        </button>
                                    </li>
                                </ul>
                            </Dropdown>
                        </div>
                    </div>
                    <div className="relative">
                        <input type="text" className="peer form-input ltr:pr-9 rtl:pl-9" placeholder="Searching..." value={searchUser} onChange={(e) => setSearchUser(e.target.value)} />
                        <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-2 rtl:left-2">
                            <IconSearch />
                        </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <button type="button" className="hover:text-primary">
                            <IconMessagesDot className="mx-auto mb-1" />
                            Chats
                        </button>

                        <button type="button" className="hover:text-primary">
                            <IconPhone className="mx-auto mb-1" />
                            Calls
                        </button>

                        <button type="button" className="hover:text-primary">
                            <IconUserPlus className="mx-auto mb-1" />
                            Contacts
                        </button>

                        <button type="button" className="group hover:text-primary">
                            <IconBell className="mx-auto mb-1 h-5 w-5" />
                            Notification
                        </button>
                    </div>
                    {/* Status Bar */}
                    <div className="flex items-center justify-between gap-2 py-3">
                        <div className="flex justify-start gap-1">
                            <p className=" w-[105px] font-semibold">{status ? 'You’re available' : 'You’re away'}</p>
                            <label className="relative h-5 w-9">
                                <input
                                    id="custom_switch_checkbox1"
                                    type="checkbox"
                                    className="custom_switch peer absolute top-0 z-10 h-full w-full cursor-pointer opacity-0 ltr:left-0 rtl:right-0"
                                    onChange={() => setStatus(!status)}
                                />
                                <span className="outline_checkbox bg-icon block h-full rounded-full border-2 border-[#ebedf2] before:absolute before:bottom-1 before:h-3 before:w-3 before:rounded-full before:bg-[#ebedf2]  before:bg-center before:bg-no-repeat before:transition-all before:duration-300 peer-checked:border-success peer-checked:before:bg-success dark:border-white-dark dark:before:bg-white-dark ltr:before:left-1 ltr:peer-checked:before:left-5 rtl:before:right-1 rtl:peer-checked:before:right-3"></span>
                            </label>
                        </div>
                        <div className="cursor-pointer dark:hidden">{ChatEditSvg}</div>
                        <div className="hidden cursor-pointer dark:block">{ChatEditSvgwhite}</div>
                    </div>
                    {/* Status Bar */}
                    <div className="!mt-0 h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                    <div className="!mt-0">
                        <PerfectScrollbar className="chat-users relative h-full min-h-[100px] space-y-0.5 sm:h-[calc(100vh_-_357px)] ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                            {filteredItems.map((person: any) => {
                                return (
                                    <div key={person.userId}>
                                        <button
                                            type="button"
                                            className={`flex w-full items-center justify-between rounded-md p-2 hover:bg-gray-100 hover:text-primary dark:hover:bg-[#050b14] dark:hover:text-primary ${
                                                selectedUser && selectedUser.userId === person.userId ? 'bg-gray-100 text-primary dark:bg-[#050b14] dark:text-primary' : ''
                                            }`}
                                            onClick={() => selectUser(person)}
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center">
                                                    <div className="relative flex-shrink-0">
                                                        <img src={`/books/assets/images/${person.path}`} className="h-12 w-12 rounded-full object-cover" alt="" />
                                                        {person.active && (
                                                            <div>
                                                                <div className="absolute bottom-0 ltr:right-0 rtl:left-0">
                                                                    <div className="h-4 w-4 rounded-full bg-success"></div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="mx-3 ltr:text-left rtl:text-right">
                                                        <p className="mb-1 font-semibold">{person.name}</p>
                                                        <p className="max-w-[155px] truncate text-xs text-white-dark">{person.preview}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex h-full flex-col items-end justify-center gap-4 whitespace-nowrap text-xs font-semibold">
                                                <div>
                                                    {person?.platform == 'whatsapp' && WhatsappSvg}
                                                    {person?.platform == 'msg' && MsgSvg}
                                                    {person?.platform == 'messenger' && MessengerSvg}
                                                    {person?.platform == 'linkedin' && LinkedSvg}
                                                    {person?.platform == 'facebook' && FbSvg}
                                                    {person?.platform == 'instagram' && InstagramSvg}
                                                </div>
                                                <p>{person.time}</p>
                                            </div>
                                        </button>
                                    </div>
                                );
                            })}
                        </PerfectScrollbar>
                    </div>
                </div>
                <div className={`absolute z-[5] hidden h-full w-full rounded-md bg-black/60 ${isShowChatMenu ? '!block xl:!hidden' : ''}`} onClick={() => setIsShowChatMenu(!isShowChatMenu)}></div>
                <div className="panel flex-1 p-0">
                    {!isShowUserChat && !newChat && (
                        <div className="relative flex h-full items-center justify-center p-4">
                            <button type="button" onClick={() => setIsShowChatMenu(!isShowChatMenu)} className="absolute top-4 hover:text-primary xl:hidden ltr:left-4 rtl:right-4">
                                <IconMenu />
                            </button>

                            <div className="flex flex-col items-center justify-center py-8">
                                <div className="mb-8 h-[calc(100vh_-_320px)] min-h-[120px] w-[280px] text-white dark:text-black md:w-[430px]">
                                    <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" className="h-full w-full" viewBox="0 0 891.29496 745.19434" xmlns-xlink="http://www.w3.org/1999/xlink">
                                        <ellipse cx="418.64354" cy="727.19434" rx="352" ry="18" fill={isDark ? '#888ea8' : '#e6e6e6'} />
                                        <path
                                            d="M778.64963,250.35008h-3.99878V140.80476a63.40187,63.40187,0,0,0-63.4018-63.40193H479.16232a63.40188,63.40188,0,0,0-63.402,63.4017v600.9744a63.40189,63.40189,0,0,0,63.4018,63.40192H711.24875a63.40187,63.40187,0,0,0,63.402-63.40168V328.32632h3.99878Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#3f3d56"
                                        />
                                        <path
                                            d="M761.156,141.24713v600.09a47.35072,47.35072,0,0,1-47.35,47.35h-233.2a47.35084,47.35084,0,0,1-47.35-47.35v-600.09a47.3509,47.3509,0,0,1,47.35-47.35h28.29a22.50659,22.50659,0,0,0,20.83,30.99h132.96a22.50672,22.50672,0,0,0,20.83-30.99h30.29A47.35088,47.35088,0,0,1,761.156,141.24713Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M686.03027,400.0032q-2.32543,1.215-4.73047,2.3-2.18994.99-4.4497,1.86c-.5503.21-1.10987.42-1.66992.63a89.52811,89.52811,0,0,1-13.6001,3.75q-3.43506.675-6.96,1.06-2.90991.33-5.87989.47c-1.41015.07-2.82031.1-4.24023.1a89.84124,89.84124,0,0,1-16.75977-1.57c-1.44043-.26-2.85009-.57-4.26025-.91a88.77786,88.77786,0,0,1-19.66992-7.26c-.56006-.28-1.12012-.58-1.68018-.87-.83008-.44-1.63965-.9-2.4497-1.38.38964-.54.81005-1.07,1.23974-1.59a53.03414,53.03414,0,0,1,78.87012-4.1,54.27663,54.27663,0,0,1,5.06006,5.86C685.25977,398.89316,685.6499,399.44321,686.03027,400.0032Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#6c63ff"
                                        />
                                        <circle cx="492.14325" cy="234.76352" r="43.90974" fill="#2f2e41" />
                                        <circle cx="642.49883" cy="327.46205" r="32.68086" transform="translate(-232.6876 270.90663) rotate(-28.66315)" fill="#a0616a" />
                                        <path
                                            d="M676.8388,306.90589a44.44844,44.44844,0,0,1-25.402,7.85033,27.23846,27.23846,0,0,0,10.796,4.44154,89.62764,89.62764,0,0,1-36.61.20571,23.69448,23.69448,0,0,1-7.66395-2.63224,9.699,9.699,0,0,1-4.73055-6.3266c-.80322-4.58859,2.77227-8.75743,6.488-11.567a47.85811,47.85811,0,0,1,40.21662-8.03639c4.49246,1.16124,8.99288,3.12327,11.91085,6.731s3.78232,9.16981,1.00224,12.88488Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#2f2e41"
                                        />
                                        <path
                                            d="M644.5,230.17319a89.98675,89.98675,0,0,0-46.83984,166.83l.58007.34q.72.43506,1.43995.84c.81005.48,1.61962.94,2.4497,1.38.56006.29,1.12012.59,1.68018.87a88.77786,88.77786,0,0,0,19.66992,7.26c1.41016.34,2.81982.65,4.26025.91a89.84124,89.84124,0,0,0,16.75977,1.57c1.41992,0,2.83008-.03,4.24023-.1q2.97-.135,5.87989-.47,3.52513-.39,6.96-1.06a89.52811,89.52811,0,0,0,13.6001-3.75c.56005-.21,1.11962-.42,1.66992-.63q2.26464-.87,4.4497-1.86,2.40015-1.08,4.73047-2.3a90.7919,90.7919,0,0,0,37.03955-35.97c.04-.07995.09034-.16.13038-.24a89.30592,89.30592,0,0,0,9.6499-26.41,90.051,90.051,0,0,0-88.3501-107.21Zm77.06006,132.45c-.08008.14-.1499.28-.23.41a88.17195,88.17195,0,0,1-36.48,35.32q-2.29542,1.2-4.66992,2.25c-1.31006.59-2.64991,1.15-4,1.67-.57032.22-1.14991.44-1.73.64a85.72126,85.72126,0,0,1-11.73,3.36,84.69473,84.69473,0,0,1-8.95019,1.41c-1.8501.2-3.73.34-5.62012.41-1.21.05-2.42969.08-3.6499.08a86.762,86.762,0,0,1-16.21973-1.51,85.62478,85.62478,0,0,1-9.63037-2.36,88.46592,88.46592,0,0,1-13.98974-5.67c-.52-.27-1.04-.54-1.5503-.82-.73-.39-1.46972-.79-2.18994-1.22-.54-.3-1.08008-.62-1.60986-.94-.31006-.18-.62012-.37-.93018-.56a88.06851,88.06851,0,1,1,123.18018-32.47Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#3f3d56"
                                        />
                                        <path
                                            d="M624.2595,268.86254c-.47244-4.968-6.55849-8.02647-11.3179-6.52583s-7.88411,6.2929-8.82863,11.19308a16.0571,16.0571,0,0,0,2.16528,12.12236c2.40572,3.46228,6.82664,5.623,10.95,4.74406,4.70707-1.00334,7.96817-5.59956,8.90127-10.32105s.00667-9.58929-.91854-14.31234Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#2f2e41"
                                        />
                                        <path
                                            d="M691.24187,275.95964c-.47245-4.968-6.5585-8.02646-11.3179-6.52582s-7.88412,6.29289-8.82864,11.19307a16.05711,16.05711,0,0,0,2.16529,12.12236c2.40571,3.46228,6.82663,5.623,10.95,4.74406,4.70707-1.00334,7.96817-5.59955,8.90127-10.32105s.00667-9.58929-.91853-14.31234Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#2f2e41"
                                        />
                                        <path
                                            d="M488.93638,356.14169a4.47525,4.47525,0,0,1-3.30664-1.46436L436.00767,300.544a6.02039,6.02039,0,0,0-4.42627-1.94727H169.3618a15.02615,15.02615,0,0,1-15.00928-15.00927V189.025a15.02615,15.02615,0,0,1,15.00928-15.00928H509.087A15.02615,15.02615,0,0,1,524.0963,189.025v94.5625A15.02615,15.02615,0,0,1,509.087,298.59676h-9.63135a6.01157,6.01157,0,0,0-6.00464,6.00489v47.0332a4.474,4.474,0,0,1-2.87011,4.1958A4.52563,4.52563,0,0,1,488.93638,356.14169Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M488.93638,356.14169a4.47525,4.47525,0,0,1-3.30664-1.46436L436.00767,300.544a6.02039,6.02039,0,0,0-4.42627-1.94727H169.3618a15.02615,15.02615,0,0,1-15.00928-15.00927V189.025a15.02615,15.02615,0,0,1,15.00928-15.00928H509.087A15.02615,15.02615,0,0,1,524.0963,189.025v94.5625A15.02615,15.02615,0,0,1,509.087,298.59676h-9.63135a6.01157,6.01157,0,0,0-6.00464,6.00489v47.0332a4.474,4.474,0,0,1-2.87011,4.1958A4.52563,4.52563,0,0,1,488.93638,356.14169ZM169.3618,176.01571A13.024,13.024,0,0,0,156.35252,189.025v94.5625a13.024,13.024,0,0,0,13.00928,13.00927H431.5814a8.02436,8.02436,0,0,1,5.90039,2.59571l49.62208,54.1333a2.50253,2.50253,0,0,0,4.34716-1.69092v-47.0332a8.0137,8.0137,0,0,1,8.00464-8.00489H509.087a13.024,13.024,0,0,0,13.00928-13.00927V189.025A13.024,13.024,0,0,0,509.087,176.01571Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#3f3d56"
                                        />
                                        <circle cx="36.81601" cy="125.19345" r="13.13371" fill="#6c63ff" />
                                        <path
                                            d="M493.76439,275.26947H184.68447a7.00465,7.00465,0,1,1,0-14.00929H493.76439a7.00465,7.00465,0,0,1,0,14.00929Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill={isDark ? '#888ea8' : '#e6e6e6'}
                                        />
                                        <path
                                            d="M393.07263,245.49973H184.68447a7.00465,7.00465,0,1,1,0-14.00929H393.07263a7.00464,7.00464,0,0,1,0,14.00929Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill={isDark ? '#888ea8' : '#e6e6e6'}
                                        />
                                        <path
                                            d="M709.41908,676.83065a4.474,4.474,0,0,1-2.87011-4.1958v-47.0332a6.01157,6.01157,0,0,0-6.00464-6.00489H690.913a15.02615,15.02615,0,0,1-15.00928-15.00927V510.025A15.02615,15.02615,0,0,1,690.913,495.01571H1030.6382a15.02615,15.02615,0,0,1,15.00928,15.00928v94.5625a15.02615,15.02615,0,0,1-15.00928,15.00927H768.4186a6.02039,6.02039,0,0,0-4.42627,1.94727l-49.62207,54.1333a4.47525,4.47525,0,0,1-3.30664,1.46436A4.52563,4.52563,0,0,1,709.41908,676.83065Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M709.41908,676.83065a4.474,4.474,0,0,1-2.87011-4.1958v-47.0332a6.01157,6.01157,0,0,0-6.00464-6.00489H690.913a15.02615,15.02615,0,0,1-15.00928-15.00927V510.025A15.02615,15.02615,0,0,1,690.913,495.01571H1030.6382a15.02615,15.02615,0,0,1,15.00928,15.00928v94.5625a15.02615,15.02615,0,0,1-15.00928,15.00927H768.4186a6.02039,6.02039,0,0,0-4.42627,1.94727l-49.62207,54.1333a4.47525,4.47525,0,0,1-3.30664,1.46436A4.52563,4.52563,0,0,1,709.41908,676.83065ZM690.913,497.01571A13.024,13.024,0,0,0,677.9037,510.025v94.5625A13.024,13.024,0,0,0,690.913,617.59676h9.63135a8.0137,8.0137,0,0,1,8.00464,8.00489v47.0332a2.50253,2.50253,0,0,0,4.34716,1.69092l49.62208-54.1333a8.02436,8.02436,0,0,1,5.90039-2.59571h262.2196a13.024,13.024,0,0,0,13.00928-13.00927V510.025a13.024,13.024,0,0,0-13.00928-13.00928Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#3f3d56"
                                        />
                                        <path
                                            d="M603.53027,706.11319a89.06853,89.06853,0,0,1-93.65039,1.49,54.12885,54.12885,0,0,1,9.40039-12.65,53.43288,53.43288,0,0,1,83.90967,10.56994C603.2998,705.71316,603.41992,705.91318,603.53027,706.11319Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#6c63ff"
                                        />
                                        <circle cx="398.44256" cy="536.68841" r="44.20157" fill="#2f2e41" />
                                        <circle cx="556.81859" cy="629.4886" r="32.89806" transform="translate(-416.96496 738.72884) rotate(-61.33685)" fill="#ffb8b8" />
                                        <path
                                            d="M522.25039,608.79582a44.74387,44.74387,0,0,0,25.57085,7.9025,27.41946,27.41946,0,0,1-10.8677,4.47107,90.22316,90.22316,0,0,0,36.85334.20707,23.852,23.852,0,0,0,7.71488-2.64973,9.76352,9.76352,0,0,0,4.762-6.36865c.80855-4.61909-2.7907-8.81563-6.53113-11.64387a48.17616,48.17616,0,0,0-40.4839-8.08981c-4.52231,1.169-9.05265,3.144-11.99,6.77579s-3.80746,9.23076-1.0089,12.97052Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#2f2e41"
                                        />
                                        <path
                                            d="M555.5,721.17319a89.97205,89.97205,0,1,1,48.5708-14.21875A89.87958,89.87958,0,0,1,555.5,721.17319Zm0-178a88.00832,88.00832,0,1,0,88,88A88.09957,88.09957,0,0,0,555.5,543.17319Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill="#3f3d56"
                                        />
                                        <circle cx="563.81601" cy="445.19345" r="13.13371" fill="#6c63ff" />
                                        <path
                                            d="M1020.76439,595.26947H711.68447a7.00465,7.00465,0,1,1,0-14.00929h309.07992a7.00464,7.00464,0,0,1,0,14.00929Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill={isDark ? '#888ea8' : '#e6e6e6'}
                                        />
                                        <path
                                            d="M920.07263,565.49973H711.68447a7.00465,7.00465,0,1,1,0-14.00929H920.07263a7.00465,7.00465,0,0,1,0,14.00929Z"
                                            transform="translate(-154.35252 -77.40283)"
                                            fill={isDark ? '#888ea8' : '#e6e6e6'}
                                        />
                                        <ellipse cx="554.64354" cy="605.66091" rx="24.50394" ry="2.71961" fill={isDark ? '#888ea8' : '#e6e6e6'} />
                                        <ellipse cx="335.64354" cy="285.66091" rx="24.50394" ry="2.71961" fill={isDark ? '#888ea8' : '#e6e6e6'} />
                                    </svg>
                                </div>
                                <button type="button" onClick={() => setNewChat(true)} className="mx-auto flex max-w-[220px] justify-center rounded-md bg-white-dark/20 p-2 font-semibold">
                                    <IconMessage className="ltr:mr-2 rtl:ml-2" />
                                    Create a new conversations
                                </button>
                                <p className="mx-auto flex max-w-[220px] justify-center rounded-md  p-2 font-semibold">Or Click user to chat</p>
                            </div>
                        </div>
                    )}
                    {newChat && !isShowUserChat && !selectedUser && (
                        // <NewChat />
                        <GroupChat />
                    )}
                    {isShowUserChat && selectedUser ? (
                        <div className="relative flex h-full overflow-auto">
                            <div className="sticky top-0 w-full flex-1">
                                <div className="flex items-center justify-between p-4">
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                        <button type="button" className="hover:text-primary xl:hidden" onClick={() => setIsShowChatMenu(!isShowChatMenu)}>
                                            <IconMenu />
                                        </button>
                                        <div className="relative flex-none">
                                            <img src={`/books/assets/images/${selectedUser.path}`} className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12" alt="" />
                                            <div className="absolute bottom-0 ltr:right-0 rtl:left-0">
                                                <div className="h-4 w-4 rounded-full bg-success"></div>
                                            </div>
                                        </div>
                                        <div className="mx-3">
                                            <p className="flex items-center gap-2 font-semibold">
                                                {selectedUser.name}
                                                <div className="hidden sm:flex">
                                                    {selectedUser?.platform == 'whatsapp' && WhatsappSvg}
                                                    {selectedUser?.platform == 'msg' && MsgSvg}
                                                    {selectedUser?.platform == 'messenger' && MessengerSvg}
                                                    {selectedUser?.platform == 'linkedin' && LinkedSvg}
                                                    {selectedUser?.platform == 'facebook' && FbSvg}
                                                    {selectedUser?.platform == 'instagram' && InstagramSvg}
                                                </div>
                                            </p>
                                            <p className="text-xs text-white-dark">{selectedUser.active ? 'Active now' : 'Last seen at ' + selectedUser.time}</p>
                                        </div>
                                        <div className="hidden sm:flex">{AddPeopleSvg}</div>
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
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSideBar(!sideBar);
                                            }}
                                        >
                                            <div className="dark:hidden">{ChatMenuSvg}</div>
                                            <div className="hidden dark:flex">{ChatMenuSvgwhite}</div>
                                        </button>
                                        {/* <button type="button">
                                        <IconPhoneCall className="hover:text-primary" />
                                    </button>

                                    <button type="button">
                                        <IconVideo className="h-5 w-5 hover:text-primary" />
                                    </button> */}
                                        <div className="dropdown">
                                            <Dropdown
                                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                btnClassName="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light w-8 h-8 rounded-full !flex justify-center items-center"
                                                button={<IconHorizontalDots className="rotate-90 opacity-70 hover:text-primary" />}
                                            >
                                                <ul className="text-black dark:text-white-dark">
                                                    <li>
                                                        <button type="button">
                                                            <IconSearch className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                            Search
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button type="button">
                                                            <IconCopy className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                            Copy
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button type="button">
                                                            <IconTrashLines className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                            Delete
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button type="button">
                                                            <IconShare className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                            Share
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button type="button">
                                                            <IconSettings className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                            Settings
                                                        </button>
                                                    </li>
                                                </ul>
                                            </Dropdown>
                                        </div>
                                    </div>
                                </div>
                                <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>

                                <PerfectScrollbar className="chat-conversation-box relative h-full sm:h-[calc(100vh_-_300px)]">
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
                                                                        <img src={`/books/assets/images/${loginUser.path}`} className="h-10 w-10 rounded-full object-cover" alt="" />
                                                                    ) : (
                                                                        ''
                                                                    )}
                                                                    {selectedUser.userId !== message.fromUserId ? (
                                                                        <img src={`/books/assets/images/${selectedUser.path}`} className="h-10 w-10 rounded-full object-cover" alt="" />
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
                                                                    <div className={`text-xs text-white-dark ${selectedUser.userId === message.fromUserId ? 'ltr:text-right rtl:text-left' : ''}`}>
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
                                <div className="absolute bottom-0 left-0 w-full p-4">
                                    <div className="w-full items-end space-x-3 sm:flex rtl:space-x-reverse">
                                        <div className="relative -mb-1.5 flex-1">
                                            <div className="relative">
                                                <textarea
                                                    ref={textareaRef}
                                                    rows={1}
                                                    className="form-input resize-none rounded-[25px] border-0 bg-[#f4f4f4] px-12 py-2 focus:outline-none"
                                                    placeholder="Type a message"
                                                    value={textMessage}
                                                    onChange={(e: any) => setTextMessage(e.target.value)}
                                                    onKeyUp={sendMessageHandle}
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
                            {/* Chat Profile */}
                            <div
                                className={`${
                                    sideBar ? 'max-w-[350px] ' : 'max-w-0'
                                } absolute right-0 top-0 z-50 h-auto w-full overflow-y-auto overflow-x-hidden rounded-md bg-white transition-all delay-200 dark:bg-black xl:static`}
                            >
                                <div className="p-3 sm:p-5">
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center justify-start gap-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSideBar(false);
                                                }}
                                            >
                                                {CrossSvg}
                                            </button>
                                            <p className="font-bold">Details</p>
                                        </div>

                                        <div className="flex items-center justify-end gap-2">
                                            {ShareChatSvg}
                                            <div className="dark:hidden">{ThreeDotsSvg}</div>
                                            <div className="hidden dark:flex">{ThreeDotsSvgwhite}</div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="relative mx-auto mt-12 w-fit">
                                            <img src={`/books/assets/images/${selectedUser.path}`} className="h-12 w-12 rounded-full object-cover sm:h-24 sm:w-24" alt="" />
                                            <div className="absolute bottom-0 ltr:right-0 rtl:left-0">
                                                <div className="h-5 w-5 rounded-full bg-success"></div>
                                            </div>
                                        </div>
                                        <p className="mt-4 flex items-center justify-center gap-2 text-center text-[18px] font-bold md:text-[22px]">
                                            {selectedUser.name}
                                            <div className="">
                                                <div className="dark:hidden">{EditPenSvg}</div>
                                                <div className="hidden dark:block">{EditPenSvgwhite}</div>
                                            </div>
                                        </p>
                                        <p className="text-center text-[8px] font-bold md:text-[10px]">
                                            <span className="opacity-50">Customer ID: </span> <span>1234567</span>
                                        </p>
                                    </div>
                                    <div className="mt-4 px-7">
                                        <p className="font-semibold">About</p>
                                        <p className="max-w-[200px] truncate opacity-50">Hello My name is {selectedUser.name} ...</p>
                                    </div>
                                    <div className="mt-3 grid gap-2">
                                        <button
                                            type="button"
                                            className="flex w-full items-center justify-start gap-1 rounded-md bg-[#888EA812] p-1 px-2 text-[12px] text-primary transition-all hover:-translate-y-1  dark:hover:text-white"
                                        >
                                            {MailSvg} <p>saanwal@live.com</p>
                                        </button>
                                        <button
                                            type="button"
                                            className="flex w-full items-center justify-start gap-1 rounded-md bg-[#888EA812] p-1 px-2 text-[12px] text-primary transition-all hover:-translate-y-1  dark:hover:text-white"
                                        >
                                            {WhatsappSvgblue} <p>+44 7366544741</p>
                                        </button>
                                        <button
                                            type="button"
                                            className="flex w-full items-center justify-start gap-1 rounded-md bg-[#888EA812] p-1 px-2 text-[12px] text-primary transition-all hover:-translate-y-1  dark:hover:text-white"
                                        >
                                            {LocationSvgblue} <p>United Kingdom</p>
                                        </button>
                                    </div>
                                    <div className="mt-3">
                                        <p className="font-semibold">Media,links and doc</p>
                                        <div className="mt-2 grid grid-cols-5 items-center justify-center gap-2">
                                            <div>
                                                <img src={`/books/assets/images/profile-16.jpeg`} className="h-12 w-12 rounded-[5px] object-cover sm:h-14 sm:w-14" alt="" />
                                            </div>
                                            <div>
                                                <img src={`/books/assets/images/profile-15.jpeg`} className="h-12 w-12 rounded-[5px] object-cover sm:h-14 sm:w-14" alt="" />
                                            </div>
                                            <div>
                                                <img src={`/books/assets/images/profile-14.jpeg`} className="h-12 w-12 rounded-[5px] object-cover sm:h-14 sm:w-14" alt="" />
                                            </div>
                                            <div>
                                                <img src={`/books/assets/images/profile-13.jpeg`} className="h-12 w-12 rounded-[5px] object-cover sm:h-14 sm:w-14" alt="" />
                                            </div>
                                            <button type="button" className="flex w-fit items-center justify-center rounded-full bg-[#f4f4f4] p-2 px-3 hover:bg-primary-light dark:bg-[#1b2e4b]">
                                                {LeftFaceArrowSvg}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between py-5">
                                        <p className="font-semibold">Mute notifications</p>
                                        <label className="relative h-5 w-9">
                                            <input
                                                id="custom_switch_checkbox1"
                                                type="checkbox"
                                                className="custom_switch peer absolute top-0 z-10 h-full w-full cursor-pointer opacity-0 ltr:left-0 rtl:right-0"
                                                // onChange={() => setStatus(!status)}
                                            />
                                            <span className="outline_checkbox bg-icon block h-full rounded-full border-2 border-[#ebedf2] before:absolute before:bottom-1 before:h-3 before:w-3 before:rounded-full before:bg-[#ebedf2]  before:bg-center before:bg-no-repeat before:transition-all before:duration-300 peer-checked:border-success peer-checked:before:bg-success dark:border-white-dark dark:before:bg-white-dark ltr:before:left-1 ltr:peer-checked:before:left-5 rtl:before:right-1 rtl:peer-checked:before:right-3"></span>
                                        </label>
                                    </div>
                                    <GlobalDropdown button={<p className="font-semibold">More user information</p>}>
                                        <div className="mb-2 grid gap-2 px-3">
                                            {userInfo?.map((info, i) => (
                                                <div key={i} className="grid grid-cols-2 items-center gap-2">
                                                    <p className="">{info.name}</p>
                                                    <p>{info.info}</p>
                                                </div>
                                            ))}
                                            <button
                                                type="button"
                                                className="block w-fit rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60"
                                            >
                                                {' '}
                                                <div className="cursor-pointer dark:hidden">{PlusIconSvg}</div>
                                                <div className="hidden cursor-pointer dark:block">{PlusIconSvgWhite}</div>
                                            </button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Assignee</p>}>
                                        <p className="mb-1 px-2 text-[12px]">Agent</p>
                                        <GlobalDropdown
                                            button={
                                                <div className="flex items-center gap-2">
                                                    <img src={`/books/assets/images/${selectedUser.path}`} className="h-9 w-9 rounded-full object-cover" alt="" />
                                                    <div>
                                                        <p className="text-[12px]">Emily</p>
                                                        <p className="text-[12px] text-[#888EA8]">rrhq7@outlook.com</p>
                                                    </div>
                                                </div>
                                            }
                                            className={`mb-2 flex items-center justify-between rounded-md bg-[#888EA812] p-2`}
                                        />
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Tags</p>}>
                                        <div className="mb-2 grid gap-2 px-3">
                                            <button
                                                type="button"
                                                className="block w-fit rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60"
                                            >
                                                <div className="cursor-pointer dark:hidden">{PlusIconSvg}</div>
                                                <div className="hidden cursor-pointer dark:block">{PlusIconSvgWhite}</div>
                                            </button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown
                                        button={
                                            <div className="flex items-center">
                                                <div className="rotate-90">
                                                    {' '}
                                                    <div className="dark:hidden">{ChatExpandSvg}</div>
                                                    <div className="hidden dark:block">{ChatExpandSvgwhite}</div>
                                                </div>
                                                <p className="font-semibold">Companies ({companies.length})</p>
                                            </div>
                                        }
                                        className={`flex cursor-pointer items-center justify-between border-t py-3 pr-3`}
                                    >
                                        <div className="grid gap-2 p-2 ">
                                            {companies.map((comp, i) => (
                                                <div key={i} className="rounded-md bg-[#17406012] p-4 px-5">
                                                    <button className="w-fit rounded-md bg-[#174060] p-2.5 font-bold text-white">{comp.type}</button>
                                                    <p className="mt-2 font-bold text-[#174060] dark:text-white">{comp.name}</p>
                                                    <p className="mt-2 font-bold text-[#888EA8] dark:text-white">Domain: {comp.domain}</p>
                                                    <p className="mt-2 font-bold text-[#888EA8] dark:text-white">Phone: {comp.phone}</p>
                                                </div>
                                            ))}
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white"> View associated companies</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Other conversations ({conversations.length})</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            {conversations.map((con, i) => (
                                                <div key={i} className="rounded-md bg-[#17406012] p-4 px-5 text-[#174060]">
                                                    <p className="mt-2 flex items-center gap-2   dark:text-white">
                                                        {' '}
                                                        <div>
                                                            <div className="dark:hidden">{MailbSvg}</div>
                                                            <div className="hidden dark:block">{MailbSvgwhite}</div>
                                                        </div>
                                                        {con.to}
                                                    </p>
                                                    <p className="mt-2 flex items-center gap-2 font-bold  dark:text-white">
                                                        {con.msg}

                                                        <div>
                                                            <div className="dark:hidden">{ShareSvg}</div>
                                                            <div className="hidden dark:block">{ShareSvgwhite}</div>
                                                        </div>
                                                    </p>
                                                    <p className="mt-2   dark:text-white">{con.day}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Ticket</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">Create a ticket from this conversation</p>
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a ticket</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Deals</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">Use deals to track all your revenue opportunities</p>
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a deals</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Contact (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the people associated with this record.</p>
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a Contact</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Subscriptions (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">Automate subscription management and recurring billing from this record.</p>
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Setup payments</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Payments (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">
                                                Track payments associated with this record. A payment is created when a customer pays or a recurring payment is processed through Expedius.
                                            </p>
                                            <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Setup payments</button>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Orders (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Orders associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Carts (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Carts associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Services (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Services associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Courses (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Cources associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Listings (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Listing associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                    <GlobalDropdown button={<p className="font-semibold">Appointments (0)</p>}>
                                        <div className="grid gap-2 p-2 ">
                                            <p className="text-[#174060] dark:text-white">See the Appointments associated with this record.</p>
                                        </div>
                                    </GlobalDropdown>
                                </div>
                            </div>
                        </div>
                    ) : (
                        ' '
                    )}
                </div>
            </div>
        </div>
    );
};

export default ComponentsAppsChat;
