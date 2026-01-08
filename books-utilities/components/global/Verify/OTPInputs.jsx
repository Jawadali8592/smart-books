"use client";
import React, { useEffect, useRef, useState } from "react";

const OTPInputs = ({ setPass_open, setOtp, otp }) => {
  const inputRef = useRef([]);

  useEffect(() => {
    if (inputRef.current[0]) {
      inputRef.current[0].focus();
    }
  }, []);

  const logOtpAsNumber = (otpArray) => {
    const otpString = otpArray.join("");
    const otpNumber = parseInt(otpString, 10);
    console.log(otpNumber);
  };

  const handleChange = (index, e) => {
    const value = e.target.value;
    // if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value !== "" && index < otp.length - 1) {
      inputRef.current[index + 1].focus();
    }

    logOtpAsNumber(newOtp);
    if (index == 3) {
      setPass_open(true);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .split("")
      .filter((char) => !isNaN(char))
      .slice(0, 4);

    const newOtp = [...otp];
    pasteData.forEach((char, index) => {
      if (index < newOtp.length) {
        newOtp[index] = char;
        if (inputRef.current[index]) {
          inputRef.current[index].value = char;
        }
      }
    });
    setOtp(newOtp);

    const nextIndex = pasteData.length < 4 ? pasteData.length : 3;
    if (inputRef.current[nextIndex]) {
      inputRef.current[nextIndex].focus();
    }

    logOtpAsNumber(newOtp);
  };

  const handleClick = (index) => {
    inputRef.current[index].select();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && otp[index] === "") {
      if (index > 0) {
        inputRef.current[index - 1].focus();
      }
    }
  };
  return (
    <div>
<div className="flex  items-center mt-[10px] mx-4 mb-[22px]">
        {otp?.map((value, index) => (
          <input
            key={index}
            ref={(input) => (inputRef.current[index] = input)}
            value={value}
            onChange={(e) => handleChange(index, e)}
            type="text"
            maxLength="1"
            onClick={() => handleClick(index)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
             className="text-primary text-[40px] font-medium text-center md:w-[64px] m-auto md:h-[64px] w-[50px] h-[50px]  [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none rounded-[5px] md:px-[12px] md:py-[16px] px-[6px] py-[8px]   border-[1px] border-[#9BADCA] outline-none bg-transparent"
          />
        ))}
      </div>
    </div>
  );
};

export default OTPInputs;
