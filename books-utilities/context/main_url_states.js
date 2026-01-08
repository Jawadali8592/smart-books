import React, { useState } from "react";
import { main_url_state } from "./store";

export default function main_url_hook() {
  // const [index, setIndex] = useState(null);
  const main_url = main_url_state((state) => state.url);

  const set_main_url = main_url_state((state) => state.set_main_url);

  return { main_url, set_main_url };
}
