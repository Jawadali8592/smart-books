import React, { useState } from "react";
import { current_company_state } from "./store";

export default function current_company_hook() {
  // const [index, setIndex] = useState(null);
  const current_company = current_company_state((state) => state.company);

  const set_current_company = current_company_state((state) => state.set_company);

  return { current_company, set_current_company };
}