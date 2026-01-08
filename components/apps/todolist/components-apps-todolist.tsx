'use client';

import { IRootState } from '@/store';
import { GetColorName } from 'hex-color-to-color-name';
import { HexColorPicker } from 'react-colorful';

import { Transition, Dialog } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import 'react-quill/dist/quill.snow.css';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { Tab } from '@headlessui/react';

import ComponentsAppsScrumBoard from '../scrumboard/ComponentsAppsScrumBoard';
import ComponentsAppsCalendar from '../calendar/components-apps-calendar';
import Dropdown2 from '../../dropdown2';
import { useForm } from 'react-hook-form';

import PopUp from '../../PopUp';
import IconClipboardText from '@/components/icon/icon-clipboard-text';
import IconListCheck from '@/components/icon/icon-list-check';
import IconThumbUp from '@/components/icon/icon-thumb-up';
import IconStar from '@/components/icon/icon-star';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import IconSquareRotated from '@/components/icon/icon-square-rotated';
import IconPlus from '@/components/icon/icon-plus';
import IconMenu from '@/components/icon/icon-menu';
import IconSearch from '@/components/icon/icon-search';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Dropdown from '@/components/dropdown';
import IconUser from '@/components/icon/icon-user';
import IconPencilPaper from '@/components/icon/icon-pencil-paper';
import IconRestore from '@/components/icon/icon-restore';
import IconX from '@/components/icon/icon-x';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';

