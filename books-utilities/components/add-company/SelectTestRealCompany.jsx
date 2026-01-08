"use client";
import React, { useState } from "react";
import { CheckBoxEmpty, CheckBoxFill } from "../global/SVGS/AllSvgs";
import Bluebtn from "../global/Bluebtn";
import { usePathname, useRouter } from "next/navigation";

export default function SelectTestRealCompany({ step }) {
  const { push } = useRouter();
  const pathname = usePathname();
  const [selectedOption, setSelectedOption] = useState(null);
  const [NotSelected, setNotSelected] = useState(false);
  const HandleSubmit = (e) => {
    console.log(selectedOption);
    e.preventDefault();
    if (!selectedOption) {
      setNotSelected(true);
    } else {
      setNotSelected(false);
      console.log(selectedOption);
      push(pathname + `?step=2${selectedOption ? `&type=${selectedOption}` : ""}`
      );
    }
  };
  return (
    <form onSubmit={HandleSubmit} className="py-14">
      {/* <div className='rounded-[7px] p-[15px] w-full flex justify-center border-low items-center'>
        Step {step} of 4
      </div> */}
      <div className="text-center mb-3 lg:mb-5 text-[#252525] text-[20px] font-[700]">
        What do you want to do in SmartBooks
      </div>
      {NotSelected ? (
        <div className={"text-red-500 text-center text-[12px]"}>
          Please select an option for your company
        </div>
      ) : (
        <div className="w-full h-6"></div>
      )}
      <div className="flex flex-col mt-[25px] gap-[20px]">
        <div
          onClick={() =>
            setSelectedOption(selectedOption === "real" ? null : "real")
          }
          className={`transition-all duration-300   hover:bg-pink justify-center px-[25px] py-[10px] flex items-center min-h-[116px] rounded-[7px] border-low cursor-pointer ${
            selectedOption === "real" ? "bg-pink" : ""
          }`}
        >
          <div className="flex justify-start items-start gap-[8px]">
            <span>
              {selectedOption === "real" ? CheckBoxFill : CheckBoxEmpty}
            </span>
            <div className="flex flex-col gap-[9px] ">
              <h4 className="text-[#252525] font-[500] text-[14px] sm:text-[16px]">
                I want to set up my real company in SmartBooks
              </h4>
              <p className="sm:text-[14px] text-[12px] font-[400] text-[#667085]">
                This will set up your company in SmartBooks. You can later
                invite any partners and employee to this company.
              </p>
            </div>
          </div>
        </div>
        <div
          onClick={() =>
            setSelectedOption(selectedOption === "test" ? null : "test")
          }
          className={`hover:bg-pink justify-center px-[25px] py-[10px] flex items-center min-h-[142px] rounded-[7px] border-low cursor-pointer ${
            selectedOption === "test" ? "bg-pink" : ""
          }`}
        >
          <div className="flex justify-start items-start gap-[8px]">
            <span>
              {selectedOption === "test" ? CheckBoxFill : CheckBoxEmpty}
            </span>
            <div className="flex flex-col gap-[9px]">
              <h4 className="text-[#252525] font-[500] text-[14px] sm:text-[16px]">
                I want to try out SmartBooks first
              </h4>
              <p className="sm:text-[14px] text-[12px] font-[400] text-[#667085]">
                This creates a test company where you can try out features
                without it affecting any real taxes etc. Once you feel
                comfortable, you can create your real company on the same login.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end items-end mt-[35px] gap-[15px] text-[16px] font-[400]">
        {/* <Bluebtn
          text={"Cancel"}
          type={"submit"}
          className={"!bg-[rgba(255,152,152,0.64)] !text-[#A10000]"}
        /> */}
        <Bluebtn text={"Next"} type={"submit"} />
      </div>
    </form>
  );
}
