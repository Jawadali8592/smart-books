"use client";
import React, { useState } from "react";
import {
  CalenderWhite,
  ExpensePageIcon,
  RadioEmpty,
  RadioFill,
} from "../../books-utilities/components/global/SVGS/AllSvgs";
import CalenderIconDropDown from "../global/CalenderIconDropDown";
import ThreeDotDropDown from "../global/ThreeDotDropDown";

export default function TopExpense() {
  const Arrow = (
    <svg
      height="21"
      width="20"
      fill="none"
      viewBox="0 0 20 21"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        height="19.7"
        width="19.7"
        fill="#2D2D63"
        rx="4.85"
        x="0.15"
        y="0.357886"
      />
      <rect
        height="19.7"
        width="19.7"
        rx="4.85"
        stroke="white"
        strokeWidth="0.3"
        x="0.15"
        y="0.357886"
      />
      <path
        d="M8.67474 7.55737L11.3253 10.2079L8.67474 12.8584"
        stroke="white"
        strokeLinecap="round"
      />
    </svg>
  );
  const [value, setValue] = useState("customers");
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-[26px]">
      <div className="h-full group py-[16px] rounded-[7px] border-low ">
        <div className="px-[20px]">
          <div className="flex justify-between items-center gap-[10px]">
            <h1 className="text-[#101828] text-[18px] font-[700]">
              Top Expenses
            </h1>
            <div className="flex items-center">
              <CalenderIconDropDown
                chidlren={
                  <div className="cursor-pointer w-fit rounded-[5px] bg-blue p-[7px]">
                    {CalenderWhite}
                  </div>
                }
              />
              <ThreeDotDropDown>
                <span>{ExpensePageIcon}</span>
              </ThreeDotDropDown>
            </div>
          </div>
          <p className="mt-[20px] text-[rgba(37,37,37,0.64)] text-[12px] font-[400]">
            This graph shows your income and expenses. Right now, we don&apos;t
            have enough data to display during the selected period. Start
            recording to see your data displayed in the graph!
          </p>
          <div className="mt-[15px] flex xs:flex-row flex-col gap-[10px] justify-between items-center">
            <button className="h-fit xs:w-auto w-full px-[15px] py-[5px] bg-blue rounded-[7px] text-white text-[12px] font-[400]">
              Record expense
            </button>
            <div className="h-[28px] pl-[10px] xs:w-auto w-full pr-[7px] py-[4px] border-low group-hover:shadow-[0_0_0.3px_0.5px_#FFF] rounded-[7px] group-hover:bg-pink flex justify-between items-center gap-[10px] text-blue text-[12px] font-[400]">
              <span>View profit & loss report</span>
              <span>{Arrow}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="h-full group py-[16px] rounded-[7px] border-low ">
        <div className="px-[20px]">
          <div className="flex justify-between items-center gap-[10px]">
            <h1 className="text-[#101828] text-[18px] font-[700]">
              Top Customers / Products
            </h1>
            <div className="flex items-center">
              <CalenderIconDropDown
                chidlren={
                  <div className="cursor-pointer rounded-[5px] bg-blue p-[7px]">
                    {CalenderWhite}
                  </div>
                }
              />
              <ThreeDotDropDown>
                <span>{ExpensePageIcon}</span>
              </ThreeDotDropDown>
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-[20px]">
            <p className="mt-[20px] text-[rgba(37,37,37,0.64)] text-[12px] font-[400]">
              Once you&apos;ve been paid for some invoices, your top 5 customers
              will show up here
            </p>
            <div className="flex flex-wrap justify-end items-center gap-[10px]">
              <button
                onClick={() => setValue("customers")}
                className="text-[14px] flex items-center w-[114px] gap-[10px] justify-center text-blue sm:text-[16px] font-[400] border-low p-[5px] rounded-[7px]"
              >
                <span>{value === "customers" ? RadioFill : RadioEmpty}</span>
                <span>Customers</span>
              </button>
              <button
                onClick={() => setValue("items")}
                className="flex items-center w-[114px] gap-[10px] justify-center text-blue text-[14px] sm:text-[16px] font-[400] border-low p-[5px] rounded-[7px]"
              >
                <span>{value === "items" ? RadioFill : RadioEmpty}</span>
                <span>Items</span>
              </button>
            </div>
          </div>
          <div className="mt-[15px] flex xs:flex-row  gap-[10px] flex-col justify-between items-center">
            <button className="h-fit xs:w-auto w-full px-[15px] py-[5px] bg-blue rounded-[7px] text-white text-[12px] font-[400]">
              Create Invoice
            </button>
            <div className="h-[28px] pl-[10px]  xs:w-auto w-full pr-[7px] py-[4px] border-low group-hover:shadow-[0_0_0.3px_0.5px_#FFF] rounded-[7px] group-hover:bg-pink flex justify-between items-center gap-[10px] text-blue text-[12px] font-[400]">
              <span>View customers</span>
              <span>{Arrow}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
