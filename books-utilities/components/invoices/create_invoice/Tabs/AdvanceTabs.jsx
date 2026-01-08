"use client";

import React from "react";
import GlobalTextInput from "@/components/global/GlobalTextInput";
import Global_date_input from "@/components/global/Global_date_input";



const sales_array = ["John Deo", "Muneeb", "Sameer"];
const bank = ["HBL", "Meezan Bank", "Allied Bank"];
const projectName = ["Project Name", "App Development", "Web Development"];

const AdvanceTabs = ({ form_obj }) => {
  return (
    <div className="w-full shadow-cardbox mt-8 py-6 px-4 ">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className=" border-r-none mb-10 md:mb-0 md:border-r md:border-r-[#E0E6ED] md:pr-24 ">

          <div className="">
            <div className="flex items-center max-w-[100%]   gap-6 mb-4">
              <label
                htmlFor="Customer Reference"
                className="text-[14px] dark:text-dark-light col-span-2 w-full md:w-[50%]"
              >
                Customer Reference
              </label>
              <div className=" w-full">
                <GlobalTextInput
                  // label={"Invoice #"}
                  name={"customer_ref"}
                  setValue={form_obj.setValue}
                  defaultValue={""}
                  label_style={"text-black text-[14px] font-[400]"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Order # 2323"}
                  isFullWidth={true}
                />
              </div>
            </div>

            <div className="flex items-center max-w-[100%]    gap-6 mb-4">
              <label
                htmlFor="Salesperson"
                className="text-[14px] col-span-2 dark:text-dark-light w-full md:w-[50%]"
              >
                Salesperson
              </label>
              <div className=" w-full">
                <GlobalTextInput
                  // label={"Invoice #"}
                  name={"sales_person"}
                  setValue={form_obj.setValue}
                  defaultValue={""}
                  label_style={"text-black text-[14px] font-[400]"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Order # 2323"}
                  isFullWidth={true}
                />
                {/* <GlobalDropdown
                  //   label={"Payment terms"}
                  name={"sales_person"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Select Net"}
                  setValue={form_obj.setValue}
                  label_style={"text-black text-[14px] font-[400]"}
                  options={sales_array}
                  defaultValue={sales_array[0]}
                  searching={false}
                /> */}
              </div>
            </div>

            <div className="flex items-center max-w-[100%]    gap-6 mb-4">
              <label
                htmlFor="Recipient Bank"
                className="text-[14px] col-span-2 dark:text-dark-light w-full md:w-[50%]"
              >
                Recipient Bank
              </label>
              <div className=" w-full">
                <GlobalTextInput
                  // label={"Invoice #"}
                  name={"recipient_bank"}
                  setValue={form_obj.setValue}
                  defaultValue={""}
                  label_style={"text-black text-[14px] font-[400]"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Select Net"}
                  isFullWidth={true}
                />
                {/* <GlobalDropdown
                  //   label={"Payment terms"}
                  name={"recipient_bank"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Select Net"}
                  setValue={form_obj.setValue}
                  label_style={"text-black text-[14px] font-[400]"}
                  options={bank}
                  defaultValue={bank[0]}
                  searching={false}
                /> */}
              </div>
            </div>

            <div className="flex items-center max-w-[100%]    gap-6 mb-4">
              <label
                htmlFor="Delivery Date"
                className="text-[14px] dark:text-dark-light col-span-2 w-full md:w-[50%]"
              >
                Delivery Date
              </label>
              <div className=" w-full">
                <Global_date_input
                  errors={form_obj.errors}
                  //   label={`Invoice Date:`}
                  label_style={"text-black text-[14px] font-[400]"}
                  name={"delivery_date"}
                  defaultValue={new Date().toISOString().substr(0, 10)}
                  register={form_obj.register}
                  validation={false}
               
         
                />
              </div>
            </div>

            <div className="flex items-center max-w-[100%]    gap-6 mb-4">
              <label
                htmlFor="Project Name"
                className="text-[14px] dark:text-dark-light col-span-2 w-full md:w-[50%]"
              >
                Project Name
              </label>
              <div className=" w-full">
                {/* <GlobalDropdown
                  //   label={"Payment terms"}
                  name={"project_name"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"Select Net"}
                  setValue={form_obj.setValue}
                  label_style={"text-black text-[14px] font-[400]"}
                  options={projectName}
                  defaultValue={projectName[0]}
                  searching={false}
                /> */}
                 <GlobalTextInput
                  // label={"Invoice #"}
                  name={"project_name"}
                  setValue={form_obj.setValue}
                  defaultValue={""}
                  label_style={"text-black text-[14px] font-[400]"}
                  register={form_obj.register}
                  validation={false}
                  errors={form_obj.errors}
                  placeholder={"project name"}
                  isFullWidth={true}
                />
              </div>
            </div>
          </div>
        </div>

        <div className=" p-0 md:pl-24 ">
          <div className=" flex flex-wrap  items-center justify-between  mb-10">
            <span className="text-lg font-bold dark:text-dark-light block ">Accounting</span>

            <div className="flex items-center gap-5">
              

              <span className="block text-[#2253FF] text-[14px] font-[600] cursor-pointer ">
                {" "}
                Feilds
              </span>
            </div>
          </div>

          <div>
            <span className="block mb-7 dark:text-dark-light text-[14px]">Incoterm</span>
            <span className="block mb-7 dark:text-dark-light text-[14px]">Incoterm Location</span>
            <span className="block mb-7 dark:text-dark-light text-[14px]">Fiscal Position</span>
            <span className=" mb-7 dark:text-dark-light text-[14px] flex gap-12 items-center">
              To Check
          


        <input    {...form_obj.register("to_check")}  type="checkbox" className="form-checkbox w-5 h-5 border-white-light dark:border-white-dark ltr:mr-0 rtl:ml-0" defaultChecked />


            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvanceTabs;
