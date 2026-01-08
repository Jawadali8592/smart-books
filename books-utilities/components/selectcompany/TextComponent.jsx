import { loggeduser } from "@/books-utilities/utils/Logged_user";
import React from "react";

const TextComponent = async () => {
  let user_session = await loggeduser();

  return (
    <div>
      <h2 className="text-[14px] md:text-[20px] font-bold font-helvatica">
        Hi{","} {user_session?.user?.firstname.toUpperCase() ?? ""}
      </h2>
      <p className="text-xs text-slate-400 font-helvatica leading-[130%] mt-2.5">
        You are a part of the following organisations. Go to the organisation
        which you wish to access now.
      </p>
    </div>
  );
};

export default TextComponent;
