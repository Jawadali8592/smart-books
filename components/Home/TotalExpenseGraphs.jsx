import React from "react";
import { Calender, ExpensePageIcon } from "../../books-utilities/components/global/SVGS/AllSvgs";
import Image from "next/image";
import ThreeDotDropDown from "../global/ThreeDotDropDown";

export default function TotalExpenseGraphs() {
  const Profit = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="19"
      viewBox="0 0 18 19"
      fill="none"
    >
      <path
        d="M9 1.93091C4.65117 1.93091 1.125 5.45708 1.125 9.80591C1.125 14.1547 4.65117 17.6809 9 17.6809C13.3488 17.6809 16.875 14.1547 16.875 9.80591C16.875 5.45708 13.3488 1.93091 9 1.93091ZM9 16.345C5.38945 16.345 2.46094 13.4165 2.46094 9.80591C2.46094 6.19536 5.38945 3.26685 9 3.26685C12.6105 3.26685 15.5391 6.19536 15.5391 9.80591C15.5391 13.4165 12.6105 16.345 9 16.345ZM11.4258 12.6571H8.2582V12.5745C8.73984 12.2721 9.02988 11.6885 9.02988 10.9731C9.02988 10.7252 8.99121 10.4827 8.93672 10.2524H10.6699C10.7473 10.2524 10.8105 10.1891 10.8105 10.1118V9.58442C10.8105 9.50708 10.7473 9.4438 10.6699 9.4438H8.70117C8.57461 9.04653 8.46563 8.64048 8.46563 8.20454C8.46563 7.43989 9.06328 6.97056 10.0002 6.97056C10.3781 6.97056 10.7473 7.04263 11.0619 7.15513C11.1533 7.18853 11.2482 7.11997 11.2482 7.02153V6.3272C11.2482 6.26919 11.2113 6.21645 11.1568 6.19536C10.8264 6.0688 10.3869 5.97212 9.92109 5.97212C8.28809 5.97212 7.25801 6.75435 7.25801 8.08677C7.25801 8.54907 7.3793 9.00083 7.51465 9.44204H6.57422C6.49687 9.44204 6.43359 9.50532 6.43359 9.58267V10.11C6.43359 10.1874 6.49687 10.2506 6.57422 10.2506H7.75371C7.81348 10.509 7.85742 10.7674 7.85742 11.0276C7.85742 11.8221 7.35117 12.4918 6.57773 12.6834C6.51445 12.6993 6.47051 12.7555 6.47051 12.8206V13.4973C6.47051 13.5747 6.53379 13.6379 6.61113 13.6379H11.4258C11.5031 13.6379 11.5664 13.5747 11.5664 13.4973V12.7977C11.5664 12.7204 11.5031 12.6571 11.4258 12.6571Z"
        fill="#252525"
      />
    </svg>
  );
  const Income = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="19"
      viewBox="0 0 18 19"
      fill="none"
    >
      <circle cx="9" cy="9.80591" r="9" fill="#2D2D63" />
    </svg>
  );
  const Expenses = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="19"
      viewBox="0 0 18 19"
      fill="none"
    >
      <circle cx="9" cy="9.80591" r="9" fill="#E4B843" />
    </svg>
  );

  const ChartDataLeft = [
    "£20,000",
    "£10,000",
    "£0",
    "-£10,000",
    "-£20,000",
    "0",
  ];
  const ChartDataDown = [
    "Dec19",
    "Jan19",
    "Feb 19",
    "Apr 19",
    "Jun19",
    "Jul19",
    "Aug19",
    "Sep19",
    "Oct19",
    "Nov19",
  ];
  return (
    <div className=" bg-white border-low p-[16px] rounded-[8px] relative">
      <div className="flex justify-between lg:flex-row flex-col items-center gap-[20px]">
        <div className="flex flex-col gap-[4px]">
          <h3 className="text-[#101828] text-[18px] font-[700]">
            Income and expenses
          </h3>
          <p className="text-[#908B93] text-[16px] font-[400]">
            Observe behavior in date slots
          </p>
        </div>
        <div className="flex flex-wrap gap-[10px] items-center">
          <button className="p-[10px] rounded-[7px] border-low flex items-center gap-[10px] text-[#252525] text-[16px] font-[400]">
            <span>{Profit}</span>
            <span>Profit</span>
          </button>
          <button className="p-[10px] rounded-[7px] border-low flex items-center gap-[10px] text-[#252525] text-[16px] font-[400]">
            <span>{Income}</span>
            <span>Income</span>
          </button>
          <button className="p-[10px] rounded-[7px] border-low flex items-center gap-[10px] text-[#252525] text-[16px] font-[400]">
            <span>{Expenses}</span>
            <span>Expenses</span>
          </button>
          <button className="p-[10px] rounded-[7px] border-low flex items-center gap-[10px] text-[#252525] text-[16px] font-[400]">
            <span>{Calender}</span>
          </button>
          <ThreeDotDropDown>
            <button>{ExpensePageIcon}</button>
          </ThreeDotDropDown>
        </div>
      </div>
      <div className="grid md:grid-cols-12 grid-cols-1 gap-[17px] mt-[50px]">
        <div className="col-span-1 flex-col justify-between md:flex hidden">
          {ChartDataLeft.map((value, index) => (
            <span
              className="text-[#908B93] text-end text-[12px] font-[400]"
              key={index}
            >
              {value}
            </span>
          ))}
        </div>
        <div className="overflow-hidden flex flex-col gap-[9px] col-span-1 md:col-span-11">
          <div className="w-full overflow-x-hidden">
            <Image
              src={
                "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719411111/_Chart_data_oqhsjy.svg"
              }
              width={1000}
              height={220}
              className="w-full h-auto"
              alt="Chart"
            />
          </div>
          <div className="md:flex hidden justify-between items-center">
            {ChartDataDown.map((value, index) => (
              <span
                className="text-[#908B93] text-end text-[12px] font-[400]"
                key={index}
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center absolute top-1/2 left-1/2 shadow-startbox mx-[10px] min-w-[200px] md:max-w-[464px] -translate-x-1/2 -translate-y-1/2 rounded-[7px] bg-white/90">
        <div className="border-low flex px-[10px] md:px-[20px] gap-[25px] rounded-[7px]">
          <Image
            src={
              "https://res.cloudinary.com/dkwkl2k35/image/upload/v1719411526/OBJECTS_1_g7qwgj.svg"
            }
            className="xl:block hidden w-[128px] h-[180px] mt-auto"
            width={128}
            height={180}
            alt="image"
          />
          <div className="flex py-[30px] flex-col">
            <h1 className="text-blue text-[16px] font-[700] md:text-[20px]">
              Start recording
            </h1>
            <p className="text-[rgba(37,37,37,0.64)] text-[10px] sm:text-[12px] font-[400] mt-[7px] md:mt-[15px]">
              This graph shows your income and expenses. Right now, we
              don&apos;t have enough data to display during the selected period.
              Start recording to see your data displayed in the graph!
            </p>
            <button className="md:mt-[20px] mt-[10px] px-[15px] py-[5px] bg-blue rounded-[7px] w-fit text-white text-[12px] font-[400]">
              Record transection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
