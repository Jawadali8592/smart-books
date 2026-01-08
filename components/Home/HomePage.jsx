"use client";
import { useState, useEffect } from "react";
import React from "react";
import AccountingBankDetail from "@/components/Home/AccountingBankDetail";
import TopExpense from "@/components/Home/TopExpense";
import TotalExpense from "@/components/Home/TotalExpense";
import TotalExpenseGraphs from "@/components/Home/TotalExpenseGraphs";
import TotalPayable from "@/components/Home/TotalPayable";
import WelcomeUser from "@/components/Home/WelcomeUser";
import StartUpLinks from "@/components/Home/StartUpLinks";
import AnnouncementBanner from "@/components/global/Banners/AnnouncementBanner";
import GetStartWithBooks from "@/components/Home/GetStartWithBooks";
import InviteUser from "@/components/Home/InviteUser";
import DashboardsOverViewBar from "../global/DashboardsOverViewBar";

const createComponentsMap = (lockLayout) => ({
    TotalExpense: <TotalExpense lockLayout={lockLayout} />,
    TotalExpenseGraphs: <TotalExpenseGraphs lockLayout={lockLayout} />,
    TopExpense: <TopExpense lockLayout={lockLayout} />,
    TotalPayable: <TotalPayable lockLayout={lockLayout} />,
    AccountingBankDetail: <AccountingBankDetail lockLayout={lockLayout} />,
});

const componentsList = [
    {
        id: 1,
        component: "TotalExpense"
    },
    {
        id: 2,
        component: "TotalExpenseGraphs"
    },
    {
        id: 3,
        component: "TopExpense"
    },
    {
        id: 4,
        component: "TotalPayable"
    },
    {
        id: 5,
        component: "AccountingBankDetail"
    },
];

export default function HomePage({ hidestartupguide }) {
    const [components, setComponents] = useState(componentsList);
    const [lockLayout, setLockLayout] = useState(false);

    useEffect(() => {
        const storedComponents = localStorage.getItem("components");
        const localLockLayout = localStorage.getItem("locklayout");
        if (storedComponents) {
            setComponents(JSON.parse(storedComponents));
        }
        if (localLockLayout) {
            setLockLayout(JSON.parse(localLockLayout));
        }
    }, []);

    const handleDragStart = (e, index) => {
        e.dataTransfer.setData("text/plain", index);
        e.dataTransfer.effectAllowed = "move";
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };

    const handleDrop = (e, index) => {
        e.preventDefault();
        const draggedIndex = parseInt(e.dataTransfer.getData("text/plain"));
        const updatedComponents = [...components];
        const [removed] = updatedComponents.splice(draggedIndex, 1);
        updatedComponents.splice(index, 0, removed);
        setComponents(updatedComponents);
        localStorage.setItem("components", JSON.stringify(updatedComponents));
    };

    const toggleLockLayout = () => {
        const newLockLayout = !lockLayout;
        setLockLayout(newLockLayout);
        localStorage.setItem("locklayout", JSON.stringify(newLockLayout));
    };

    const ResetLockLayout = () => {
        localStorage.removeItem("locklayout");
        localStorage.removeItem("components");
        setComponents(componentsList);
        setLockLayout(false);
    };

    const componentsMap = createComponentsMap(lockLayout);

    return (
        <div className='w-full pr-[0px] xl:pr-[70px]'>
            <div className='flex flex-col w-full'>
                <div className='mt-[25px]'>
                    <WelcomeUser
                        hidestartupguide={hidestartupguide}
                    />
                </div>
                <div className='mt-[34px]'>
                    <StartUpLinks
                        lockLayout={lockLayout}
                        toggleLockLayout={toggleLockLayout}
                        ResetLockLayout={ResetLockLayout}
                    />
                    <div className="mt-[23px]">
                        <DashboardsOverViewBar />
                    </div>
                </div>
                {!hidestartupguide && (
                    <>
                        <div className='mt-[20px]'>
                            <AnnouncementBanner />
                        </div>
                        <div className='mt-[25px]'>
                            <GetStartWithBooks />
                        </div>
                        <div className='mt-[30px]'>
                            <InviteUser />
                        </div>
                    </>
                )}
                {components.map((item, index) => (
                    <div
                        key={index}
                        className={`bg-white mt-[26px] ${lockLayout ? "cursor-auto" : "cursor-move"}`}
                        draggable={!lockLayout}
                        onDragStart={lockLayout ? null : (e) => handleDragStart(e, index)}
                        onDragOver={lockLayout ? null : handleDragOver}
                        onDrop={lockLayout ? null : (e) => handleDrop(e, index)}
                    >
                        {componentsMap[item.component]}
                    </div>
                ))}
                <div className='mt-[43px]' />
            </div>
        </div>
    );
}
