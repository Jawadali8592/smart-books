"use client";
import React, { useEffect, useState } from "react";
import GlobalTextInput from "../../../components/global/GlobalTextInput";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import GlobalDropdown from "../../../components/global/GlobalDropdown";
import AddOrgAddressManually from "../global/AddOrgAddressManually";
import TransparentBtn from "../../../components/global/TransparentBtn";
import Bluebtn from "../global/Bluebtn";
import { BluePlusIcon } from "../global/SVGS/AllSvgs";

export default function NotTheBritishCompany({ step, countrylist }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = new URLSearchParams(Array.from(searchParams.entries()));
  const { push, replace, back } = useRouter();
  const [countryNames, setCountryNames] = useState([]);
  const [AddOrgAddress, setAddOrgAddress] = useState(false);



  //--------------------------------- business types -------------------------------------
  const bisniss_type =searchParams?.get("business_type") == "lc" ? true : false;
  const isSoleTrader =searchParams?.get("business_type") == "st" ? true : false;
  const isPartner =searchParams?.get("business_type") == "partner" ? true : false;
  const isLlc =searchParams?.get("business_type") == "llp" ? true : false;
  const isCharity =searchParams?.get("business_type") == "charity" ? true : false;

// ------------------------------------------------------------------------------

  useEffect(() => {
    const names = countrylist.map((country) => country?.name);
    setCountryNames(names);
  }, [countrylist]);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data, obj) => {
    // push(pathname + "?step=4")
    if (obj == "add_address") {
      setAddOrgAddress(!AddOrgAddress);
    } else {
      current.set("step", "3");
    }
    for(var key in data){
      if(data[key] != null && data[key] != undefined && data[key] != ""){
        current.set([key], data[key]);
      }
    }
    
    // current.set("reg_no", data?.reg_no);
    // current.set("start_date", data?.start_date);
    // current.set("industry", data?.industry);
    const search = current.toString();
    const query = search ? `?${search}` : "";
    push(`${pathname}${query}&showdata=${true}`);
  };

  const industries = [
    "Agency or sales house",
    "Agriculture",
    "Art and design",
    "Automotive",
    "Construction",
    "Consulting",
    "Consumer Packaged Goods",
    "Education",
    "Engineering",
    "Entertainment",
    "Financial Services",
    "Food services (Restaurants/Fast Food)",
    "Gaming",
    "Government",
    "Health care",
    "Interior design",
    "Internal",
    "Legal",
    "Manufacturing",
    "Marketing",
    "Mining and logistics",
    "Non-profit",
    "Publishing and web media",
    "Real estate",
    "Retail (E-commerce and Offline)",
    "Services",
    "Technology",
    "Telecommunications",
    "Travel/Hospitality",
    "Web designing",
    "Web development",
    "Writers",
  ];

  return (
    <div className="py-[20px] border border-red-400">
      {/* <div className="rounded-[7px] p-[15px] w-full flex justify-center border-low items-center">
        Step {step} of 4
      </div> */}
      <div className="mt-[16px]">
        <h3 className="text-[#273B53] text-[24px] font-[700]">
          Enter your company details
        </h3>
        <p className="text-black/75 font-[400] text-[14px] mt-[15px]">
          You can always change this later in your settings.
        </p>
        {AddOrgAddress ? (
          <AddOrgAddressManually countryNames={countryNames} />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-[30px]">
            <GlobalTextInput
              errors={errors}
              label={bisniss_type ? "Company Name*" : "Business Name"}
              name={"name"}
              placeholder={"Business/trading name"}
              register={register}
              validation={true}
              type={"text"}
            />
            <div className="mt-[15px] gap-[14px] grid sm:grid-cols-2 grid-cols-1">
              {/* <GlobalDropdown
                label={"Organisation Location*"}
                name={"country"}
                register={register}
                errors={errors}
                validation={false}
                placeholder={"Country"}
                setValue={setValue}
                options={countryNames}
              /> */}
              <GlobalTextInput
                errors={errors}
                label={`${ (bisniss_type || isSoleTrader) ? "Company" : isLlc ? "Company Registration No" : isCharity ? "Charity Registration No" : "Tax"}`}
                name={"reg_no"}
                placeholder={"000000000"}
                register={register}
                validation={true}
                type={"text"}
              />
              <GlobalTextInput
                errors={errors}
                // label={`Date`}
                label={`${ (isSoleTrader || bisniss_type) ? "Date business incorporated" : isPartner ? "Date business started" : isLlc ? "Date incorporated" : "Date" }`}
                name={"start_date"}
                register={register}
                validation={false}
                type={"date"}
              />
              {/* <GlobalDropdown
                label={"State/Province"}
                name={"state"}
                register={register}
                errors={errors}
                validation={false}
                placeholder={"State/Province"}
                setValue={setValue}
                options={countryNames}
              /> */}
            </div>
            <div className="mt-[15px]">
              <GlobalDropdown
                label={"Industry"}
                name={"industry"}
                register={register}
                errors={errors}
                validation={true}
                placeholder={"Industry of Organisation"}
                setValue={setValue}
                options={industries}
                searching={true}
              />
            </div>

            <div
              onClick={handleSubmit((data) => onSubmit(data, "add_address"))}
              // onClick={() => {
              //   add_address();
              // }}
              className="inline-flex cursor-pointer text-[16px] font-[400] text-[#252525] mt-[10px] items-center justify-start gap-[10px] p-[10px]"
            >
              <span>{BluePlusIcon}</span>
              <span>Add Organistion Address</span>
            </div>
            <div className="flex mt-[25px] justify-between items-center gap-[15px]">
              <TransparentBtn
                text={"Go Back"}
                type={"button"}
                onClick={() => {
                  back();
                }}
              />
              <Bluebtn type={"submit"} text={"Get started"} />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
