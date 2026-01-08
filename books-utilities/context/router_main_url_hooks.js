import React, { useState } from "react";
import main_url_hook from "./main_url_states";


export default function router_main_url_hook() {
  const {main_url} = main_url_hook()
  const router_main_url = `/books${main_url}`
  return { router_main_url };
}
