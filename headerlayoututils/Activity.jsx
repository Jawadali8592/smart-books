
import { RecentSvg, RecentSvgwhite } from '@/components/GlobalSvg';
import Link from 'next/link';
import React from 'react';
import Dropdown2 from '@/components/dropdown2';
import Image from 'next/image';
import { ImageResponse } from 'next/server';

export default function Activity() {
   

   

    // Sample activity data
    const activities = [
        {
            profile:"/books/images/activityprof1.webp",
            id: 1,
            user: 'Kato F. Tucker',
            time: 'Today, 5h ago',
            action: 'Commented on',
            project: 'Project',
            content: 'Lorem Ipsum is simply dummy text of the...',
        },
        {profile:"/books/images/activityprof2.webp",
            id: 2,
            user: 'Hedwig F. Nguyen',
            time: 'Yesterday, 05:25PM',
            action: 'Added a file to',
            project: 'Kiloo Project',
            content: 'Design System.Fig',
            additionalFiles: 2,
            fileIcon: '/books/images/fig.webp', // Path to your Figma icon image
            fileSize: '18M',
        },
        {profile:"/books/images/activityprof1.webp",
            id: 3,
            user: 'Kato F. Tucker',
            time: 'Yesterday, 06:00PM',
            action: 'Commented on',
            project: 'Project',
            content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
        },
    ];



    const colorMapping = {
        1: '#2D2D63', // Example color for id 1
        2: '#E4B843', // Example color for id 2
        3: '#2673DD', // Example color for id 3
        // Add more as needed
      };
    


    return (
        <Dropdown2
            button={
                <button  className="hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 xl:block">
                    <div className="cursor-pointer dark:hidden">{RecentSvg}</div>
                    <div className="hidden cursor-pointer dark:block">{RecentSvgwhite}</div>
                </button>
            }
        >
            <div className="mt-2  w-80 rounded-md bg-white p-4 shadow-lg">
                <h3 className="mb-4 text-[18px] font-semibold">Activities</h3>
                <div className="space-y-4 mt-2">
                    {activities.map((activity,index) => (
                        <div key={activity.id} className="flex items-start space-x-3 ">
                           
                           

                            <div className="h-10 w-10 rounded-full bg-gray-200">
                                
                                <Image className='' src={activity.profile} width={40} height={40}/>
                                </div>
                            <div className="flex-1">
                                <div className="">
                                    <div className='font-bold'>{activity.user}</div>
                                    <div className='text-[12px] font-medium text-[#888EA8]'>{activity.time}</div>
                                </div>
                                <div className="flex items-center gap-1 mt-1">
                                   <div className='font-semibold text-[#888EA8]'> {activity.action}</div> 
                                    <div className='font-semibold text-[#2D2D63]'
                                     style={{ color: colorMapping[activity.id] || '#000' }} // Apply color based on id
                                    >{activity.project}</div>
                                </div>
                                {!activity.fileIcon && <div className="mt-3 rounded-md bg-gray-100 p-3 text-gray-600">{activity.content}</div>}
                                {activity.fileIcon && (
                                    <div className="mt-4 flex  items-center space-x-4 rounded-md bg-white shadow-md p-2">
                                        <img src={activity.fileIcon} alt="File Icon" className="h-8 w-8" />
                                        <div>
                                            <div className="text-[14px] font-bold object-contain">{activity.content}</div>
                                            <div className="text-xs text-gray-500">{activity.fileSize}</div>
                                        </div>
                                        {activity.additionalFiles && (
                                            <div className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-700">
                                                +{activity.additionalFiles}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Dropdown2>
    );
}
