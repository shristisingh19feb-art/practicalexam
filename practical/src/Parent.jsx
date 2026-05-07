import React from "react";
import Child from "./Child";

function Parent() {
  return (
    <div className="container">
      <h1>React Context API Example</h1>
      <h2>Parent Component</h2>
      <Child />
    </div>
  );
}

export default Parent;