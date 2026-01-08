"use client";

import { get_api_template } from "@/books-utilities/utils/All_apis/get_apis/get_api_template_file";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { get_credit_notes_api_path } from "@/books-utilities/utils/paths/Backend_paths";
import { toast } from "sonner";
import { convert_date } from "@/books-utilities/utils/helper_functions/date_helper_functions";

const Credits_available = ({
  customer_id,
  set_credit_info_for_invoice,
  set_show_credit_model,
  set_is_credit_available,
}) => {
  const [credits_available, set_credits_available] = useState([]);

  function handle_apply_to_invoice(credit_note_id, amount, cn_ID) {
    set_is_credit_available(false);
    set_show_credit_model(true);
    set_credit_info_for_invoice({ amount, credit_note_id, cn_ID });
  }

  const mutation_get_credits = useMutation({
    mutationFn: ({ url, query }) => get_api_template(url, query),
    onError: (error, variables, context) => {
      toast.error(error.message);
    },
    onSuccess: async (data, variables, context) => {
      if (data?.payload?.credit_notes) {
        set_credits_available(data?.payload?.credit_notes);
      }
    },
  });

  function call() {
    mutation_get_credits.mutate({
      url: `${process.env.BACKEND_URL}${get_credit_notes_api_path}`,
      query: {
        customer_id: customer_id,
        unused_credits: true,
      },
    });
  }

  useEffect(() => {
    if (customer_id) {
      call();
    }
  }, [customer_id]);

  // console.log(customer_id)
  // console.log(credits_available);

  return (
    <div>
      <table className="w-full">
        <tbody>
          {/* head */}

          <tr className=" bg-[#F1F2F3] dark:text-dark-light dark:bg-dark rounded-3xl">
            <th className="px-3 py-2 text-sm font-normal text-left font-inter">
              Credit Info
            </th>
            <th className="px-3 py-2 text-sm font-normal text-left font-inter">
              Date Credited
            </th>
            <th className="px-3 py-2 text-sm font-normal text-left font-intert">
              Amount
            </th>

            <th className="py-2 text-sm font-normal text-rightpx-3 font-inter"></th>
          </tr>

          {/* head */}
          {/* rows start */}

          {credits_available?.map((obj, index) => {
            return (
              <>
                <tr className="border-b border-slate-200">
                  <th className="text-left px-3 py-1 text-[15px] font-normal font-inter">
                    {obj?.inv_ID || "CN"}{" "}
                  </th>
                  <th className="text-left px-3 py-1 text-[15px] font-normal font-inter">
                    {obj?.createdAt
                      ? convert_date(obj?.createdAt)
                      : null}
                    
                  </th>
                  <th className="text-left px-3 py-1 text-[15px] font-normal font-intert">
                    £{obj?.remaining_credit_amount}
                  </th>

                  <th className="text-left  py-3 text-[15px] font-normal font-inter">
                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        handle_apply_to_invoice(
                          obj?.id,
                          obj?.remaining_credit_amount,
                          obj?.cn_ID
                        )
                      }
                    >
                      Apply to Invoice
                    </button>
                  </th>
                </tr>
              </>
            );
          })}

          {/* rows end */}
        </tbody>
      </table>
    </div>
  );
};

export default Credits_available;
