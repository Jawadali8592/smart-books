"use client";
import { receivables_path } from "@/books-utilities/links/ALL_links";
import main_url_hook from "@/books-utilities/context/main_url_states";
import getCurrencySymbol from "@/books-utilities/utils/actions/get_currency_symbol";
import { convert_date } from "@/books-utilities/utils/helper_functions/date_helper_functions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import custom_router_hook from "@/books-utilities/context/custom_router";

const Invoice_card = ({ invoice, index }) => {
  const {start_routing} = custom_router_hook()
  const { main_url } = main_url_hook();
  const router = useRouter();

  function open_invoice(id) {
    const path = (`${main_url}${receivables_path}/${id}`)
    start_routing(path , 'push')
  }

  return (
    <div
      key={index}
      className="flex items-center justify-between p-4 bg-gray-100 rounded-lg shadow-md cursor-pointer bg-light_blue_bg"
    >
      <div className="flex items-center w-full">
        <input type="checkbox" className="mr-3" />

        {/* <Link href={`${main_url}/receivables/${invoice?.id}`} className="w-full"> */}
        <div
          onClick={() => {
            open_invoice(invoice?.id);
          }}
          className="flex items-center justify-between w-full"
        >
          <div className="">
            <div className="font-semibold text-[14px] pb-1 font-inter">
              {invoice?.customer?.name || ""}
            </div>
            <div className="text-sm text-gray-600">
              {invoice?.inv_ID || ""} <span className="mx-1">|</span>
              <span className="text-light_grey text-[13px]">
                {invoice?.createdAt
                  ? convert_date(invoice?.createdAt)
                  : null}
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center">
              <span className="px-1 text-[13px] bg-white font-inter italic">
                {getCurrencySymbol(invoice?.customer_currency)}{" "}
                {invoice?.customer_invoice_amount}
              </span>{" "}
              <span className="bg-gray-200 text-[14px] px-3 my-1 rounded-full text-gray-700 font-bold font-inter">
                {getCurrencySymbol(invoice?.base_currency)}{" "}
                {invoice?.invoice_balance}
              </span>
            </div>

            <div className="px-3 text-right text-[14px] text-light_grey">
              {(invoice?.status).toUpperCase()}
            </div>
          </div>
        </div>
        {/* </Link> */}
      </div>
    </div>
  );
};

export default Invoice_card;
