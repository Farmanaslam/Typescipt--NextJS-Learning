import { createContext, useEffect, useState } from "react";

const ThemeContext=createContext();
export const ThemeContextProvider=({children})=>{
    const defaultTheme=localStorage.getItem("appTheme")||"Light";
    const [theme,setTheme]=useState(defaultTheme);
    useEffect(()=>{
     localStorage.setItem("appTheme",theme);
    },[theme])
    const changeTheme=()=>{
        setTheme((theme)=>(theme==="Light"?"Dark":"Light"))
    }
    return <ThemeContext.Provider value={{theme,changeTheme}}>
        {children}
    </ThemeContext.Provider>
}

export default ThemeContext;