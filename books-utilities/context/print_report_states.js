

import React,{useState} from "react";
import { print_report } from "./store";

export default function print_report_hook() {
  // const [index, setIndex] = useState(null);
  const current_print_report = print_report((state) => state.print);

  const set_current_print_report = print_report(
    (state) => state.set_print_report
  );

  return { current_print_report, set_current_print_report };
}
