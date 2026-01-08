"use client";
import React from "react";
import GlobalDropdown from "@/components/global/GlobalDropdown";
import GlobalTextInput from "@/components/global/GlobalTextInput";
import Global_textarea_input from "@/components/global/Global_textarea_input";
import Global_date_input from "@/components/global/Global_date_input";
const shippingVia = ["Royal Mail" , "Node Mailer" , "SMTP"]

const ShippingDetails = ({ form_obj }) => {
  return (
    <div className="w-full shadow-cardbox rounded-[6px]  mt-6  p-7 ">
      <div className="grid max-w-[940px]  grid-cols-1 md:grid-cols-3 items-center gap-4 md:gap-10">
        <div className=" col-span-1">
          <Global_textarea_input
            errors={form_obj.errors}
            label={"Shipping Address"}
            label_style={"text-black text-[14px] dark:text-dark-light font-[400]"}
            name={"shipping_address"}
            rows={"4"}
            cols={"30"}
            //   placeholder={
            //     "If you send statements to customers, this will show up as description for the invoice."
            //   }
            register={form_obj.register}
            validation={false}
          />
        </div>
        <div className="w-full col-span-2 mt-4 grid grid-col-1 md:grid-cols-2 gap-x-5 gap-y-2">
          <div className="w-full   ">
            <Global_date_input
              errors={form_obj.errors}
              label={`Shipping date`}
              label_style={"text-black text-[14px] font-[400] dark:text-dark-light"}
              name={"shipping_date"}
              defaultValue={new Date().toISOString().substr(0, 10)}
              register={form_obj.register}
              validation={false}
           
             
              isFullWidth={true}
            />
          </div>
          <div className="w-full    ">
            <GlobalTextInput
              errors={form_obj.errors}
              label={`Tracking No`}
              label_style={"text-black text-[14px] font-[400] dark:text-dark-light"}
              name={"tracking_no"}
            //   defaultValue={new Date().toISOString().substr(0, 10)}
              register={form_obj.register}
              validation={true}
              type={"text"}
              placeholder={"GB47844158414NL"}
              isFullWidth={true}
            />
          </div>
          <div className="w-full    ">
          <GlobalTextInput
              errors={form_obj.errors}
              label={`Courier`}
              label_style={"text-black text-[14px] font-[400] dark:text-dark-light"}
              name={"shipping_via"}
            //   defaultValue={new Date().toISOString().substr(0, 10)}
              register={form_obj.register}
              validation={true}
              type={"text"}
              placeholder={"Courier"}
              isFullWidth={true}
            />
            {/* <GlobalDropdown
              label={"Shipping via"}
              name={"shipping_via"}
              register={form_obj.register}
              validation={false}
              errors={form_obj.errors}
              placeholder={"Shipping via"}
              setValue={form_obj.setValue}
              label_style={"text-black text-[14px] font-[400]"}
              options={shippingVia}
              defaultValue={shippingVia[0]}
              searching={false}
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingDetails;
