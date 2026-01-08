import React from "react";
import Books_loder from "./Books_loder";

export default function Routing_loader() {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div style={{ width: "20vw" }}>
        <Books_loder />
      </div>
      {/* {lodersvg} */}
    </div>
  );
}
