'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { DropDownDownArrow, DropDownDownArrowwhite } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown from '@/components/dropdown';
import Dropdown2 from '@/components/dropdown2';
import IconBellBing from '@/components/icon/icon-bell-bing';
import ThreeDotMenu from '@/components/icon/ThreeDotMenu';
import { IRootState } from '@/store';
import Image from 'next/image';
import ReadAndUnReadBoth from '@/components/icon/ReadAndUnReadBoth';
import ArchivedSvg from '@/components/icon/ArchivedSvg';
import UnReadSvg from '@/components/icon/UnReadSvg';
import InAppSvg from './svgs/InAppSvg';
import EmailSvg from './svgs/EmailSvg';
import SmsSvg from './svgs/SmsSvg';
import PushSvg from './svgs/PushSvg';
import ChatSvg from './svgs/ChatSvg';
import SettingDropdown from './SettingDropdown';
import SockJS from 'sockjs-client';

import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import queryString from 'query-string';
import axios from 'axios';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { format, register } from 'timeago.js';
import { Loader } from '@mantine/core';
import NotificationSkeleton from './user_profile/NotificationSkeleton';
import { usePathname } from 'next/navigation';
import { toast } from 'sonner';

export default function NotificationDropDown({ userId }) {
    const tabs = [
        {
            key: 'bryxo-books',
            name: 'Books',
        },
        {
            key: 'bryxo-people',
            name: 'People',
        },
        {
            key: 'bryxo-crm',
            name: 'CRM',
        },
        {
            key: 'bryxo-sign',
            name: 'Sign',
        },
    ];

    const pathname = usePathname();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showArchived, setShowArchived] = useState(false);
    const [notifications, setNotifications] = useState([
        {
            name: 'Books',
            msg: [
                {
                    profile: 'user-profile.jpeg',
                    message: 'Notifications can include many other features like sound, vibration, buttons, and more.',
                    time: '10 h',
                    btn: false,
                },
                {
                    profile: 'user-profile.jpeg',
                    head: 'The quick brown fox jumps over the lazy dog. With very long title',
                    message: 'Notifications can include many other features like sound, vibration, buttons, and more.',
                    time: '10 h',
                    btn: false,
                },
            ],
        },
        {
            name: 'People',
            msg: [{ profile: 'user-profile.jpeg', message: 'People-related notification example.', time: '1 d', btn: false }],
        },
    ]);

    const options = [
        { svg: <ReadAndUnReadBoth />, text: 'Unread & read' },
        { svg: <UnReadSvg />, text: 'Unread only' },
        { svg: <ArchivedSvg />, text: 'Archived' },
    ];

    const chatIcon = [
        { svg: <InAppSvg />, text: 'In-App' },
        { svg: <EmailSvg />, text: 'Email' },
        { svg: <SmsSvg />, text: 'SMS' },
        { svg: <PushSvg />, text: 'Push' },
        { svg: <ChatSvg />, text: 'Chat' },
    ];

    const [screen, setScreen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Unread & read');

    const [msgs, setMsgs] = useState(notifications[0].msg);
    const [selectedTab, setSelectedTab] = useState(notifications[0].name);

    const selectMsgs = (tab) => {
        const selectedNotification = notifications.find((n) => n.name === tab);
        if (selectedNotification) {
            setMsgs(selectedNotification.msg);
            setSelectedTab(tab);
        }
    };

    const shortEnglish = (number, index) => {
        return [
            ['just now', 'right now'],
            ['%s sec ago', 'in %s sec'],
            ['1 min ago', 'in 1 min'],
            ['%s min ago', 'in %s min'],
            ['1 hr ago', 'in %s hr'],
            ['%s hr ago', 'in %s hr'],
            ['1 day ago', 'in 1 day'],
            ['%s days ago', 'in %s days'],
            ['1 wk ago', 'in 1 wk'],
            ['%s wks ago', 'in %s wks'],
            ['1 mo ago', 'in 1 mo'],
            ['%s mos ago', 'in %s mos'],
            ['1 yr ago', 'in 1 yr'],
            ['%s yrs ago', 'in %s yrs'],
        ][index];
    };
    register('short-en', shortEnglish);

    useEffect(() => {
        selectMsgs(notifications[0].name);
    }, [notifications]);

    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const sockRef = useRef(null);

    const [queryParams, setQueryParams] = useState({
        is_read: 'all',
        type: '',
        app_name: 'bryxo-books',
        from_date: '',
        to_date: '',
    });

    const {
        data: infiniteData,
        isLoading,
        error,
        isFetchingNextPage,
        fetchNextPage,
        isPending,
        hasNextPage,
        refetch,
    } = useInfiniteQuery({
        queryKey: ['notifications', userId, queryParams],
        queryFn: async ({ pageParam = 1 }) => {
            if (!userId) return { count: 0, rows: [] };

            const mergedParams = {
                ...queryParams,
                ...(queryParams.is_read === 'all' ? {} : { is_read: queryParams.is_read }),
                page: pageParam,
            };
            Object.keys(mergedParams).forEach((k) => {
                if (mergedParams[k] === '') delete mergedParams[k];
            });

            const queryStr = queryString.stringify(mergedParams);
            const url = `${process.env.BRYXO_UPDATES_BACKEND_URL}/api/notifications/${userId}?${queryStr}`;
            console.log('Fetching notifications from =>', url);

            const response = await axios.get(url);
            return response.data;
        },
        getNextPageParam: (lastPage, pages) => {
            const { page, totalPages } = lastPage.pagination;
            if (page < totalPages) {
                return page + 1;
            }
            return undefined;
        },
        enabled: !!userId,
        refetchOnWindowFocus: false,
        retry: 2,
    });

    const allNotifications = infiniteData?.pages?.flatMap((p) => p.rows) || [];

    // const filterNotifications = (allNotifications, userId, showArchived = false) => {
    //     if (showArchived) {
    //         return allNotifications.filter((notification) => Array.isArray(notification?.archived) && notification.archived.includes(userId));
    //     } else {
    //         return allNotifications.filter((notification) => {
    //             if (!notification?.archived || !Array.isArray(notification.archived)) {
    //                 return true;
    //             }
    //             return !notification.archived.includes(userId);
    //         });
    //     }
    // };

    // const displayedNotifications = filterNotifications(allNotifications, userId, showArchived);

    const handleArchive = async (notificationId) => {
        try {
            const fullUrl = `${process.env.BRYXO_UPDATES_BACKEND_URL}/api/notifications/${userId}/archive/${notificationId}`;

            const response = await axios.delete(fullUrl);

            console.log('response', response);

            if (response?.data?.success) {
                refetch();
            }
        } catch (error) {
            console.log('error', error);
            if (error?.response?.data?.msg) {
                toast.error(error?.response?.data?.msg);
            }
        }
    };

    const mutation = useMutation({
        mutationFn: handleArchive,
        onSuccess: async (data) => {
            console.log('Files successfully uploaded:', data);
        },
        onError: (error) => {
            console.error('Error uploading files:', error);
        },
    });

    const onArchive = (notificationId, index) => {
        return;
        setCurrentIndex(index);
        mutation.mutate(notificationId);
    };

    useEffect(() => {
        if (userId) {
            refetch();
        }
    }, [userId, refetch]);

    useEffect(() => {
        if (!userId) return;

        const sock = new SockJS(`${process.env.BRYXO_UPDATES_BACKEND_URL}/bryxo-updates/module/notifications`);
        sockRef.current = sock;

        sock.onopen = () => {
            const registerMessage = JSON.stringify({ type: 'register', userId: String(userId) });
            sock.send(registerMessage);
        };

        sock.onmessage = (evt) => {
            try {
                JSON.parse(evt.data);
                refetch();
            } catch (err) {}
        };

        // sock.onclose = () => {
        //     console.log('SockJS: Disconnected');
        // };

        return () => {
            if (sockRef.current) sockRef.current.close();
        };
    }, [userId, refetch]);

    const handleScrollY = (container) => {
        const { scrollTop, scrollHeight, clientHeight } = container;
        if (scrollTop + clientHeight >= scrollHeight - 10) {
            if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        }
    };

    return (
        <div className="dropdown shrink-0">
            <Dropdown2
                offset={[0, 8]}
                placement={isRtl ? 'bottom-start' : 'bottom-end'}
                btnClassName="relative block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                button={
                    <span>
                        <IconBellBing />
                        <span className="absolute top-0 flex h-3 w-3 ltr:right-0 rtl:left-0">
                            <span className="absolute -top-[3px] inline-flex h-full w-full animate-ping rounded-full bg-success/50 opacity-75 ltr:-left-[3px] rtl:-right-[3px]" />
                            <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-success" />
                        </span>
                    </span>
                }
            >
                <ul className="divide-y !py-0 text-dark dark:divide-white/10 dark:text-white-dark sm:w-[350px]">
                    {screen ? (
                        <>
                            <li onClick={(e) => e.stopPropagation()}>
                                <button type="button" onClick={() => setScreen(false)} className="flex items-center justify-between px-4 py-2 font-semibold"></button>
                            </li>
                            <li>
                                <SettingDropdown head="Global settings" options={chatIcon} />
                                {notifications.map((opt, i) => (
                                    <SettingDropdown key={i} head={opt.name} options={chatIcon} />
                                ))}
                            </li>
                        </>
                    ) : (
                        <div>
                            <li onClick={(e) => e.stopPropagation()} className="border">
                                <div className="flex items-center justify-between px-4 py-2 font-semibold">
                                    <div className="flex items-center gap-1 text-lg font-semibold">
                                        <h4>Inbox</h4>
                                        <span className="dark:hidden">{DropDownDownArrow}</span>
                                        <span className="hidden dark:block">{DropDownDownArrowwhite}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Dropdown
                                            placement={isRtl ? 'bottom-start' : 'bottom-end'}
                                            button={
                                                <button type="button">
                                                    <ThreeDotMenu className="rotate-90 opacity-50" />
                                                </button>
                                            }
                                        >
                                            <div className="rounded-md bg-white p-2 dark:bg-black">
                                                {options.map((option, i) => (
                                                    <button
                                                        key={i}
                                                        type="button"
                                                        onClick={() => {
                                                            setSelectedOption(option.text);
                                                            if (option.text === 'Unread only') {
                                                                setShowArchived(false);
                                                            } else if (option.text === 'Unread & read') {
                                                                setShowArchived(false);
                                                            } else if (option.text === 'Archived') {
                                                                setShowArchived(true);
                                                            }
                                                        }}
                                                        className="flex w-full min-w-[150px] items-center justify-between gap-2 rounded-md px-3 py-2 text-left hover:bg-primary hover:bg-opacity-10"
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            {option.svg}
                                                            <p>{option.text}</p>
                                                        </div>
                                                        {selectedOption === option.text && (
                                                            <svg height="12" width="16" fill="none" viewBox="0 0 16 12" xmlns="http://www.w3.org/2000/svg">
                                                                <path
                                                                    d="M5.50001 9.47487L2.02501 5.99987L0.841675 7.17487L5.50001 11.8332L15.5 1.8332L14.325 0.658203L5.50001 9.47487Z"
                                                                    fill="#525266"
                                                                />
                                                            </svg>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </Dropdown>
                                    </div>
                                </div>
                            </li>

                            <li>
                                <div className="flex items-center justify-between gap-3 border  px-3">
                                    <div className="flex items-center">
                                        {tabs.map((items, index) => (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => setQueryParams({ ...queryParams, app_name: items.key })}
                                                className={`border-b-2 p-3 dark:border-black ${
                                                    queryParams?.app_name === items ? 'border-primary font-semibold' : 'border-white hover:border-primary hover:font-semibold'
                                                }`}
                                            >
                                                {items.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </li>

                            <li className="border px-1 pt-5 ">
                                <PerfectScrollbar className="max-h-[400px] min-h-[400px]" onScrollY={handleScrollY}>
                                    {isPending && [1, 1, 1, 1, 1, 1].map((value, index) => <NotificationSkeleton key={index} />)}

                                    {allNotifications.map((msg, i) => (
                                        <>
                                            {mutation.isPending && currentIndex === i && <Loader size="xs" />}

                                            <div
                                                key={msg?.id || i}
                                                className="group relative flex cursor-pointer items-center justify-between gap-2 overflow-hidden p-4 hover:bg-primary hover:bg-opacity-10"
                                            >
                                                <div className="flex flex-1 items-start gap-2">
                                                    <div className="mt-2 h-fit rounded-full bg-primary p-1" />
                                                    <Image src={`/books/assets/images/user-profile.jpeg`} alt="ProfilePic" width={28} height={28} className="rounded-md object-contain" />
                                                    <div>
                                                        {msg?.title && <p className="text-md font-semibold">{msg.title}</p>}
                                                        <p className="w-full text-sm">{msg?.message}</p>
                                                    </div>
                                                </div>

                                                <p className="whitespace-nowrap text-xs text-gray-500 transition-opacity duration-200 group-hover:invisible group-hover:opacity-0">
                                                    {format(new Date(msg?.created_at), 'short-en')}
                                                </p>
                                                <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 transform transition-all duration-300 ease-in-out group-hover:right-2">
                                                    <div className="rounded-full border p-2 hover:bg-gray-200" onClick={() => onArchive(msg?.id, i)}>
                                                        <ArchivedSvg />
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    ))}

                                    {hasNextPage && (
                                        <div className="flex items-center justify-center p-2 py-4">
                                            {isFetchingNextPage ? <Loader size="xs" /> : <span className="text-xs text-gray-400">Scroll to load more...</span>}
                                        </div>
                                    )}
                                </PerfectScrollbar>
                            </li>
                        </div>
                    )}
                </ul>
            </Dropdown2>
        </div>
    );
}
