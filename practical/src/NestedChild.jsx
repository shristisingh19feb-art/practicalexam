import React, { useContext } from "react";
import UserContext from "./UserContext";


function NestedChild() {
  // Consume Context Data
  const user = useContext(UserContext);

  return (
    <div>
      <h4>Nested Child Component</h4>
      <p>Welcome, {user}!</p>
    </div>
  );
}

export default NestedChild;