"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import SelectCountry from "../../../components/global/SelectCountry";
import GlobalDropdown from "../../../components/global/GlobalDropdown";
import TransparentBtn from "../../../components/global/TransparentBtn";
import Bluebtn from "./Bluebtn";
import GlobalTextInput from "../../../components/global/GlobalTextInput";
import { downIcon, DropDownDownArrow } from "./SVGS/AllSvgs";

export default function AddOrgAddressManually({ countryNames }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // const type = searchParams.get('type')
  const current = new URLSearchParams(Array.from(searchParams.entries()));
  const { push, replace, back } = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [countryDetail, setcountryDetail] = useState(null);

  const onSubmit = (data) => {
    current.set("step", "4");
    for (var key in data) {
      if (data[key] != null && data[key] != undefined && data[key] != "") {
        current.set([key], data[key]);
      }
    }
    // if (countryDetail?.code === "GB") {
    //   current.set("country", countryDetail?.code);
    // }
    // current.set("currency", data?.currency);
    // current.set("language", data?.language);
    // current.set("time_zone", data?.time_zone);
    const search = current.toString();
    const query = search ? `?${search}` : "";
    push(`${pathname}${query}`);
  };
  const Languages = [
    "AED - UAE Dirham",
    "AFN - Afghan Afghani",
    "Deutsch",
    "English",
    "espanol",
    "francais",
    "francais (Canada)",
    "hrvatski",
    "Bahasa Indonesia",
    "italiano",
  ];

  const timeZones = [
    "(GMT -12:00) GMT-12:00 (Etc/GMT+12)",
    "(GMT -11:00) GMT-11:00 (Etc/GMT+11)",
    "(GMT -11:00) West Samoa Time (MIT)",
    "(GMT -11:00) West Samoa Time (pacific/Apia)",
    "(GMT -11:00) Samoa Standard Time (Pacific/Midway)",
    "(GMT -11:00) Niue Time (Pacific/Niue)",
    "(GMT -11:00) Samoa Standard Time (Pacific/Pago_Pago)",
    "(GMT -11:00) Samoa Standard Time (Pacific/Samoa)",
    "(GMT -11:00) Samoa Standard Time (US/Samoa)",
    "(GMT -10:00) Hawaii-Aleutian Daylight Time (America/Adak)",
  ];
  const currencies = [
    "AED - UAE Dirham",
    "AFN - Afghan Afghani",
    "ALL - Albanian Lek",
    "AMD - Armenian Dram",
    "ANG - Netherlands Antillean Guilder",
    "AOA - Angolan Kwanza",
    "ARS - Argentine Peso",
    "Australian Dollar",
    "AWG - Aruban Guilder",
    "AZN - Azerbaijanian Manat",
    "BAM - Bosnia and Herzegovina Convertible Marks",
    "BBD - Barbadian Dollar",
    "BDT - Bangladeshi Taka",
    "BGN - Bulgarian Lev",
    "BHD - Bahraini Dinar",
    "Burundian Franc",
    "BMD - Bermudian Dollar (Bermuda Dollar)",
    "BND - Brunei Dollar",
    "BOB - Bolivian Boliviano",
    "BOV - Mvdol",
    "BRI - Brazilian Real",
    "BSD - Bahamian Dollar",
    "BTN - Bhutanese Ngultrum",
    "BWP - Botswana Pula",
    "BYN - Belarussian Ruble",
    "BZD - Belize Dollar",
    "CAD - Canadian Dollar",
    "CDF - Congolese franc",
    "CHE - WIR Euro",
    "CHF - Swiss Franc",
    "CLF - Chilean Unidades de fomento",
    "CLP - Chilean peso",
    "CNY - Yuan Renminbi",
    "COP - Colombian Peso",
    "COU - Unidad de Valor real",
    "CRC - Costa Rica Colon",
  ];
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-[30px]">
      <div className="mt-[15px] gap-[14px] grid sm:grid-cols-2 grid-cols-1">
        <GlobalTextInput
          label={"Street 1"}
          name={"address_1"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"Address line 1..."}
        />
        <GlobalTextInput
          label={"Street 2"}
          name={"address_2"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"Address line 2..."}
        />
      </div>
      <div className="mt-[15px] gap-[14px] grid sm:grid-cols-2 grid-cols-1">
        <GlobalTextInput
          label={"Town"}
          name={"town"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={""}
        />
        <GlobalTextInput
          label={"City"}
          name={"city"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"Birmingham"}
        />
      </div>
      <div className="mt-[15px] gap-[14px] grid sm:grid-cols-2 grid-cols-1">
        <SelectCountry
          label={"Organisation Location*"}
          // countrylist={countrylist}
          icon={DropDownDownArrow}
          setcountryDetail={setcountryDetail}
        />
        {/* <GlobalTextInput
          label={"Street 1"}
          name={"city"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"Birmingham"}
        /> */}
        <GlobalTextInput
          label={"ZIP/Postal Code"}
          name={"post_code"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"ZIP/Postal Code"}
        />
      </div>
      <div className="mt-[15px] gap-[14px] grid sm:grid-cols-2 grid-cols-1">
        <GlobalTextInput
          label={"Phone Number"}
          name={"phone"}
          register={register}
          validation={false}
          errors={errors}
          placeholder={"XXXXXXXXX"}
        />
      </div>
      {/* <GlobalDropdown
        label={"Currency*"}
        name={"currency"}
        register={register}
        errors={errors}
        validation={true}
        placeholder={"Business/trading name"}
        setValue={setValue}
        searching={true}
        options={currencies}
      />
      <div className="mt-[15px]">
        <GlobalDropdown
          searching={true}
          label={"Language*"}
          name={"language"}
          register={register}
          errors={errors}
          validation={true}
          placeholder={"Language"}
          setValue={setValue}
          options={Languages}
        />
      </div>
      <div className="mt-[15px]">
        <GlobalDropdown
          label={"Time Zone*"}
          searching={true}
          name={"time_zone"}
          register={register}
          errors={errors}
          validation={true}
          placeholder={"Time zone"}
          setValue={setValue}
          options={timeZones}
        />
      </div> */}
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
  );
}
