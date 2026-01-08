'use client';
import Dropdown from '@/components/dropdown';
import IconArchive from '@/components/icon/icon-archive';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import IconArrowForward from '@/components/icon/icon-arrow-forward';
import IconArrowLeft from '@/components/icon/icon-arrow-left';
import IconBook from '@/components/icon/icon-book';
import IconBookmark from '@/components/icon/icon-bookmark';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconChartSquare from '@/components/icon/icon-chart-square';
import IconDownload from '@/components/icon/icon-download';
import IconFile from '@/components/icon/icon-file';
import IconFolder from '@/components/icon/icon-folder';
import IconGallery from '@/components/icon/icon-gallery';
import IconHelpCircle from '@/components/icon/icon-help-circle';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import IconInfoHexagon from '@/components/icon/icon-info-hexagon';
import IconMail from '@/components/icon/icon-mail';
import IconMenu from '@/components/icon/icon-menu';
import IconMessage2 from '@/components/icon/icon-message2';
import IconOpenBook from '@/components/icon/icon-open-book';
import IconPaperclip from '@/components/icon/icon-paperclip';
import IconPlus from '@/components/icon/icon-plus';
import IconPrinter from '@/components/icon/icon-printer';
import IconRefresh from '@/components/icon/icon-refresh';
import IconRestore from '@/components/icon/icon-restore';
import IconSearch from '@/components/icon/icon-search';
import IconSend from '@/components/icon/icon-send';
import IconSettings from '@/components/icon/icon-settings';
import IconStar from '@/components/icon/icon-star';
import IconTag from '@/components/icon/icon-tag';
import IconTrash from '@/components/icon/icon-trash';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import IconTxtFile from '@/components/icon/icon-txt-file';
import IconUser from '@/components/icon/icon-user';
import IconUserPlus from '@/components/icon/icon-user-plus';
import IconUsers from '@/components/icon/icon-users';
import IconVideo from '@/components/icon/icon-video';
import IconWheel from '@/components/icon/icon-wheel';
import IconZipFile from '@/components/icon/icon-zip-file';
import { IRootState } from '@/store';
import { Disclosure } from '@headlessui/react';
import Tippy from '@tippyjs/react';
import React, { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'tippy.js/dist/tippy.css';
import 'react-quill/dist/quill.snow.css';
// import Sidebar from '@/assistly-utilities/components/Sidebar';
// import MailboxCategories from '@/assistly-utilities/components/MailboxCategories';
// import queryString from 'query-string';
// import Compose from '@/assistly-utilities/components/Compose';
// import Sidebar from '@/assistly-utilities/components/Sidebar';
import { useRouter } from 'next/navigation';
import { usePathname, useSearchParams } from 'next/navigation';
import moment from 'moment';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { mark_as_read } from '@/console-utilities/utils/URLS/BackendEndPoints';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Link from 'next/link';

const ComponentsAppsMailbox = ({ emails, mailbox, count }) => {
    const [attachments, setAttachments] = useState([]);
    const [mailPayload, setMailPayload] = useState({
        smtpConfig: {
            port: 465,
            secure: true,
            user: mailbox?.default_email,
            host: 'imap.stackmail.com',
            pass: mailbox?.password,
        },
        imapConfiguration: {
            user: mailbox?.default_email,
            password: mailbox?.password,
            host: 'imap.stackmail.com',
            port: 993,
            tls: true,
        },
        conversation: {
            id: '',
            subject: '',
        },
        email: {
            conversation_id: '',
            category_id: '',
            from_address: mailbox?.default_email,
            to_address: '',
            subject: '',
            body: '',
            is_read: false,
            in_reply_to: '',
            references: [],
        },
    });

 

    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [page, setPage] = useState(1);
    const [isShowMailMenu, setIsShowMailMenu] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [selectedTab, setSelectedTab] = useState('inbox');
    const [ids, setIds] = useState<any>([]);
    const [searchText, setSearchText] = useState<any>('');
    const [selectedMail, setSelectedMail] = useState<any>(null);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [pager] = useState<any>({
        currentPage: 1,
        totalPages: 0,
        pageSize: 10,
        startIndex: 0,
        endIndex: 0,
    });

    const refreshMails =async () => {
        await revalidate();
    };

    const selectMail = (item: any) => {
        if (item) {
            setSelectedMail(item);
        }
    };

    const setStar = (mailId: number) => {
        if (mailId) {
        }
    };

    const setImportant = (mailId: number) => {
        if (mailId) {
        }
    };

    const showTime = (item: any) => {
        const displayDt: any = new Date(item);
        const cDt: any = new Date();
        if (displayDt.toDateString() === cDt.toDateString()) {
            const hours = String(displayDt.getHours()).padStart(2, '0');
            const minutes = String(displayDt.getMinutes()).padStart(2, '0');
            return `${hours}:${minutes}`;
        } else {
            if (displayDt.getFullYear() === cDt.getFullYear()) {
                const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                return `${monthNames[displayDt.getMonth()]} ${String(displayDt.getDate()).padStart(2, '0')}`;
            } else {
                return `${String(displayDt.getMonth() + 1).padStart(2, '0')}/${String(displayDt.getDate()).padStart(2, '0')}/${displayDt.getFullYear()}`;
            }
        }
    };



    const showMessage = (msg = '', type = 'success') => {
        const toast: any = Swal.mixin({
            toast: true,
            position: 'top',
            showConfirmButton: false,
            timer: 3000,
            customClass: { container: 'toast' },
        });
        toast.fire({
            icon: type,
            title: msg,
            padding: '10px 20px',
        });
    };




    function formatSubject(subject: string) {
        const cleanedSubject = subject.replace(/(?:Re:\s*)+/gi, '').trim();
        return `Re: ${cleanedSubject}`;
    }
    

    function handleReplyMail() {
        setIsEdit(true);

        setMailPayload({
            ...mailPayload,
            email: {
                ...mailPayload.email,
                conversation_id: selectedMail.conversation_id,
                category_id: selectedMail.category_id,
                to_address: selectedMail.from_address,
                subject: formatSubject(selectedMail.subject),
                in_reply_to: selectedMail.id,
                references: selectedMail.references,
            },
        });
    }

    function handlePagenation() {
        const currentParams = new URLSearchParams(searchParams.toString());
        currentParams.set('page', String(page));
        router.push(`${pathname}?${currentParams.toString()}`);
        router.refresh();
    }

    useEffect(() => {
        handlePagenation();
    }, [page]);

    const sendMail = async (email: string, emailId: string): Promise<any> => {
        try {
            const fullUrl = `${process.env.CONSOLE_BACKEND_URL}${mark_as_read}?user_email=${email}&email_id=${emailId}`;
            const response = await axios.put(fullUrl);
            console.log(response.data);
            return response.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const mutation = useMutation<any, Error, { email: string; emailId: string }>({
        mutationFn: ({ email, emailId }) => sendMail(email, emailId),
        onSuccess: async (data) => {
            console.log('Email marked as read successfully:', data);
            await revalidate();
        },
        onError: (error) => {
            console.error('Error marking email as read:', error);
        },
    });

    const handleMarkEmailAsRead = (emailId: string) => {
        mutation.mutate({ email: mailbox.default_email, emailId });
    };

    // async function getFileSizeInMB(fileUrl: string)  {
    //     try {
    //         const response = await axios.head(fileUrl);
    //         const sizeInBytes = response.headers['content-length'] ? parseInt(response.headers['content-length'], 10) : 0;
    //         const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2);
    //         return `${sizeInMB}MB`;
    //     } catch (error) {
    //         console.error('Error fetching file size:', error.message);
    //         return '0.00';
    //     }
    // }

    function getFileIcon(filename: string): JSX.Element {
        const extension = filename.split('.').pop()?.toLowerCase();

        switch (extension) {
            case 'jpg':
            case 'jpeg':
            case 'png':
            case 'gif':
            case 'bmp':
                return <IconGallery />;
            case 'zip':
            case 'rar':
            case '7z':
                return <IconZipFile />;
            case 'folder':
                return <IconFolder />;
            case 'txt':
            case 'doc':
            case 'docx':
            case 'pdf':
                return <IconTxtFile className="h-5 w-5" />;
            default:
                return <IconTxtFile className="h-5 w-5" />;
        }
    }

    return (
        <div>
            <div className="relative flex h-full gap-5 bg-white sm:h-[calc(100vh_-_150px)] ">
                <div className={`overlay absolute z-[5] hidden h-full w-full rounded-md ${isShowMailMenu ? '!block xl:!hidden' : ''}`} onClick={() => setIsShowMailMenu(!isShowMailMenu)}></div>

                {/*  ------------------------------------------ EMAIL FOR SIDEBAR -------------------------------------------- */}

                <div
                    className={`panel dark:gray-50 absolute z-10 hidden h-full w-[250px] max-w-full flex-none space-y-3 overflow-hidden p-4 xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md ${
                        isShowMailMenu ? '!block' : ''
                    }`}
                >
                    {/* <Sidebar setIsEdit={setIsEdit} email={emails} mailPayload={mailPayload} setMailPayload={setMailPayload} count={count} /> */}

                    {/* <div className="flex h-full flex-col pb-16 border border-red-400">
                        <div className="pb-5">
                            <button className="btn btn-primary w-full" type="button" onClick={() => openMail('add', null)}>
                                New Message
                            </button>
                        </div>
                        <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                            <div className="space-y-1">
                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'inbox' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('inbox');
                                        tabChanged('inbox');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconMail className="h-5 w-5 shrink-0" />
                                        <div className="ltr:ml-3 rtl:mr-3">Inbox</div>
                                    </div>
                                    <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                        {mailList && mailList.filter((d) => d.type === 'inbox').length}
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'star' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('star');
                                        tabChanged('star');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconStar className="shrink-0" />
                                        <div className="ltr:ml-3 rtl:mr-3">Marked</div>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'sent_mail' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('sent_mail');
                                        tabChanged('sent_mail');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconSend className="shrink-0" />

                                        <div className="ltr:ml-3 rtl:mr-3">Sent</div>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'spam' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('spam');
                                        tabChanged('spam');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconInfoHexagon className="shrink-0" />
                                        <div className="ltr:ml-3 rtl:mr-3">Spam</div>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'draft' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('draft');
                                        tabChanged('draft');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconFile className="h-4.5 w-4.5" />
                                        <div className="ltr:ml-3 rtl:mr-3">Drafts</div>
                                    </div>
                                    <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                        {mailList && mailList.filter((d) => d.type === 'draft').length}
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                        !isEdit && selectedTab === 'trash' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                    }`}
                                    onClick={() => {
                                        setSelectedTab('trash');
                                        tabChanged('trash');
                                    }}
                                >
                                    <div className="flex items-center">
                                        <IconTrashLines className="shrink-0" />
                                        <div className="ltr:ml-3 rtl:mr-3">Trash</div>
                                    </div>
                                </button>

                                <Disclosure as="div">
                                    {({ open }) => (
                                        <>
                                            <Disclosure.Button className="flex h-10 w-full items-center rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary">
                                                <IconCaretDown className={`h-5 w-5 shrink-0 ${open && 'rotate-180'}`} />

                                                <div className="ltr:ml-3 rtl:mr-3">{open ? 'Less' : 'More'}</div>
                                            </Disclosure.Button>

                                            <Disclosure.Panel as="ul" unmount={false} className="mt-1 space-y-1">
                                                <li>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            !isEdit && selectedTab === 'archive' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                                        }`}
                                                        onClick={() => {
                                                            setSelectedTab('archive');
                                                            tabChanged('archive');
                                                        }}
                                                    >
                                                        <IconArchive className="shrink-0" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Archive</div>
                                                    </button>
                                                </li>
                                                <li>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            !isEdit && selectedTab === 'important' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                                        }`}
                                                        onClick={() => {
                                                            setSelectedTab('important');
                                                            tabChanged('important');
                                                        }}
                                                    >
                                                        <IconBookmark className="shrink-0" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Important</div>
                                                    </button>
                                                </li>
                                            </Disclosure.Panel>
                                        </>
                                    )}
                                </Disclosure>

                                <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>

                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary`}
                                >
                                    <div className="flex items-center">
                                        <IconVideo className="shrink-0" />
                                        <div className="ltr:ml-3 rtl:mr-3">New meeting</div>
                                    </div>
                                </button>
                                <button
                                    type="button"
                                    className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary`}
                                >
                                    <div className="flex items-center">
                                        <IconChartSquare className="shrink-0 rotate-180" />
                                        <div className="ltr:ml-3 rtl:mr-3">Join a meeting</div>
                                    </div>
                                </button>
                                <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>
                            </div>
                        </PerfectScrollbar>

                        <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                            <button
                                type="button"
                                className="group flex w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary"
                                onClick={() => setIsShowMailMenu(false)}
                            >
                                <div className="flex items-center">
                                    <IconUserPlus className="shrink-0" />
                                    <div className="ltr:ml-3 rtl:mr-3">Add Account</div>
                                </div>
                                <div className="rounded-md bg-primary-light px-2 py-1 dark:bg-[#060818]">
                                    <IconPlus />
                                </div>
                            </button>
                        </div>
                    </div> */}
                </div>

                {/* -------------------------------------- EMAIL MAINBOX ----------------------------------------------  */}
                <div className="panel h-full flex-1 overflow-x-hidden  p-0">
                    {!selectedMail && !isEdit && (
                        <div className="flex h-full flex-col">
                            <div className="flex flex-wrap-reverse items-center justify-between gap-4 p-4">
                                <div className="flex w-full items-center sm:w-auto ">
                                    <div className="ltr:mr-4 rtl:ml-4">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox"
                                            readOnly
                                            // checked={checkAllCheckbox()}
                                            value={ids}
                                            // onChange={() => {
                                            //     if (ids.length === filteredMailList.length) {
                                            //         setIds([]);
                                            //     } else {
                                            //         let checkedIds = filteredMailList.map((d: any) => {
                                            //             return d.id;
                                            //         });
                                            //         setIds([...checkedIds]);
                                            //     }
                                            // }}
                                            onClick={(event) => event.stopPropagation()}
                                        />
                                    </div>

                                    <div className="ltr:mr-4 rtl:ml-4">
                                        <Tippy content="Refresh">
                                            <button type="button" className="flex items-center hover:text-primary" onClick={() => refreshMails()}>
                                                <IconRefresh />
                                            </button>
                                        </Tippy>
                                    </div>

                                    {selectedTab !== 'trash' && (
                                        <ul className="flex grow items-center gap-4 sm:flex-none ltr:sm:mr-4 rtl:sm:ml-4">
                                            <li>
                                                <div>
                                                    <Tippy content="Archive">
                                                        <button
                                                            type="button"
                                                            className="flex items-center hover:text-primary"
                                                            // onClick={setArchive}
                                                        >
                                                            <IconArchive />
                                                        </button>
                                                    </Tippy>
                                                </div>
                                            </li>
                                            <li>
                                                <div>
                                                    <Tippy content="Spam">
                                                        <button
                                                            type="button"
                                                            className="flex items-center hover:text-primary"
                                                            // onClick={setSpam}
                                                        >
                                                            <IconInfoHexagon />
                                                        </button>
                                                    </Tippy>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="dropdown">
                                                    <Dropdown
                                                        offset={[0, 1]}
                                                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                        btnClassName="hover:text-primary flex items-center"
                                                        button={
                                                            <Tippy content="Group">
                                                                <span>
                                                                    <IconWheel />
                                                                </span>
                                                            </Tippy>
                                                        }
                                                    >
                                                        <ul className="text-sm font-medium">
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setGroup('personal')}
                                                                >
                                                                    <div className="h-2 w-2 shrink-0 rounded-full bg-primary ltr:mr-3 rtl:ml-3"></div>
                                                                    Personal
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setGroup('work')}
                                                                >
                                                                    <div className="h-2 w-2 shrink-0 rounded-full bg-warning ltr:mr-3 rtl:ml-3"></div>
                                                                    Work
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setGroup('social')}
                                                                >
                                                                    <div className="h-2 w-2 shrink-0 rounded-full bg-success ltr:mr-3 rtl:ml-3"></div>
                                                                    Social
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setGroup('private')}
                                                                >
                                                                    <div className="h-2 w-2 shrink-0 rounded-full bg-danger ltr:mr-3 rtl:ml-3"></div>
                                                                    Private
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </Dropdown>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="dropdown">
                                                    <Dropdown
                                                        offset={[0, 1]}
                                                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                        btnClassName="hover:text-primary flex items-center"
                                                        button={<IconHorizontalDots className="rotate-90 opacity-70" />}
                                                    >
                                                        <ul className="whitespace-nowrap">
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setAction('read')}
                                                                >
                                                                    <IconOpenBook className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                    Mark as Read
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    //  onClick={() => setAction('unread')}
                                                                >
                                                                    <IconBook className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                    Mark as Unread
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    type="button"
                                                                    className="w-full"
                                                                    // onClick={() => setAction('trash')}
                                                                >
                                                                    <IconTrashLines className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                    Trash
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </Dropdown>
                                                </div>
                                            </li>
                                        </ul>
                                    )}

                                    {selectedTab === 'trash' && (
                                        <ul className="flex flex-1 items-center gap-4 sm:flex-none ltr:sm:mr-3 rtl:sm:ml-4">
                                            <li>
                                                <div>
                                                    <Tippy content="Permanently Delete">
                                                        <button
                                                            type="button"
                                                            className="block hover:text-primary"
                                                            // onClick={() => setAction('delete')}
                                                        >
                                                            <IconTrash />
                                                        </button>
                                                    </Tippy>
                                                </div>
                                            </li>
                                            <li>
                                                <div>
                                                    <Tippy content="Restore">
                                                        <button
                                                            type="button"
                                                            className="block hover:text-primary"
                                                            // onClick={() => setAction('restore')}
                                                        >
                                                            <IconRestore />
                                                        </button>
                                                    </Tippy>
                                                </div>
                                            </li>
                                        </ul>
                                    )}
                                </div>

                                <div className="flex w-full items-center justify-between sm:w-auto">
                                    <div className="flex items-center ltr:mr-4 rtl:ml-4">
                                        <button type="button" className="block hover:text-primary xl:hidden ltr:mr-3 rtl:ml-3" onClick={() => setIsShowMailMenu(!isShowMailMenu)}>
                                            <IconMenu />
                                        </button>
                                        <div className="group relative">
                                            <input
                                                type="text"
                                                className="peer form-input ltr:pr-8 rtl:pl-8"
                                                placeholder="Search Mail"
                                                value={searchText}
                                                onChange={(e) => setSearchText(e.target.value)}
                                                // onKeyUp={() => searchMails()}
                                            />
                                            <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-[11px] rtl:left-[11px]">
                                                <IconSearch />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="ltr:mr-4 rtl:ml-4">
                                            <Tippy content="Settings">
                                                <button type="button" className="hover:text-primary">
                                                    <IconSettings />
                                                </button>
                                            </Tippy>
                                        </div>
                                        <div>
                                            <Tippy content="Help">
                                                <button type="button" className="hover:text-primary">
                                                    <IconHelpCircle className="h-6 w-6" />
                                                </button>
                                            </Tippy>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>

                            <div className="flex flex-col flex-wrap items-center justify-between px-4 pb-4 md:flex-row xl:w-auto">
                                {/* <MailboxCategories /> */}

                                {/* <div className="mt-4 grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-4">
                                    <button
                                        type="button"
                                        className={`btn btn-outline-primary flex ${selectedTab === 'personal' ? 'bg-primary text-white' : ''}`}
                                        onClick={() => {
                                            setSelectedTab('personal');
                                            tabChanged('personal');
                                        }}
                                    >
                                        <IconUser className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
                                        Personal
                                    </button>

                                    <button
                                        type="button"
                                        className={`btn btn-outline-warning flex ${selectedTab === 'work' ? 'bg-warning text-white' : ''}`}
                                        onClick={() => {
                                            setSelectedTab('work');
                                            tabChanged('work');
                                        }}
                                    >
                                        <IconMessage2 className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
                                        Work
                                    </button>

                                    <button
                                        type="button"
                                        className={`btn btn-outline-success flex ${selectedTab === 'social' ? 'bg-success text-white' : ''}`}
                                        onClick={() => {
                                            setSelectedTab('social');
                                            tabChanged('social');
                                        }}
                                    >
                                        <IconUsers className="ltr:mr-2 rtl:ml-2" />
                                        Social
                                    </button>

                                    <button
                                        type="button"
                                        className={`btn btn-outline-danger flex ${selectedTab === 'private' ? 'bg-danger text-white' : ''}`}
                                        onClick={() => {
                                            setSelectedTab('private');
                                            tabChanged('private');
                                        }}
                                    >
                                        <IconTag className="ltr:mr-2 rtl:ml-2" />
                                        Private
                                    </button>
                                </div> */}

                                <div className="mt-4 flex-1  md:flex-auto">
                                    <div className="flex items-center justify-center md:justify-end">
                                        <div className="ltr:mr-3 rtl:ml-3">{emails?.pagination?.starting + '-' + emails?.pagination?.ending + ' of ' + emails?.pagination?.count}</div>
                                        <button
                                            type="button"
                                            disabled={page === 1}
                                            className="rounded-md bg-[#f4f4f4] p-1 enabled:hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white-dark/20 enabled:dark:hover:bg-white-dark/30 ltr:mr-3 rtl:ml-3"
                                            onClick={() => setPage(page - 1)}
                                        >
                                            <IconCaretDown className="h-5 w-5 rotate-90 rtl:-rotate-90" />
                                        </button>
                                        <button
                                            type="button"
                                            disabled={emails?.pagination?.ending === emails?.pagination?.count}
                                            className="rounded-md bg-[#f4f4f4] p-1 enabled:hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white-dark/20 enabled:dark:hover:bg-white-dark/30"
                                            onClick={() => setPage(page + 1)}
                                        >
                                            <IconCaretDown className="h-5 w-5 -rotate-90 rtl:rotate-90" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>

                            {/* -------------------------------------- EMAIL MAINBOX ----------------------------------------------  */}
                            {emails?.data?.length ? (
                                <div className="table-responsive min-h-[400px] grow overflow-y-auto sm:min-h-[300px]">
                                    <table className="table-hover">
                                        <tbody>
                                            {/* {pagedMails.map((mail: any) => {
                                                return (
                                                    <tr key={mail.id} className="cursor-pointer" onClick={() => selectMail(mail)}>
                                                        <td>
                                                            <div className="flex items-center whitespace-nowrap">

                                                                <div className="ltr:mr-3 rtl:ml-3 border border-red-400">
                                                                    {ids.includes(mail.id)}
                                                                    <input
                                                                        type="checkbox"
                                                                        id={`chk-${mail.id}`}
                                                                        value={mail.id}
                                                                        checked={ids.length ? ids.includes(mail.id) : false}
                                                                        onChange={() => handleCheckboxChange(mail.id)}
                                                                        onClick={(event) => event.stopPropagation()}
                                                                        className="form-checkbox"
                                                                    />
                                                                </div>

                                                                <div className="ltr:mr-3 rtl:ml-3 border border-red-400">
                                                                    <Tippy content="Star">
                                                                        <button
                                                                            type="button"
                                                                            className={`flex items-center enabled:hover:text-warning disabled:opacity-60 ${mail.isStar ? 'text-warning' : ''}`}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setStar(mail.id);
                                                                            }}
                                                                            disabled={selectedTab === 'trash'}
                                                                        >
                                                                            <IconStar className={mail.isStar ? 'fill-warning' : ''} />
                                                                        </button>
                                                                    </Tippy>
                                                                </div>


                                                                <div className="ltr:mr-3 rtl:ml-3 border border-red-400">
                                                                    <Tippy content="Important">
                                                                        <button
                                                                            type="button"
                                                                            className={`flex rotate-90 items-center enabled:hover:text-primary disabled:opacity-60 ${
                                                                                mail.isImportant ? 'text-primary' : ''
                                                                            }`}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setImportant(mail.id);
                                                                            }}
                                                                            disabled={selectedTab === 'trash'}
                                                                        >
                                                                            <IconBookmark bookmark={false} className={`h-4.5 w-4.5 ${mail.isImportant && 'fill-primary'}`} />
                                                                        </button>
                                                                    </Tippy>
                                                                </div>


                                                                <div className={`whitespace-nowrap font-semibold dark:text-gray-300 border border-red-400 ${!mail.isUnread ? 'text-gray-500 dark:text-gray-500' : ''}`}>
                                                                    {mail.firstName ? mail.firstName + ' ' + mail.lastName : mail.email}
                                                                </div>



                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="line-clamp-1 min-w-[300px] overflow-hidden font-medium text-white-dark border border-red-400">
                                                                <span className={`${mail.isUnread ? 'font-semibold text-gray-800 dark:text-gray-300' : ''}`}>
                                                                    <span>{mail.title}</span> &minus;
                                                                    <span> {mail.displayDescription}</span>
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="flex items-center">
                                                                <div
                                                                    className={`h-2 w-2 rounded-full ${
                                                                        (mail.group === 'personal' && 'bg-primary') ||
                                                                        (mail.group === 'work' && 'bg-warning') ||
                                                                        (mail.group === 'social' && 'bg-success') ||
                                                                        (mail.group === 'private' && 'bg-danger')
                                                                    }`}
                                                                ></div>
                                                                {mail.attachments && (
                                                                    <div className="ltr:ml-4 rtl:mr-4">
                                                                        <IconPaperclip />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="whitespace-nowrap font-medium ltr:text-right rtl:text-left">{showTime(mail)}</td>
                                                    </tr>
                                                );
                                            })} */}

                                            {emails?.data?.map((mail: any, index: number) => {
                                                return (
                                                    <tr
                                                        key={index}
                                                        className="cursor-pointer"
                                                        onClick={() => {
                                                            selectMail(mail);
                                                            if (!mail?.is_read && mail?.direction === 'received') {
                                                                handleMarkEmailAsRead(mail.id);
                                                            }
                                                        }}
                                                    >
                                                        <td>
                                                            <div className="flex items-center whitespace-nowrap">
                                                                <div className="ltr:mr-3 rtl:ml-3">
                                                                    {ids.includes(mail.id)}
                                                                    <input
                                                                    readOnly
                                                                        type="checkbox"
                                                                        id={`chk-${mail.id}`}
                                                                        value={mail.id}
                                                                        checked={ids.length ? ids.includes(mail.id) : false}
                                                                        // onChange={() => handleCheckboxChange(mail.id)}
                                                                        onClick={(event) => event.stopPropagation()}
                                                                        className="form-checkbox"
                                                                    />
                                                                </div>

                                                                <div className="ltr:mr-3 rtl:ml-3">
                                                                    <Tippy content="Star">
                                                                        <button
                                                                            type="button"
                                                                            className={`flex items-center enabled:hover:text-warning disabled:opacity-60 ${mail.isStar ? 'text-warning' : ''}`}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setStar(mail.id);
                                                                            }}
                                                                            disabled={selectedTab === 'trash'}
                                                                        >
                                                                            <IconStar className={mail.isStar ? 'fill-warning' : ''} />
                                                                        </button>
                                                                    </Tippy>
                                                                </div>

                                                                <div className=" ltr:mr-3 rtl:ml-3">
                                                                    <Tippy content="Important">
                                                                        <button
                                                                            type="button"
                                                                            className={`flex rotate-90 items-center enabled:hover:text-primary disabled:opacity-60 ${
                                                                                mail.isImportant ? 'text-primary' : ''
                                                                            }`}
                                                                            onClick={(e) => {
                                                                                e.stopPropagation();
                                                                                setImportant(mail.id);
                                                                            }}
                                                                            disabled={selectedTab === 'trash'}
                                                                        >
                                                                            <IconBookmark bookmark={false} className={`h-4.5 w-4.5 ${mail.isImportant && 'fill-primary'}`} />
                                                                        </button>
                                                                    </Tippy>
                                                                </div>

                                                                <div
                                                                    className={`whitespace-nowrap  font-medium text-gray-400  ${
                                                                        !mail.is_read && mail?.direction === 'received' ? 'font-semibold text-gray-700' : ''
                                                                    }`}
                                                                >
                                                                    {mail?.from_address?.split('@')[1]?.split('.')[0]}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className=" min-w-[300px] overflow-hidden font-medium text-gray-400">
                                                                <span className={`${!mail.is_read && mail?.direction === 'received' ? 'font-semibold text-gray-700' : ''} flex items-center `}>
                                                                    <span>{mail?.subject}</span> &minus;
                                                                    <div dangerouslySetInnerHTML={{ __html: mail?.body }} />
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td>
                                                            <div className="flex items-center">
                                                                <div className={`h-2 w-2 rounded-full ${!mail.is_read && 'bg-primary'}`}></div>
                                                                {mail.attachments && (
                                                                    <div className="ltr:ml-4 rtl:mr-4">
                                                                        <IconPaperclip />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="whitespace-nowrap font-medium ltr:text-right rtl:text-left">{showTime(mail?.created_at)}</td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="grid h-full min-h-[300px] place-content-center text-lg font-semibold">No data available</div>
                            )}
                        </div>
                    )}

                    {/* ------------------------------------------------- MAILBOX SINGLE EMAIL VIEW ----------------------------------------- */}
                    {selectedMail && !isEdit && (
                        <div>
                            <div className="flex flex-wrap items-center justify-between p-4 ">
                                <div className="flex items-center">
                                    <button type="button" className="hover:text-primary ltr:mr-2 rtl:ml-2" onClick={() => setSelectedMail(null)}>
                                        <IconArrowLeft className="h-5 w-5 rotate-180" />
                                    </button>
                                    <h4 className="text-base font-medium md:text-lg ltr:mr-2 rtl:ml-2">{selectedMail.subject}</h4>
                                    <div className="badge bg-info hover:top-0">
                                        {selectedMail?.to_address === selectedMail?.from_address ? 'to me' : selectedMail?.direction === 'received' ? 'inbox' : 'sent'}
                                    </div>
                                </div>
                                <div>
                                    <Tippy content="Print">
                                        <button type="button">
                                            <IconPrinter />
                                        </button>
                                    </Tippy>
                                </div>
                            </div>
                            <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>
                            <div className="relative p-4">
                                <div className="flex flex-wrap">
                                    <div className="flex-shrink-0 ltr:mr-2 rtl:ml-2">
                                        {selectedMail.path ? (
                                            <img src={`/books/assets/images/${selectedMail.path}`} className="h-12 w-12 rounded-full object-cover" alt="avatar" />
                                        ) : (
                                            <div className="rounded-full border border-gray-300 p-3 dark:border-gray-800">
                                                <IconUser className="h-5 w-5" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 ltr:mr-2 rtl:ml-2">
                                        <div className="flex items-center">
                                            <div className="whitespace-nowrap text-lg ltr:mr-4 rtl:ml-4">
                                                {selectedMail.direction === 'received' ? selectedMail.from_address : selectedMail.to_address}
                                            </div>
                                            {/* {selectedMail.group && (
                                                <div className="ltr:mr-4 rtl:ml-4">
                                                    <Tippy content={selectedMail.group} className="capitalize">
                                                        <div
                                                            className={`h-2 w-2 rounded-full ${
                                                                (selectedMail.group === 'personal' && 'bg-primary') ||
                                                                (selectedMail.group === 'work' && 'bg-warning') ||
                                                                (selectedMail.group === 'social' && 'bg-success') ||
                                                                (selectedMail.group === 'private' && 'bg-danger')
                                                            }`}
                                                        ></div>
                                                    </Tippy>
                                                </div>
                                            )} */}
                                            {/* <div className="whitespace-nowrap text-white-dark">{format(new Date(selectedMail.created_at).toISOString().split('T')[0], 'en_US')}</div> */}
                                            <div className="whitespace-nowrap text-white-dark">{moment(new Date(selectedMail.created_at)).fromNow()}</div>
                                        </div>
                                        <div className="flex items-center text-white-dark">
                                            <div className="ltr:mr-1 rtl:ml-1">{selectedMail.direction === 'received' ? 'to me' : selectedMail.to_address}</div>
                                            <div className="dropdown">
                                                <Dropdown
                                                    offset={[0, 5]}
                                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                    btnClassName="hover:text-primary flex items-center"
                                                    button={<IconCaretDown className="h-5 w-5" />}
                                                >
                                                    <ul className="sm:w-56">
                                                        <li>
                                                            <div className="flex items-center px-4 py-2">
                                                                <div className="w-1/4 text-white-dark ltr:mr-2 rtl:ml-2">From:</div>
                                                                <div className="flex-1 truncate text-xs">{selectedMail.from_address}</div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="flex items-center px-4 py-2">
                                                                <div className="w-1/4 text-white-dark ltr:mr-2 rtl:ml-2">To:</div>
                                                                <div className="flex-1 truncate  text-xs">{selectedMail.to_address}</div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="flex items-center px-4 py-2">
                                                                <div className="w-1/4 text-white-dark ltr:mr-2 rtl:ml-2">Date:</div>
                                                                <div className="flex-1  text-xs">{selectedMail.created_at}</div>
                                                            </div>
                                                        </li>
                                                        <li>
                                                            <div className="flex items-center px-4 py-2">
                                                                <div className="w-1/4 text-white-dark ltr:mr-2 rtl:ml-2">Subject:</div>
                                                                <div className="flex-1  text-xs">{selectedMail.subject}</div>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </Dropdown>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-center space-x-3 rtl:space-x-reverse">
                                            <Tippy content="Star">
                                                <button
                                                    type="button"
                                                    className={`enabled:hover:text-warning disabled:opacity-60 ${selectedMail.isStar ? 'text-warning' : ''}`}
                                                    onClick={() => setStar(selectedMail.id)}
                                                    disabled={selectedTab === 'trash'}
                                                >
                                                    <IconStar className={selectedMail.isStar ? 'fill-warning' : ''} />
                                                </button>
                                            </Tippy>
                                            <Tippy content="Important">
                                                <button
                                                    type="button"
                                                    className={`enabled:hover:text-primary disabled:opacity-60 ${selectedMail.isImportant ? 'text-primary' : ''}`}
                                                    onClick={() => setImportant(selectedMail.id)}
                                                    disabled={selectedTab === 'trash'}
                                                >
                                                    <IconBookmark bookmark={false} className={`h-4.5 w-4.5 rotate-90 ${selectedMail.isImportant && 'fill-primary'}`} />
                                                </button>
                                            </Tippy>
                                            <Tippy content="Reply">
                                                <button type="button" className=" hover:text-info" onClick={handleReplyMail}>
                                                    <IconArrowBackward className="rtl:hidden" />
                                                    <IconArrowForward className="ltr:hidden" />
                                                </button>
                                            </Tippy>
                                            {/* <Tippy content="Forward">
                                                <button type="button" className="hover:text-info" onClick={() => openMail('forward', selectedMail)}>
                                                    <IconArrowBackward className="ltr:hidden" />
                                                    <IconArrowForward className="rtl:hidden" />
                                                </button>
                                            </Tippy> */}
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="prose mt-8 max-w-full prose-p:text-sm prose-img:m-0 prose-img:inline-block dark:prose-p:text-white md:prose-p:text-sm"
                                    dangerouslySetInnerHTML={{ __html: selectedMail.body }}
                                ></div>
                                <p className="mt-4">Best Regards,</p>
                                <p>{selectedMail.from_address?.split('@')[1].split('.')[0]}</p>

                                {selectedMail?.attatchments?.length > 0 && (
                                    <div className="mt-8 ">
                                        <div className="mb-4 text-base">Attachments</div>
                                        <div className="h-px border-b border-white-light dark:border-[#1b2e4b]"></div>
                                        <div className="mt-6 flex flex-wrap items-center">
                                            {selectedMail.attatchments.map((attachment: any, i: number) => {
                                                return (
                                                    <button
                                                        key={i}
                                                        type="button"
                                                        className="group relative mb-4 flex items-center rounded-md border border-white-light px-4 py-2.5 transition-all duration-300 hover:border-primary hover:text-primary dark:border-[#1b2e4b] ltr:mr-4 rtl:ml-4"
                                                    >
                                                        {getFileIcon(attachment?.filename)}

                                                        <div className="ltr:ml-3 rtl:mr-3">
                                                            <p className="text-xs font-semibold text-primary">{attachment?.filename}</p>
                                                            {/* <p className="text-[11px] text-gray-400 dark:text-gray-600">{getFileSizeInMB(attachment?.content)}</p> */}
                                                        </div>
                                                        <div className="absolute top-0 z-[5] hidden h-full w-full rounded-md bg-dark-light/40 group-hover:block ltr:left-0 rtl:right-0"></div>
                                                        <div className="btn btn-primary absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full p-1 group-hover:block">
                                                            <Link href={attachment?.content}>
                                                                <IconDownload className="h-4.5 w-4.5" />
                                                            </Link>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {/* ------------------------------------------------- MAILBOX SINGLE EMAIL VIEW ----------------------------------------- */}

                    {/* ----------------------------------------------------- SENDING A MESSAGE BOX --------------------------------- */}
                    {isEdit && (
                        // <Compose
                        //     mailPayload={mailPayload}
                        //     setMailPayload={setMailPayload}
                        //     setIsEdit={setIsEdit}
                        //     attachments={attachments}
                        //     setAttachments={setAttachments}
                        //     userMail={mailbox?.default_email}
                        // />

                        // <div className="relative border border-red-400 ">
                        //     <div className="flex items-center px-6 py-4">
                        //         <button type="button" className="block hover:text-primary xl:hidden ltr:mr-3 rtl:ml-3" onClick={() => setIsShowMailMenu(!isShowMailMenu)}>
                        //             <IconMenu />
                        //         </button>
                        //         <h4 className="text-lg font-medium text-gray-600 dark:text-gray-400">Message</h4>
                        //     </div>
                        //     <div className="h-px bg-gradient-to-l from-indigo-900/20 via-black to-indigo-900/20 opacity-[0.1] dark:via-white"></div>
                        //     <form className="grid gap-6 p-6">
                        //         <div>
                        //             <input
                        //                 id="to"
                        //                 type="text"
                        //                 className="form-input"
                        //                 placeholder="Enter To"
                        //                 defaultValue={params.to}
                        //                 onChange={(e) => {
                        //                     changeValue(e);
                        //                 }}
                        //             />
                        //         </div>

                        //         <div>
                        //             <input id="cc" type="text" className="form-input" placeholder="Enter Cc" defaultValue={params.cc} onChange={(e) => changeValue(e)} />
                        //         </div>

                        //         <div>
                        //             <input id="title" type="text" className="form-input" placeholder="Enter Subject" defaultValue={params.title} onChange={(e) => changeValue(e)} />
                        //         </div>

                        //         <div className="h-fit">
                        //             <ReactQuill
                        //                 theme="snow"
                        //                 value={params.description || ''}
                        //                 defaultValue={params.description || ''}
                        //                 onChange={(content, delta, source, editor) => {
                        //                     params.description = content;
                        //                     params.displayDescription = editor.getText();
                        //                     setParams({
                        //                         ...params,
                        //                     });
                        //                 }}
                        //                 style={{ minHeight: '200px' }}
                        //             />
                        //         </div>

                        //         <div>
                        //             <input
                        //                 type="file"
                        //                 className="form-input p-0 file:border-0 file:bg-primary/90 file:px-4 file:py-2 file:font-semibold file:text-white file:hover:bg-primary ltr:file:mr-5 rtl:file:ml-5"
                        //                 multiple
                        //                 accept="image/*,.zip,.pdf,.xls,.xlsx,.txt.doc,.docx"
                        //                 required
                        //             />
                        //         </div>
                        //         <div className="mt-8 flex items-center ltr:ml-auto rtl:mr-auto">
                        //             <button type="button" className="btn btn-outline-danger ltr:mr-3 rtl:ml-3" onClick={closeMsgPopUp}>
                        //                 Close
                        //             </button>
                        //             <button type="button" className="btn btn-success ltr:mr-3 rtl:ml-3" onClick={() => saveMail('save', null)}>
                        //                 Save
                        //             </button>
                        //             <button type="button" className="btn btn-primary" onClick={() => saveMail('send', params.id)}>
                        //                 Send
                        //             </button>
                        //         </div>
                        //     </form>
                        // </div>
                        <></>
                    )}
                    {/* ----------------------------------------------------- SENDING A MESSAGE BOX --------------------------------- */}
                </div>
            </div>
        </div>
    );
};

export default ComponentsAppsMailbox;
