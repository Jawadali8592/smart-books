

import React,{useState} from "react";
import { exchange_rate } from "./store";

export default function exchange_rate_hook() {
  // const [index, setIndex] = useState(null);
  const current_exchange_rate = exchange_rate((state) => state.rate);

  const set_current_exchange_rate = exchange_rate(
    (state) => state.set_exchange_rate
  );

  return { current_exchange_rate, set_current_exchange_rate };
}
