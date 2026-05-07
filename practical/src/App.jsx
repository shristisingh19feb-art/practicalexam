import React from "react";
import UserContext from "./UserContext";
import Counter from "./Counter";
import Parent from "./Parent";
import "./App.css";


function App() {
  // Data to share
  const userName = "Shristi Singh";

  return (
    // Provide data to all child components
    <UserContext.Provider value={userName}>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Question1</h1>
        <Counter />
        <h1>Question2</h1>
        <Parent />
        
      
      </div>
    </UserContext.Provider>
  );
}

export default App;