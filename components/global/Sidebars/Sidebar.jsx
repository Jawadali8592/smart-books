"use client";
import React, { useEffect, useState } from "react";

import SmallSideBar from "./SmallSideBar";
import {
  SideBarArrow,
  SideBarHome,
  SideBarTodo,
  SideBarLibrary,
  SideBarReports,
  SideBarBank,
  SideBarSales,
  SideBarPurchases,
  SideBarInventory,
  SideBarPeople,
  SideBarCRM,
  SideBarAccountants,
  SideBarIntegration,
  SideBarsettings,
  SideBarFeedback,
  SideBarHeart,
  SideBarChatNow,
  SmallSideBarBtn,
  // SideBarPlusWhite,
  // SideBarDetailCardShowAngle,
} from "../../../books-utilities/components/global/SVGS/AllSvgs";
import Link from "next/link";
import {
  AccountantDropDown,
  InventoryDropDown,
  PeopleDropDown,
  ReportsDropDown,
  SalesDropDown,
  createCompanyDetail,
} from "@/books-utilities/JSON";
import { My_Link } from "../../../books-utilities/components/global/Link_component/My_Link";
import CustumLink from "./sidebar_links/CustumLink";

export default function Sidebar() {
  const [IsSmallBar, setIsSmallBar] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleDropdownClick = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };
  useEffect(() => {
    if (window.screen.width <= 760) {
      setIsSmallBar(true);
    }
  }, []);

  const sidebarLinks = [
    { href: "#", text: "Home", icon: SideBarHome },
    { href: "#", text: "Things to do", icon: SideBarTodo, msg: 10 },
    { href: "#", text: "Library", icon: SideBarLibrary },
    {
      href: "#",
      text: "Reports",
      dropdown: true,
      dropdownMenu: ReportsDropDown,
      icon: SideBarReports,
    },
    { href: "#", text: "Bank feeds", icon: SideBarBank, notif: "New" },
    {
      href: "#",
      text: "Sales",
      icon: SideBarSales,
      dropdown: true,
      dropdownMenu: SalesDropDown,
    },
    {
      href: "#",
      text: "Purchases",
      icon: SideBarPurchases,
      dropdown: true,
      dropdownMenu: PurchasesDropDown,
    },

    // --------------------------------
    {
      href: "#",
      text: "Inventory",
      icon: SideBarInventory,
      dropdown: true,
      dropdownMenu: InventoryDropDown,
    },
    {
      href: "#",
      text: "People",
      icon: SideBarPeople,
      dropdown: true,
      dropdownMenu: PeopleDropDown,
    },
    { href: "#", text: "CRM", icon: SideBarCRM },
    {
      href: "#",
      text: "Accountant",
      icon: SideBarAccountants,
      dropdown: true,
      dropdownMenu: AccountantDropDown,
    },
    // --------------------------------

    { href: "#", text: "Integrations", icon: SideBarIntegration, msg: 10 },
    { href: "#", text: "Settings", icon: SideBarsettings },
    { href: "#", text: "Feedback", icon: SideBarFeedback },
    { href: "#", text: "Earn upto £100", icon: SideBarHeart },
    { href: "#", text: "Chat now", icon: SideBarChatNow },
  ];
  return (
    <div className="relative">
      {IsSmallBar ? (
        <div
          className={`sticky top-[30px] xl:top-[90px] h-fit border-r-[1px] border-[#EAE7EC] pr-[10px] w-[50px] max-w-[1440px] pt-[25px]`}
        >
          <SmallSideBar IsSmallBar={IsSmallBar} setIsSmallBar={setIsSmallBar} />
        </div>
      ) : (
        <div
          className={`sticky top-[30px] xl:top-[90px] md:block hidden border-r-[1px] border-[#EAE7EC] w-[270px] max-w-[1440px] pt-[25px]`}
        >
          <div>
            <div className="relative group mr-[10px]">
              <button
                className="rounded-[8px] bg-blue flex justify-between text-[16px] text-[#FFF] font-[400] w-full items-center gap-[8px] py-[8px] px-[12px]"
                type="button"
              >
                <span className="flex items-center gap-[12px]">
                  {/* <span>{SideBarPlusWhite}</span> */}
                  <span>{"Create new"}</span>
                </span>
                <span>{SideBarArrow}</span>
              </button>
              <div className="z-[10] flex flex-col group-hover:pt-[14px] group-hover:pb-[10px] absolute top-[40px] left-0 w-full rounded-[5px] ease-in-out shadow-company bg-white duration-200 overflow-hidden h-[0px] group-hover:h-auto  transition-all">
                {createCompanyDetail.map((data, index) => (
                  <div
                    key={index}
                    className="pb-[6px] border-b border-[rgba(37,37,37,0.15)] flex flex-col "
                  >
                    <span className="mt-[4px] text-[#837E86] px-[10px] text-[12px] font-[400]">
                      {data?.title}
                    </span>
                    <My_Link
                      // key={index}
                      href={data.link}
                      className="p-[10px] mt-[6px] text-[#252525] text-[12px] font-[400] cursor-pointer hover:bg-pink"
                      text={data?.data}
                    />
                  </div>
                ))}
              </div>
            </div>
            <span
              onClick={() => setIsSmallBar(!IsSmallBar)}
              className="z-[99999999999999] absolute top-[83px] -right-1 cursor-pointer"
            >
              {SmallSideBarBtn}
            </span>
            <div className="flex flex-col gap-[4px] mt-[10px]">
              {sidebarLinks?.map((obj, index) => {
                return (
                  <>
                    <div key={index}>
                      <CustumLink
                        index={index}
                        // {...obj}
                        dropdown={obj?.dropdown}
                        dropdownMenu={obj?.dropdownMenu}
                        icon={obj?.icon}
                        text={obj?.text}
                        msg={obj?.msg}
                        href={obj?.href}
                        notif={obj?.notif}
                        isOpen={openDropdown === index}
                        onClick={() => handleDropdownClick(index)}
                      />
                      {[3, 9].includes(index) && (
                        <div className="h-px bg-[rgba(37,37,37,0.25)] my-[10px]" />
                      )}
                    </div>
                  </>
                );
              })}
              <div className="mr-[10px] p-[10px] bg-pink rounded-[7px]">
                <div className="flex bg-blue rounded-[7px] justify-between items-center gap-[10px] p-[10px] text-[12px] font-[700] text-[#FFF]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                  >
                    <path
                      d="M11.6859 16.6849C11.6859 16.961 11.4621 17.1849 11.1859 17.1849C10.9098 17.1849 10.6859 16.961 10.6859 16.6849L11.6859 16.6849ZM10.8324 8.88572C11.0276 8.69046 11.3442 8.69046 11.5395 8.88572L14.7214 12.0677C14.9167 12.263 14.9167 12.5795 14.7214 12.7748C14.5262 12.9701 14.2096 12.9701 14.0143 12.7748L11.1859 9.94638L8.35749 12.7748C8.16222 12.9701 7.84564 12.9701 7.65038 12.7748C7.45512 12.5795 7.45512 12.263 7.65038 12.0677L10.8324 8.88572ZM10.6859 16.6849L10.6859 9.23927L11.6859 9.23927L11.6859 16.6849L10.6859 16.6849Z"
                      fill="white"
                    />
                    <path
                      d="M6.42419 6.81512H15.9476"
                      stroke="white"
                      strokeLinecap="round"
                    />
                    <rect
                      x="1.43591"
                      y="1.37347"
                      width="19.5"
                      height="19.5"
                      rx="4.25"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span>Upgrade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
