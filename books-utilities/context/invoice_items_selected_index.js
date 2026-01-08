import React,{useState} from "react";
import { selected_item_index_state } from "./store";

export default function invoice_items_selected_index_hook() {
  // const [index, setIndex] = useState(null);

  const setIndex = selected_item_index_state(
    (state) => state.set_index
  );
  const index = selected_item_index_state((state) => state.index);
  return { index, setIndex };
}
