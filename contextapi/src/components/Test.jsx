import React, { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

const Test = () => {
    const data=useContext (ThemeContext);
    console.log('Data2',data);
  return <div>Test</div>;
};
export default Test;