const ComponentsAppsTodoList = () => {
    const defaultParams = {
        id: null,
        title: '',
        description: '',
        descriptionText: '',
        assignee: '',
        path: '',
        tag: '',
        priority: 'low',
    };

    const {
        register,
        handleSubmit,
        control,
        watch,
        formState: { errors },
    } = useForm();

    const [selectedTab, setSelectedTab] = useState('');
    const [isShowTaskMenu, setIsShowTaskMenu] = useState(false);
    const [addTaskModal, setAddTaskModal] = useState(false);
    const [viewTaskModal, setViewTaskModal] = useState(false);
    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const [brandColor, setBrandColor] = useState('#4361EE');
    // const [accentColor, setAccentColor] = useState('#2B78B1');
    const brandColorName = GetColorName(brandColor);

    const [modal, setModal] = useState(false);
    const [allTasks, setAllTasks] = useState([
        {
            id: 1,
            title: 'Meeting with Shaun Park at 4:50pm',
            date: 'Aug, 07 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'medium',
            assignee: 'John Smith',
            path: '',
            status: '',
        },
        {
            id: 2,
            title: 'Team meet at Starbucks',
            date: 'Aug, 06 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'low',
            assignee: 'John Smith',
            path: 'profile-15.jpeg',
            status: '',
        },
        {
            id: 3,
            title: 'Meet Lisa to discuss project details',
            date: 'Aug, 05 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'update',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-1.jpeg',
            status: 'complete',
        },
        {
            id: 4,
            title: 'Download Complete',
            date: 'Aug, 04 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: 'low',
            assignee: 'John Smith',
            path: 'profile-16.jpeg',
            status: '',
        },
        {
            id: 5,
            title: 'Conference call with Marketing Manager',
            date: 'Aug, 03 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'update',
            priority: 'high',
            assignee: 'John Smith',
            path: 'profile-5.jpeg',
            status: 'important',
        },
        {
            id: 6,
            title: 'New User Registered',
            date: 'Aug, 02 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: 'medium',
            assignee: '',
            path: '',
            status: 'important',
        },
        {
            id: 7,
            title: 'Fix issues in new project',
            date: 'Aug, 01 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-17.jpeg',
            status: '',
        },
        {
            id: 8,
            title: 'Check All functionality',
            date: 'Aug, 07 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'update',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-18.jpeg',
            status: 'important',
        },
        {
            id: 9,
            title: 'Check Repository',
            date: 'Aug, 07 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-20.jpeg',
            status: 'complete',
        },
        {
            id: 10,
            title: 'Trashed Tasks',
            date: 'Aug, 08 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-15.jpeg',
            status: 'trash',
        },
        {
            id: 11,
            title: 'Trashed Tasks 2',
            date: 'Aug, 09 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-2.jpeg',
            status: 'trash',
        },
        {
            id: 12,
            title: 'Trashed Tasks 3',
            date: 'Aug, 10 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: 'team',
            priority: 'medium',
            assignee: 'John Smith',
            path: 'profile-24.jpeg',
            status: 'trash',
        },
        {
            id: 13,
            title: 'Do something nice for someone I care about',
            date: 'Sep, 10 2022',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-25.jpeg',
            status: '',
        },
        {
            id: 14,
            title: 'Memorize the fifty states and their capitals',
            date: 'Sep, 13 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-11.jpeg',
            status: '',
        },
        {
            id: 15,
            title: 'Watch a classic movie',
            date: 'Oct, 10 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-10.jpeg',
            status: '',
        },
        {
            id: 16,
            title: 'Contribute code or a monetary donation to an open-source software project',
            date: 'Nov, 10 2017',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-12.jpeg',
            status: '',
        },
        {
            id: 17,
            title: 'Solve a Rubik`s cube',
            date: 'Nov, 15 2017',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-25.jpeg',
            status: '',
        },
        {
            id: 18,
            title: 'Bake pastries for me and neighbor',
            date: 'Mar, 19 2018',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-27.jpeg',
            status: '',
        },
        {
            id: 19,
            title: 'Go see a Broadway production',
            date: 'Oct, 2 2018',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-26.jpeg',
            status: '',
        },
        {
            id: 20,
            title: 'Write a thank you letter to an influential person in my life',
            date: 'Nov, 20 2018',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-18.jpeg',
            status: '',
        },
        {
            id: 21,
            title: 'Invite some friends over for a game night',
            date: 'Jun 6 2019',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-13.jpeg',
            status: '',
        },
        {
            id: 22,
            title: 'Have a football scrimmage with some friends',
            date: 'Sep, 13 2019',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-24.jpeg',
            status: '',
        },
        {
            id: 23,
            title: 'Text a friend I haven`t talked to in a long time',
            date: 'Oct, 10 2019',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-20.jpeg',
            status: '',
        },
        {
            id: 24,
            title: 'Organize pantry',
            date: 'Feb, 24 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-10.jpeg',
            status: '',
        },
        {
            id: 25,
            title: 'Buy a new house decoration',
            date: 'Mar, 25 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-9.jpeg',
            status: '',
        },
        {
            id: 26,
            title: 'Plan a vacation I`ve always wanted to take',
            date: 'Mar, 30 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-4.jpeg',
            status: '',
        },
        {
            id: 27,
            title: 'Clean out car',
            date: 'Apr, 3 2020',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            descriptionText:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi pulvinar feugiat consequat. Duis lacus nibh, sagittis id varius vel, aliquet non augue. Vivamus sem ante, ultrices at ex a, rhoncus ullamcorper tellus. Nunc iaculis eu ligula ac consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum mattis urna neque, eget posuere lorem tempus non. Suspendisse ac turpis dictum, convallis est ut, posuere sem. Etiam imperdiet aliquam risus, eu commodo urna vestibulum at. Suspendisse malesuada lorem eu sodales aliquam.',
            tag: '',
            priority: '',
            assignee: 'John Smith',
            path: 'profile-3.jpeg',
            status: '',
        },
    ]);

    const [filteredTasks, setFilteredTasks] = useState<any>(allTasks);
    const [pagedTasks, setPagedTasks] = useState<any>(filteredTasks);
    const [searchTask, setSearchTask] = useState<any>('');
    const [selectedTask, setSelectedTask] = useState<any>(defaultParams);
    const [isPriorityMenu] = useState<any>(null);
    const [isTagMenu] = useState<any>(null);

    const [pager] = useState<any>({
        currentPage: 1,
        totalPages: 0,
        pageSize: 10,
        startIndex: 0,
        endIndex: 0,
    });

    useEffect(() => {
        searchTasks();
    }, [selectedTab, searchTask, allTasks]);

    const changeValue = (e: any) => {
        const { value, id } = e.target;
        setParams({ ...params, [id]: value });
    };

    const searchTasks = (isResetPage = true) => {
        if (isResetPage) {
            pager.currentPage = 1;
        }
        let res;
        if (selectedTab === 'complete' || selectedTab === 'important' || selectedTab === 'trash') {
            res = allTasks.filter((d) => d.status === selectedTab);
        } else {
            res = allTasks.filter((d) => d.status !== 'trash');
        }

        if (selectedTab === 'team' || selectedTab === 'update') {
            res = res.filter((d) => d.tag === selectedTab);
        } else if (selectedTab === 'high' || selectedTab === 'medium' || selectedTab === 'low') {
            res = res.filter((d) => d.priority === selectedTab);
        }
        setFilteredTasks([...res.filter((d: any) => d.title?.toLowerCase().includes(searchTask))]);
        getPager(res.filter((d: any) => d.title?.toLowerCase().includes(searchTask)));
    };

    const getPager = (res: any) => {
        setTimeout(() => {
            if (res.length) {
                pager.totalPages = pager.pageSize < 1 ? 1 : Math.ceil(res.length / pager.pageSize);
                if (pager.currentPage > pager.totalPages) {
                    pager.currentPage = 1;
                }
                pager.startIndex = (pager.currentPage - 1) * pager.pageSize;
                pager.endIndex = Math.min(pager.startIndex + pager.pageSize - 1, res.length - 1);
                setPagedTasks(res.slice(pager.startIndex, pager.endIndex + 1));
            } else {
                setPagedTasks([]);
                pager.startIndex = -1;
                pager.endIndex = -1;
            }
        });
    };

    const setPriority = (task: any, name: string = '') => {
        let item = filteredTasks.find((d: any) => d.id === task.id);
        item.priority = name;
        searchTasks(false);
    };

    const setTag = (task: any, name: string = '') => {
        let item = filteredTasks.find((d: any) => d.id === task.id);
        item.tag = name;
        searchTasks(false);
    };

    const tabChanged = () => {
        setIsShowTaskMenu(false);
    };

    const taskComplete = (task: any = null) => {
        let item = filteredTasks.find((d: any) => d.id === task.id);
        item.status = item.status === 'complete' ? '' : 'complete';
        searchTasks(false);
    };

    const setImportant = (task: any = null) => {
        let item = filteredTasks.find((d: any) => d.id === task.id);
        item.status = item.status === 'important' ? '' : 'important';
        searchTasks(false);
    };

    const viewTask = (item: any = null) => {
        setSelectedTask(item);
        setTimeout(() => {
            setViewTaskModal(true);
        });
    };

    const addEditTask = (task: any = null) => {
        setIsShowTaskMenu(false);
        let json = JSON.parse(JSON.stringify(defaultParams));
        setParams(json);
        if (task) {
            let json1 = JSON.parse(JSON.stringify(task));
            setParams(json1);
        }
        setAddTaskModal(true);
    };

    const deleteTask = (task: any, type: string = '') => {
        if (type === 'delete') {
            task.status = 'trash';
        }
        if (type === 'deletePermanent') {
            setAllTasks(allTasks.filter((d: any) => d.id !== task.id));
        } else if (type === 'restore') {
            task.status = '';
        }
        searchTasks(false);
    };

    const saveTask = () => {
        if (!params.title) {
            showMessage('Title is required.', 'error');
            return false;
        }
        if (params.id) {
            //update task
            setAllTasks(
                allTasks.map((d: any) => {
                    if (d.id === params.id) {
                        d = params;
                    }
                    return d;
                })
            );
        } else {
            //add task
            const maxId = allTasks?.length ? allTasks.reduce((max, obj) => (obj.id > max ? obj.id : max), allTasks[0].id) : 0;
            const today = new Date();
            const dd = String(today.getDate()).padStart(2, '0');
            const mm = String(today.getMonth());
            const yyyy = today.getFullYear();
            const monthNames: any = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            let task = params;
            task.id = maxId + 1;
            task.date = monthNames[mm] + ', ' + dd + ' ' + yyyy;
            allTasks.unshift(task);
            searchTasks();
        }
        showMessage('Task has been saved successfully.');
        setAddTaskModal(false);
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

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <div>
            <div className="pb-4">
                <Tab.Group>
                    <Tab.List className="mt-3 flex flex-wrap border-b">
                        {/* Home Tab */}
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                    } -mb-[1px] flex items-center gap-2 border-transparent p-5 py-3 before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M7.50008 5H16.6667M7.50008 10H16.6667M7.50008 15H16.6667M4.16675 5V5.00833M4.16675 10V10.0083M4.16675 15V15.0083"
                                            stroke="currentColor"
                                            stroke-width="1.66667"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    Home
                                </button>
                            )}
                        </Tab>

                        {/* Profile Tab */}
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                    } -mb-[1px] flex items-center gap-2 border-transparent p-5 py-3 before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                >
                                    <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M11.6667 2.5C12.0871 2.49987 12.4921 2.65867 12.8005 2.94458C13.1088 3.23049 13.2976 3.62237 13.3292 4.04167L13.3333 4.16667V5.04583L16.3675 5.85917C16.7738 5.96791 17.1239 6.22622 17.3477 6.58231C17.5715 6.9384 17.6524 7.36593 17.5742 7.77917L17.5458 7.9L15.3892 15.95C15.2803 16.3561 15.0219 16.7061 14.6658 16.9297C14.3097 17.1533 13.8823 17.2341 13.4692 17.1558L13.3483 17.1283L12.8592 16.9975C12.5908 17.2725 12.2267 17.4558 11.8208 17.4933L11.6667 17.5H4.16667C3.74619 17.5001 3.34119 17.3413 3.03288 17.0554C2.72456 16.7695 2.5357 16.3776 2.50417 15.9583L2.5 15.8333V4.16667C2.49987 3.74619 2.65867 3.34119 2.94458 3.03288C3.23049 2.72456 3.62237 2.5357 4.04167 2.50417L4.16667 2.5H11.6667ZM11.6667 4.16667H4.16667V15.8333H11.6667V4.16667ZM13.3333 6.77167V15.3992L13.7792 15.5183L15.9367 7.46833L13.3333 6.77167Z"
                                            fill="currentColor"
                                            fillRule="evenodd"
                                        />
                                    </svg>
                                    Board
                                </button>
                            )}
                        </Tab>

                        {/* Contact Tab */}
                        <Tab as={Fragment}>
                            {({ selected }) => (
                                <button
                                    className={`${
                                        selected ? 'border-b !border-primary text-primary !outline-none' : ''
                                    } -mb-[1px] flex items-center gap-2 border-transparent p-5 py-3 before:inline-block hover:border-b hover:!border-primary hover:text-primary`}
                                >
                                    <svg height="20" width="20" fill="none" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M1.66663 10C1.66663 6.8575 1.66663 5.28583 2.64329 4.31C3.61996 3.33417 5.19079 3.33333 8.33329 3.33333H11.6666C14.8091 3.33333 16.3808 3.33333 17.3566 4.31C18.3325 5.28667 18.3333 6.8575 18.3333 10V11.6667C18.3333 14.8092 18.3333 16.3808 17.3566 17.3567C16.38 18.3325 14.8091 18.3333 11.6666 18.3333H8.33329C5.19079 18.3333 3.61913 18.3333 2.64329 17.3567C1.66746 16.38 1.66663 14.8092 1.66663 11.6667V10Z"
                                            stroke="currentColor"
                                            strokeWidth="1.25"
                                        />
                                        <path d="M5.83325 3.33333V2.08333M14.1666 3.33333V2.08333M2.08325 7.5H17.9166" stroke="currentColor" strokeLinecap="round" strokeWidth="1.25" />
                                        <path
                                            d="M15 14.1667C15 14.3877 14.9122 14.5996 14.7559 14.7559C14.5996 14.9122 14.3877 15 14.1667 15C13.9457 15 13.7337 14.9122 13.5774 14.7559C13.4211 14.5996 13.3333 14.3877 13.3333 14.1667C13.3333 13.9457 13.4211 13.7337 13.5774 13.5774C13.7337 13.4211 13.9457 13.3333 14.1667 13.3333C14.3877 13.3333 14.5996 13.4211 14.7559 13.5774C14.9122 13.7337 15 13.9457 15 14.1667ZM15 10.8333C15 11.0543 14.9122 11.2663 14.7559 11.4226C14.5996 11.5789 14.3877 11.6667 14.1667 11.6667C13.9457 11.6667 13.7337 11.5789 13.5774 11.4226C13.4211 11.2663 13.3333 11.0543 13.3333 10.8333C13.3333 10.6123 13.4211 10.4004 13.5774 10.2441C13.7337 10.0878 13.9457 10 14.1667 10C14.3877 10 14.5996 10.0878 14.7559 10.2441C14.9122 10.4004 15 10.6123 15 10.8333ZM10.8333 14.1667C10.8333 14.3877 10.7455 14.5996 10.5893 14.7559C10.433 14.9122 10.221 15 10 15C9.77899 15 9.56702 14.9122 9.41074 14.7559C9.25446 14.5996 9.16667 14.3877 9.16667 14.1667C9.16667 13.9457 9.25446 13.7337 9.41074 13.5774C9.56702 13.4211 9.77899 13.3333 10 13.3333C10.221 13.3333 10.433 13.4211 10.5893 13.5774C10.7455 13.7337 10.8333 13.9457 10.8333 14.1667ZM10.8333 10.8333C10.8333 11.0543 10.7455 11.2663 10.5893 11.4226C10.433 11.5789 10.221 11.6667 10 11.6667C9.77899 11.6667 9.56702 11.5789 9.41074 11.4226C9.25446 11.2663 9.16667 11.0543 9.16667 10.8333C9.16667 10.6123 9.25446 10.4004 9.41074 10.2441C9.56702 10.0878 9.77899 10 10 10C10.221 10 10.433 10.0878 10.5893 10.2441C10.7455 10.4004 10.8333 10.6123 10.8333 10.8333ZM6.66667 14.1667C6.66667 14.3877 6.57887 14.5996 6.42259 14.7559C6.26631 14.9122 6.05435 15 5.83333 15C5.61232 15 5.40036 14.9122 5.24408 14.7559C5.0878 14.5996 5 14.3877 5 14.1667C5 13.9457 5.0878 13.7337 5.24408 13.5774C5.40036 13.4211 5.61232 13.3333 5.83333 13.3333C6.05435 13.3333 6.26631 13.4211 6.42259 13.5774C6.57887 13.7337 6.66667 13.9457 6.66667 14.1667ZM6.66667 10.8333C6.66667 11.0543 6.57887 11.2663 6.42259 11.4226C6.26631 11.5789 6.05435 11.6667 5.83333 11.6667C5.61232 11.6667 5.40036 11.5789 5.24408 11.4226C5.0878 11.2663 5 11.0543 5 10.8333C5 10.6123 5.0878 10.4004 5.24408 10.2441C5.40036 10.0878 5.61232 10 5.83333 10C6.05435 10 6.26631 10.0878 6.42259 10.2441C6.57887 10.4004 6.66667 10.6123 6.66667 10.8333Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Calender
                                </button>
                            )}
                        </Tab>
                    </Tab.List>

                    {/* Tab Panels */}
                    <Tab.Panels></Tab.Panels>

                    <Tab.Panels>
                        <Tab.Panel>
                            <div className="active pt-5">
                                <div className="relative flex h-full gap-5 sm:h-[calc(100vh_-_150px)]">
                                    <div
                                        className={`panel absolute z-10 hidden h-full w-[240px] max-w-full flex-none space-y-4 p-4 xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md ${
                                            isShowTaskMenu && '!block'
                                        }`}
                                    >
                                        <div className="flex h-full flex-col pb-16">
                                            <div className="pb-5">
                                                <div className="flex items-center text-center">
                                                    <div className="shrink-0">
                                                        <IconClipboardText />
                                                    </div>
                                                    <h3 className="text-lg font-semibold ltr:ml-3 rtl:mr-3">Todo list</h3>
                                                </div>
                                            </div>
                                            <div className="mb-5 h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                                            <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                                                <div className="space-y-1">
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === '' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconListCheck className="h-4.5 w-4.5 shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Inbox</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status !== 'trash').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'complete' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('complete');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconThumbUp className="h-5 w-5 shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Done</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status === 'complete').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'important' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('important');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconStar className="shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Important</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status === 'important').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'trash' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('trash');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconTrashLines className="shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Trash</div>
                                                        </div>
                                                    </button>
                                                    <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                                                    <div className="px-1 py-3 text-white-dark">Tags</div>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-success duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'team' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('team');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-success" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Team</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-warning duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'low' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('low');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-warning" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Low</div>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-primary duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'medium' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('medium');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-primary" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Medium</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-danger duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'high' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('high');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-danger" />
                                                        <div className="ltr:ml-3 rtl:mr-3">High</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-info duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'update' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('update');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-info" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Update</div>
                                                    </button>
                                                </div>
                                            </PerfectScrollbar>
                                            <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                                                <button className="btn btn-primary w-full" type="button" onClick={() => addEditTask()}>
                                                    <IconPlus className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                    Add New Task
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className={`overlay absolute z-[5] hidden h-full w-full rounded-md bg-black/60 ${isShowTaskMenu && '!block xl:!hidden'}`}
                                        onClick={() => setIsShowTaskMenu(!isShowTaskMenu)}
                                    ></div>
                                    <div className="panel h-full flex-1 overflow-auto p-0">
                                        <div className="flex h-full flex-col">
                                            <div className="flex w-full flex-col gap-4 p-4 sm:flex-row sm:items-center">
                                                <div className="flex items-center ltr:mr-3 rtl:ml-3">
                                                    <button type="button" className="block hover:text-primary xl:hidden ltr:mr-3 rtl:ml-3" onClick={() => setIsShowTaskMenu(!isShowTaskMenu)}>
                                                        <IconMenu />
                                                    </button>
                                                    <div className="group relative flex-1">
                                                        <input
                                                            type="text"
                                                            className="peer form-input ltr:!pr-10 rtl:!pl-10"
                                                            placeholder="Search Task..."
                                                            value={searchTask}
                                                            onChange={(e) => setSearchTask(e.target.value)}
                                                            onKeyUp={() => searchTasks()}
                                                        />
                                                        <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-[11px] rtl:left-[11px]">
                                                            <IconSearch />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-1 items-center justify-center sm:flex-auto sm:justify-end">
                                                    <p className="ltr:mr-3 rtl:ml-3">{pager.startIndex + 1 + '-' + (pager.endIndex + 1) + ' of ' + filteredTasks.length}</p>
                                                    <button
                                                        type="button"
                                                        disabled={pager.currentPage === 1}
                                                        className="rounded-md bg-[#f4f4f4] p-1 enabled:hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white-dark/20 enabled:dark:hover:bg-white-dark/30 ltr:mr-3 rtl:ml-3"
                                                        onClick={() => {
                                                            pager.currentPage--;
                                                            searchTasks(false);
                                                        }}
                                                    >
                                                        <IconCaretDown className="h-5 w-5 rotate-90 rtl:-rotate-90" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={pager.currentPage === pager.totalPages}
                                                        className="rounded-md bg-[#f4f4f4] p-1 enabled:hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white-dark/20 enabled:dark:hover:bg-white-dark/30"
                                                        onClick={() => {
                                                            pager.currentPage++;
                                                            searchTasks(false);
                                                        }}
                                                    >
                                                        <IconCaretDown className="h-5 w-5 -rotate-90 rtl:rotate-90" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>

                                            {pagedTasks.length ? (
                                                <div className="table-responsive min-h-[400px] grow overflow-y-auto sm:min-h-[300px]">
                                                    <table className="table-hover">
                                                        <tbody>
                                                            {pagedTasks.map((task: any) => {
                                                                return (
                                                                    <tr className={`group cursor-pointer ${task.status === 'complete' ? 'bg-white-light/30 dark:bg-[#1a2941] ' : ''}`} key={task.id}>
                                                                        <td className="w-1">
                                                                            <input
                                                                                type="checkbox"
                                                                                id={`chk-${task.id}`}
                                                                                className="form-checkbox"
                                                                                disabled={selectedTab === 'trash'}
                                                                                onClick={() => taskComplete(task)}
                                                                                defaultChecked={task.status === 'complete'}
                                                                            />
                                                                        </td>
                                                                        <td>
                                                                            <div onClick={() => viewTask(task)}>
                                                                                <div
                                                                                    className={`whitespace-nowrap text-base font-semibold group-hover:text-primary ${
                                                                                        task.status === 'complete' ? 'line-through' : ''
                                                                                    }`}
                                                                                >
                                                                                    {task.title}
                                                                                </div>
                                                                                <div
                                                                                    className={`line-clamp-1 min-w-[300px] overflow-hidden text-white-dark ${
                                                                                        task.status === 'complete' ? 'line-through' : ''
                                                                                    }`}
                                                                                >
                                                                                    {task.descriptionText}
                                                                                </div>
                                                                            </div>
                                                                        </td>
                                                                        <td className="w-1">
                                                                            <div className="flex items-center space-x-2 ltr:justify-end rtl:justify-start rtl:space-x-reverse">
                                                                                {task.priority && (
                                                                                    <div className="dropdown">
                                                                                        <Dropdown
                                                                                            offset={[0, 5]}
                                                                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                                                            btnClassName="align-middle"
                                                                                            button={
                                                                                                <span
                                                                                                    className={`badge rounded-full capitalize hover:top-0 hover:text-white ${
                                                                                                        task.priority === 'medium'
                                                                                                            ? 'badge-outline-primary hover:bg-primary'
                                                                                                            : task.priority === 'low'
                                                                                                            ? 'badge-outline-warning hover:bg-warning'
                                                                                                            : task.priority === 'high'
                                                                                                            ? 'badge-outline-danger hover:bg-danger'
                                                                                                            : task.priority === 'medium' && isPriorityMenu === task.id
                                                                                                            ? 'bg-primary text-white'
                                                                                                            : task.priority === 'low' && isPriorityMenu === task.id
                                                                                                            ? 'bg-warning text-white'
                                                                                                            : task.priority === 'high' && isPriorityMenu === task.id
                                                                                                            ? 'bg-danger text-white'
                                                                                                            : ''
                                                                                                    }`}
                                                                                                >
                                                                                                    {task.priority}
                                                                                                </span>
                                                                                            }
                                                                                        >
                                                                                            <ul className="text-medium text-sm">
                                                                                                <li>
                                                                                                    <button
                                                                                                        type="button"
                                                                                                        className="text-danger ltr:text-left rtl:text-right"
                                                                                                        onClick={() => setPriority(task, 'high')}
                                                                                                    >
                                                                                                        High
                                                                                                    </button>
                                                                                                </li>
                                                                                                <li>
                                                                                                    <button
                                                                                                        type="button"
                                                                                                        className="text-primary ltr:text-left rtl:text-right"
                                                                                                        onClick={() => setPriority(task, 'medium')}
                                                                                                    >
                                                                                                        Medium
                                                                                                    </button>
                                                                                                </li>
                                                                                                <li>
                                                                                                    <button
                                                                                                        type="button"
                                                                                                        className="text-warning ltr:text-left rtl:text-right"
                                                                                                        onClick={() => setPriority(task, 'low')}
                                                                                                    >
                                                                                                        Low
                                                                                                    </button>
                                                                                                </li>
                                                                                            </ul>
                                                                                        </Dropdown>
                                                                                    </div>
                                                                                )}

                                                                                {task.tag && (
                                                                                    <div className="dropdown">
                                                                                        <Dropdown
                                                                                            offset={[0, 5]}
                                                                                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                                                            btnClassName="align-middle"
                                                                                            button={
                                                                                                <span
                                                                                                    className={`badge rounded-full capitalize hover:top-0 hover:text-white ${
                                                                                                        task.tag === 'team'
                                                                                                            ? 'badge-outline-success hover:bg-success'
                                                                                                            : task.tag === 'update'
                                                                                                            ? 'badge-outline-info hover:bg-info'
                                                                                                            : task.tag === 'team' && isTagMenu === task.id
                                                                                                            ? 'bg-success text-white '
                                                                                                            : task.tag === 'update' && isTagMenu === task.id
                                                                                                            ? 'bg-info text-white '
                                                                                                            : ''
                                                                                                    }`}
                                                                                                >
                                                                                                    {task.tag}
                                                                                                </span>
                                                                                            }
                                                                                        >
                                                                                            <ul className="text-medium text-sm">
                                                                                                <li>
                                                                                                    <button type="button" className="text-success" onClick={() => setTag(task, 'team')}>
                                                                                                        Team
                                                                                                    </button>
                                                                                                </li>
                                                                                                <li>
                                                                                                    <button type="button" className="text-info" onClick={() => setTag(task, 'update')}>
                                                                                                        Update
                                                                                                    </button>
                                                                                                </li>
                                                                                                <li>
                                                                                                    <button type="button" onClick={() => setTag(task, '')}>
                                                                                                        None
                                                                                                    </button>
                                                                                                </li>
                                                                                            </ul>
                                                                                        </Dropdown>
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        </td>
                                                                        <td className="w-1">
                                                                            <p className={`whitespace-nowrap font-medium text-white-dark ${task.status === 'complete' ? 'line-through' : ''}`}>
                                                                                {task.date}
                                                                            </p>
                                                                        </td>
                                                                        <td className="w-1">
                                                                            <div className="flex w-max items-center justify-between">
                                                                                <div className="flex-shrink-0 ltr:mr-2.5 rtl:ml-2.5">
                                                                                    {task.path && (
                                                                                        <div>
                                                                                            <img src={`/assets/images/${task.path}`} className="h-8 w-8 rounded-full object-cover" alt="avatar" />
                                                                                        </div>
                                                                                    )}
                                                                                    {!task.path && task.assignee ? (
                                                                                        <div className="grid h-8 w-8 place-content-center rounded-full bg-primary text-sm font-semibold text-white">
                                                                                            {task.assignee.charAt(0) + '' + task.assignee.charAt(task.assignee.indexOf(' ') + 1)}
                                                                                        </div>
                                                                                    ) : (
                                                                                        ''
                                                                                    )}
                                                                                    {!task.path && !task.assignee ? (
                                                                                        <div className="grid h-8 w-8 place-content-center rounded-full border border-gray-300 dark:border-gray-800">
                                                                                            <IconUser className="h-4.5 w-4.5" />
                                                                                        </div>
                                                                                    ) : (
                                                                                        ''
                                                                                    )}
                                                                                </div>
                                                                                <div className="dropdown">
                                                                                    <Dropdown
                                                                                        offset={[0, 5]}
                                                                                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                                                                        btnClassName="align-middle"
                                                                                        button={<IconHorizontalDots className="rotate-90 opacity-70" />}
                                                                                    >
                                                                                        <ul className="whitespace-nowrap">
                                                                                            {selectedTab !== 'trash' && (
                                                                                                <>
                                                                                                    <li>
                                                                                                        <button type="button" onClick={() => addEditTask(task)}>
                                                                                                            <IconPencilPaper className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                                                            Edit
                                                                                                        </button>
                                                                                                    </li>
                                                                                                    <li>
                                                                                                        <button type="button" onClick={() => deleteTask(task, 'delete')}>
                                                                                                            <IconTrashLines className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                                                            Delete
                                                                                                        </button>
                                                                                                    </li>
                                                                                                    <li>
                                                                                                        <button type="button" onClick={() => setImportant(task)}>
                                                                                                            <IconStar className="h-4.5 w-4.5 shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                                                            <span>{task.status === 'important' ? 'Not Important' : 'Important'}</span>
                                                                                                        </button>
                                                                                                    </li>
                                                                                                </>
                                                                                            )}
                                                                                            {selectedTab === 'trash' && (
                                                                                                <>
                                                                                                    <li>
                                                                                                        <button type="button" onClick={() => deleteTask(task, 'deletePermanent')}>
                                                                                                            <IconTrashLines className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                                                            Permanent Delete
                                                                                                        </button>
                                                                                                    </li>
                                                                                                    <li>
                                                                                                        <button type="button" onClick={() => deleteTask(task, 'restore')}>
                                                                                                            <IconRestore className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                                                                            Restore Task
                                                                                                        </button>
                                                                                                    </li>
                                                                                                </>
                                                                                            )}
                                                                                        </ul>
                                                                                    </Dropdown>
                                                                                </div>
                                                                            </div>
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            ) : (
                                                <div className="flex h-full min-h-[400px] items-center justify-center text-lg font-semibold sm:min-h-[300px]">No data available</div>
                                            )}
                                        </div>
                                    </div>

                                    <Transition appear show={addTaskModal} as={Fragment}>
                                        <Dialog as="div" open={addTaskModal} onClose={() => setAddTaskModal(false)} className="relative z-50">
                                            <Transition.Child
                                                as={Fragment}
                                                enter="ease-out duration-300"
                                                enterFrom="opacity-0"
                                                enterTo="opacity-100"
                                                leave="ease-in duration-200"
                                                leaveFrom="opacity-100"
                                                leaveTo="opacity-0"
                                            >
                                                <div className="fixed inset-0 bg-[black]/60" />
                                            </Transition.Child>

                                            <div className="fixed inset-0 overflow-y-auto">
                                                <div className="flex min-h-full items-center justify-center px-4 py-8">
                                                    <Transition.Child
                                                        as={Fragment}
                                                        enter="ease-out duration-300"
                                                        enterFrom="opacity-0 scale-95"
                                                        enterTo="opacity-100 scale-100"
                                                        leave="ease-in duration-200"
                                                        leaveFrom="opacity-100 scale-100"
                                                        leaveTo="opacity-0 scale-95"
                                                    >
                                                        <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                            <button
                                                                type="button"
                                                                onClick={() => setAddTaskModal(false)}
                                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                            >
                                                                <IconX />
                                                            </button>
                                                            <div className="bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                                {params.id ? 'Edit Task' : 'Add Task'}
                                                            </div>
                                                            <div className="p-5">
                                                                <form>
                                                                    <div className="mb-5">
                                                                        <label htmlFor="title">Title</label>
                                                                        <input
                                                                            id="title"
                                                                            type="text"
                                                                            placeholder="Enter Task Title"
                                                                            className="form-input"
                                                                            value={params.title}
                                                                            onChange={(e) => changeValue(e)}
                                                                        />
                                                                    </div>
                                                                    <div className="mb-5">
                                                                        <label htmlFor="assignee">Assignee</label>
                                                                        <select id="assignee" className="form-select" value={params.assignee} onChange={(e) => changeValue(e)}>
                                                                            <option value="">Select Assignee</option>
                                                                            <option value="John Smith">John Smith</option>
                                                                            <option value="Kia Vega">Kia Vega</option>
                                                                            <option value="Sandy Doe">Sandy Doe</option>
                                                                            <option value="Jane Foster">Jane Foster</option>
                                                                            <option value="Donna Frank">Donna Frank</option>
                                                                        </select>
                                                                    </div>
                                                                    <div className="mb-5 flex justify-between gap-4">
                                                                        <div className="flex-1">
                                                                            <label htmlFor="tag">Tag</label>
                                                                            <select id="tag" className="form-select" value={params.tag} onChange={(e) => changeValue(e)}>
                                                                                <option value="">Select Tag</option>
                                                                                <option value="team">Team</option>
                                                                                <option value="update">Update</option>
                                                                            </select>
                                                                        </div>
                                                                        <div className="flex-1">
                                                                            <label htmlFor="priority">Priority</label>
                                                                            <select id="priority" className="form-select" value={params.priority} onChange={(e) => changeValue(e)}>
                                                                                <option value="">Select Priority</option>
                                                                                <option value="low">Low</option>
                                                                                <option value="medium">Medium</option>
                                                                                <option value="high">High</option>
                                                                            </select>
                                                                        </div>
                                                                    </div>
                                                                    <div className="mb-5">
                                                                        <label>Description</label>
                                                                        <ReactQuill
                                                                            theme="snow"
                                                                            value={params.description}
                                                                            defaultValue={params.description}
                                                                            onChange={(content, delta, source, editor) => {
                                                                                params.description = content;
                                                                                params.descriptionText = editor.getText();
                                                                                setParams({
                                                                                    ...params,
                                                                                });
                                                                            }}
                                                                            style={{ minHeight: '200px' }}
                                                                        />
                                                                    </div>
                                                                    <div className="mt-8 flex items-center justify-end ltr:text-right rtl:text-left">
                                                                        <button type="button" className="btn btn-outline-danger" onClick={() => setAddTaskModal(false)}>
                                                                            Cancel
                                                                        </button>
                                                                        <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={() => saveTask()}>
                                                                            {params.id ? 'Update' : 'Add'}
                                                                        </button>
                                                                    </div>
                                                                </form>
                                                            </div>
                                                        </Dialog.Panel>
                                                    </Transition.Child>
                                                </div>
                                            </div>
                                        </Dialog>
                                    </Transition>

                                    <Transition appear show={viewTaskModal} as={Fragment}>
                                        <Dialog as="div" open={viewTaskModal} onClose={() => setViewTaskModal(false)} className="relative z-50">
                                            <Transition.Child
                                                as={Fragment}
                                                enter="ease-out duration-300"
                                                enterFrom="opacity-0"
                                                enterTo="opacity-100"
                                                leave="ease-in duration-200"
                                                leaveFrom="opacity-100"
                                                leaveTo="opacity-0"
                                            >
                                                <div className="fixed inset-0 bg-[black]/60" />
                                            </Transition.Child>

                                            <div className="fixed inset-0 overflow-y-auto">
                                                <div className="flex min-h-full items-center justify-center px-4 py-8">
                                                    <Transition.Child
                                                        as={Fragment}
                                                        enter="ease-out duration-300"
                                                        enterFrom="opacity-0 scale-95"
                                                        enterTo="opacity-100 scale-100"
                                                        leave="ease-in duration-200"
                                                        leaveFrom="opacity-100 scale-100"
                                                        leaveTo="opacity-0 scale-95"
                                                    >
                                                        <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                                            <button
                                                                type="button"
                                                                onClick={() => setViewTaskModal(false)}
                                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                                            >
                                                                <IconX />
                                                            </button>
                                                            <div className="flex flex-wrap items-center gap-2 bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                                                <div>{selectedTask.title}</div>
                                                                {selectedTask.priority && (
                                                                    <div
                                                                        className={`badge rounded-3xl capitalize ${
                                                                            selectedTask.priority === 'medium'
                                                                                ? 'badge-outline-primary'
                                                                                : selectedTask.priority === 'low'
                                                                                ? 'badge-outline-warning '
                                                                                : selectedTask.priority === 'high'
                                                                                ? 'badge-outline-danger '
                                                                                : ''
                                                                        }`}
                                                                    >
                                                                        {selectedTask.priority}
                                                                    </div>
                                                                )}
                                                                {selectedTask.tag && (
                                                                    <div
                                                                        className={`badge rounded-3xl capitalize ${
                                                                            selectedTask.tag === 'team' ? 'badge-outline-success' : selectedTask.tag === 'update' ? 'badge-outline-info ' : ''
                                                                        }`}
                                                                    >
                                                                        {selectedTask.tag}
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <div className="p-5">
                                                                <div
                                                                    className="prose text-base"
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: selectedTask.description,
                                                                    }}
                                                                ></div>
                                                                <div className="mt-8 flex items-center justify-end">
                                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setViewTaskModal(false)}>
                                                                        Close
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </Dialog.Panel>
                                                    </Transition.Child>
                                                </div>
                                            </div>
                                        </Dialog>
                                    </Transition>
                                </div>
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="active pt-5">
                                <div className="relative flex h-full gap-5 sm:h-[calc(100vh_-_150px)]">
                                    <div
                                        className={`panel absolute z-10 hidden h-full w-[240px] max-w-full flex-none space-y-4 p-4 xl:relative xl:block xl:h-auto ltr:rounded-r-none ltr:xl:rounded-r-md rtl:rounded-l-none rtl:xl:rounded-l-md ${
                                            isShowTaskMenu && '!block'
                                        }`}
                                    >
                                        <div className="flex h-full flex-col pb-16">
                                            <div className="pb-5">
                                                <div className="flex items-center text-center">
                                                    <div className="shrink-0">
                                                        <IconClipboardText />
                                                    </div>
                                                    <h3 className="text-lg font-semibold ltr:ml-3 rtl:mr-3">Todo list</h3>
                                                </div>
                                            </div>
                                            <div className="mb-5 h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                                            <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
                                                <div className="space-y-1">
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === '' ? 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary' : ''
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconListCheck className="h-4.5 w-4.5 shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Inbox</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status !== 'trash').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'complete' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('complete');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconThumbUp className="h-5 w-5 shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Done</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status === 'complete').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'important' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('important');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconStar className="shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Important</div>
                                                        </div>
                                                        <div className="whitespace-nowrap rounded-md bg-primary-light px-2 py-0.5 font-semibold dark:bg-[#060818]">
                                                            {allTasks && allTasks.filter((d) => d.status === 'important').length}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center justify-between rounded-md p-2 font-medium hover:bg-white-dark/10 hover:text-primary dark:hover:bg-[#181F32] dark:hover:text-primary ${
                                                            selectedTab === 'trash' && 'bg-gray-100 text-primary dark:bg-[#181F32] dark:text-primary'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('trash');
                                                        }}
                                                    >
                                                        <div className="flex items-center">
                                                            <IconTrashLines className="shrink-0" />
                                                            <div className="ltr:ml-3 rtl:mr-3">Trash</div>
                                                        </div>
                                                    </button>
                                                    <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                                                    <div className="px-1 py-3 text-white-dark">Tags</div>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-success duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'team' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('team');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-success" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Team</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-warning duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'low' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('low');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-warning" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Low</div>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-primary duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'medium' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('medium');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-primary" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Medium</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-danger duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'high' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('high');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-danger" />
                                                        <div className="ltr:ml-3 rtl:mr-3">High</div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`flex h-10 w-full items-center rounded-md p-1 font-medium text-info duration-300 hover:bg-white-dark/10 dark:hover:bg-[#181F32] ltr:hover:pl-3 rtl:hover:pr-3 ${
                                                            selectedTab === 'update' && 'bg-gray-100 dark:bg-[#181F32] ltr:pl-3 rtl:pr-3'
                                                        }`}
                                                        onClick={() => {
                                                            tabChanged();
                                                            setSelectedTab('update');
                                                        }}
                                                    >
                                                        <IconSquareRotated className="shrink-0 fill-info" />
                                                        <div className="ltr:ml-3 rtl:mr-3">Update</div>
                                                    </button>
                                                </div>
                                            </PerfectScrollbar>
                                            <div className="absolute bottom-0 w-full p-4 ltr:left-0 rtl:right-0">
                                                <button className="btn btn-primary w-full" type="button" onClick={() => addEditTask()}>
                                                    <IconPlus className="shrink-0 ltr:mr-2 rtl:ml-2" />
                                                    Add New Task
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <ComponentsAppsScrumBoard modal={modal} setModal={setModal} />

                                    <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[400px]">
                                        <div className="p-4">
                                            <input placeholder="Status name" className="form-input mt-5" />

                                            <div className="btn btn-primary mt-4 w-fit">Save</div>

                                            <p className="mt-5 text-[16px] md:text-[18px]">Brand Color</p>
                                            <div className="mt-2 flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    style={{
                                                        backgroundColor: brandColor,
                                                    }}
                                                    className={`flex w-fit items-center gap-1 whitespace-nowrap rounded-md p-1 px-3 text-white`}
                                                >
                                                    <svg height="21" width="20" fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M10.01 17.2712C6.24996 17.2712 3.20996 14.2312 3.20996 10.4712C3.20996 6.7112 6.24996 3.6712 10.01 3.6712C13.77 3.6712 16.81 6.7112 16.81 10.4712C16.81 14.2312 13.77 17.2712 10.01 17.2712ZM10.01 4.4712C6.68996 4.4712 4.00996 7.1512 4.00996 10.4712C4.00996 13.7912 6.68996 16.4712 10.01 16.4712C13.33 16.4712 16.01 13.7912 16.01 10.4712C16.01 7.1512 13.33 4.4712 10.01 4.4712Z"
                                                            fill="currentColor"
                                                        />
                                                        <path d="M9.20998 13.4312L5.72998 9.9512L6.28998 9.3912L9.20998 12.3112L13.73 7.7912L14.29 8.3512L9.20998 13.4312Z" fill="currentColor" />
                                                    </svg>
                                                    {brandColorName}
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={watch('branding.brand_color')}
                                                    onClick={() => {
                                                        setBrandColor('#EC563C');
                                                    }}
                                                    className="w-fit rounded-md bg-[#EC563C] px-6 py-4"
                                                />
                                                <button
                                                    type="button"
                                                    disabled={watch('branding.brand_color')}
                                                    onClick={() => {
                                                        setBrandColor('#F6D65B');
                                                    }}
                                                    className="w-fit rounded-md bg-[#F6D65B] px-6 py-4"
                                                />
                                                <button
                                                    type="button"
                                                    disabled={watch('branding.brand_color')}
                                                    onClick={() => {
                                                        setBrandColor('#3EAEA3');
                                                    }}
                                                    className="w-fit rounded-md bg-[#3EAEA3] px-6 py-4"
                                                />
                                                <Dropdown2
                                                    button={
                                                        <button type="button" disabled={watch('branding.brand_color')} className="w-fit rounded-md bg-[#3EAEA3] p-1.5">
                                                            <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                                                                <g clipPath="url(#clip0_83_3543)">
                                                                    <path
                                                                        d="M18.6713 6.55453C18.9365 6.29664 19.1483 5.98904 19.2947 5.64928C19.441 5.30952 19.519 4.94426 19.5241 4.57437C19.5293 4.20447 19.4615 3.83718 19.3247 3.49347C19.1879 3.14977 18.9848 2.83637 18.7268 2.57119C18.1923 2.06224 17.479 1.78395 16.741 1.79642C16.003 1.8089 15.2995 2.11113 14.7824 2.63786L11.8824 5.49897C11.6608 5.71881 11.3612 5.84217 11.0491 5.84217C10.7369 5.84217 10.4374 5.71881 10.2157 5.49897L9.84351 5.12675L9.07129 5.92675L15.3824 12.2379L16.1713 11.449L15.7991 11.0767C15.5792 10.8551 15.4559 10.5556 15.4559 10.2434C15.4559 9.93124 15.5792 9.63172 15.7991 9.41008L18.6713 6.55453ZM15.0268 8.63786C14.7326 8.9315 14.525 9.30058 14.4268 9.70453L11.6046 6.8823C12.0086 6.78416 12.3776 6.57655 12.6713 6.2823L15.538 3.41008C15.852 3.08402 16.2822 2.89523 16.7349 2.88483C17.1875 2.87442 17.6259 3.04324 17.9546 3.35453C18.2659 3.68327 18.4347 4.12168 18.4243 4.5743C18.4139 5.02692 18.2251 5.4571 17.8991 5.77119L15.0268 8.63786Z"
                                                                        fill="white"
                                                                    />
                                                                    <path
                                                                        d="M4.39321 18.4767C4.18472 18.6852 3.90195 18.8024 3.6071 18.8024C3.31225 18.8024 3.02948 18.6852 2.82099 18.4767C2.6125 18.2682 2.49537 17.9855 2.49537 17.6906C2.49537 17.3958 2.6125 17.113 2.82099 16.9045L10.6599 9.06562L9.87099 8.28229L2.0321 16.1212C1.68589 16.463 1.46144 16.909 1.39319 17.3908C1.32495 17.8725 1.41669 18.3633 1.65432 18.7878L0.832097 19.6101C0.777465 19.662 0.733963 19.7244 0.704236 19.7937C0.674509 19.8629 0.65918 19.9375 0.65918 20.0128C0.65918 20.0882 0.674509 20.1628 0.704236 20.232C0.733963 20.3013 0.777465 20.3637 0.832097 20.4156C0.883743 20.4677 0.945188 20.509 1.01289 20.5372C1.08059 20.5654 1.1532 20.58 1.22654 20.58C1.29988 20.58 1.3725 20.5654 1.4402 20.5372C1.50789 20.509 1.56934 20.4677 1.62099 20.4156L2.41543 19.6156C2.76341 19.8337 3.16586 19.9493 3.57654 19.949C3.87402 19.9488 4.16854 19.8899 4.44314 19.7755C4.71773 19.661 4.96699 19.4934 5.17654 19.2823L13.0154 11.4212L12.2321 10.6378L4.39321 18.4767Z"
                                                                        fill="white"
                                                                    />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_83_3543">
                                                                        <rect height="20" width="20" fill="white" transform="translate(0.337891 0.971191)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                        </button>
                                                    }
                                                    placement={'top'}
                                                >
                                                    <HexColorPicker color={brandColor} onChange={setBrandColor} />
                                                </Dropdown2>
                                            </div>
                                        </div>
                                    </PopUp>
                                </div>
                            </div>
                        </Tab.Panel>
                        <Tab.Panel>
                            <div className="pt-5">
                                <ComponentsAppsCalendar />
                            </div>
                        </Tab.Panel>
                    </Tab.Panels>
                </Tab.Group>
            </div>
        </div>
    );
};

export default ComponentsAppsTodoList;
