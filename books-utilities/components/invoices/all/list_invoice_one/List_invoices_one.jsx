import { three_dots_svg } from "@/books-utilities/components/global/SVGS/AllSvgs";
import getCurrencySymbol from "@/books-utilities/utils/actions/get_currency_symbol";
import { get_api_template } from "@/books-utilities/utils/All_apis/get_apis/get_api_template_file";
import { get_invoices_api_path } from "@/books-utilities/utils/paths/Backend_paths";
import Link from "next/link";
import React from "react";
import Invoice_card from "./Invoice_card";
import All_invoices_header from "./header/All_invoices_header";

const List_invoices_one = async () => {
  let invoices = undefined;
  try {
    let data = await get_api_template(
      `${process.env.BACKEND_URL}${get_invoices_api_path}`,
      { fields: "basic" }
    );
    invoices = data?.payload?.invoices_list;
  } catch (error) {
    console.log(error.message);
  }
  // console.log(invoices);
  return (
    <>
      <div className="w-[90%] mx-auto">
      
      <All_invoices_header/>
        {/* list invoices start */}
        <div className="">
          {invoices ? (
            invoices?.map((invoice, index) => {
              return (
                <>
                 <Invoice_card invoice={invoice} index={index}/>
                </>
              );
            })
          ) : (
            <></>
          )}
        </div>
        {/* list invoices end */}
      </div>
    </>
  );
};

export default List_invoices_one;
