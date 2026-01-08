"use client";
import React from "react";
import { useEffect } from "react";
import { exitCross } from "@/books-utilities/components/global/SVGS/AllSvgs";

const Payment_number_modal = ({
  children,
  my_show_modal,
  my_set_show_modal,
  label,
  maxWidth,
}) => {
  const show_modal = my_show_modal;
  const set_show_modal = my_set_show_modal;

  useEffect(() => {
    if (show_modal) {
      window.document.body.style.overflow = "hidden";
    } else {
      window.document.body.style.overflow = "visible";
    }
  }, [show_modal]);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center bg-black/50 transition-opacity  duration-500 ${
        show_modal ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div
        className={`w-full ${
          maxWidth && maxWidth
        } bg-white  h-fit rounded-xl overflow-hidden shadow-lg mt-10 transition-transform duration-700 ease-in-out ${
          show_modal ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2 xrounded-t-xl bg-pink">
          <h3 className="font-semibold text-md">{label}</h3>
          <span
            onClick={() => set_show_modal(false)}
            className="cursor-pointer "
          >
            {exitCross}
          </span>
        </div>

        {children}
      </div>
    </div>
  );
};

export default Payment_number_modal;
