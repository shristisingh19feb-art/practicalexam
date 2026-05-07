import React from "react";
import NestedChild from "./NestedChild";

function Child() {
  return (
    <div>
      <h3>Child Component</h3>
      <NestedChild />
    </div>
  );
}

export default Child;