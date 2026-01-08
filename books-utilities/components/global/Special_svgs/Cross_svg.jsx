import React from "react";

const Cross_svg = ({color}) => {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="24"
        fill="none"
        viewBox="0 0 25 24"
      >
        <path
          stroke={`${color ? color : "#252525"}`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M7.258 17.243L12.5 12l5.243 5.243m0-10.486L12.5 12 7.258 6.757"
        ></path>
      </svg>
    </>
  );
};

export default Cross_svg;
