

import React,{useState} from "react";
import { mileage_rate } from "./store";

export default function mileage_rate_hook() {

  const current_mileage_rate = mileage_rate((state) => state.rate);

  const set_current_mileage_rate = mileage_rate(
    (state) => state.set_mileage_rate
  );

  return { current_mileage_rate, set_current_mileage_rate };
}
