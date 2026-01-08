"use client";

import { DropDownDownArrow } from "@/books-utilities/components/global/SVGS/AllSvgs";
import React, { useEffect, useRef, useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";

const Rc_payment_dropdowns = ({
  func,
  product,
  index,
  options,
  defaultValue,
  className,
  placeholder,
  set_func
}) => {
  const [isopen, setIsopen] = useState(false);
  const divref = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(()=>{

    if(defaultValue){
      set_func(defaultValue)
    }
  },[defaultValue])

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="relative cursor-pointer w-full flex flex-col">
      
        <div
          ref={divref}
          onClick={() => {
            setIsopen(!isopen);
          }}
          className={
            className
              ? className
              : "flex justify-center w-full border  p-1 items-center"
          }
        >
          {defaultValue || <><span className="text-light_grey">{placeholder}</span></> }
          <span>{DropDownDownArrow}</span>
        </div>
        {/* drop down */}
        {isopen ? (
          <>
            <div className="absolute top-[90%] z-20 right-0 p-1 m-1 bg-white dark:bg-black shadow-md rounded-md w-full">
              {/* search */}
              <div className="w-full">
                {filteredOptions?.map((option) => {
                  return (
                    <>
                      <p
                        id="option"
                        onClick={() => {
                            set_func(option);
                            setIsopen(false);
                        }}
                        className="p-2 my-1 text-[12px] hover:bg-primary rounded-[6px] hover:text-white "
                      >
                        {option}
                      </p>
                    </>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <></>
        )}
      </div>

      <OutsideClickHandler
        onOutsideClick={(event) => {
          if (
            isopen == true &&
            !divref.current.contains(event.target) &&
            event.target.id != "option"
          ) {
            setIsopen(false);
          }
        }}
      ></OutsideClickHandler>
    </>
  );
};

export default Rc_payment_dropdowns;
