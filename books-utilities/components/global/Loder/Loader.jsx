"use client"
import React, { useEffect, useState } from "react";
import { lodersvg } from "./loder";
import Books_loder from "./Books_loder";

const Loader = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <>
      {/* <div id="loader" className="loader"> */}
      {/* <div className={animate ? "loder" : ""}>{lodersvg}</div> */}
      <div className="w-[60px]">
        <Books_loder />
      </div>
      {/* </div> */}
    </>
  );
};

export default Loader;
