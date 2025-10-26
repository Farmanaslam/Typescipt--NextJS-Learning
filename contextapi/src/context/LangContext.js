import { createContext, useState } from "react";

const LangContext=createContext();
export const LangContextProvider=({children})=>{
    const [lang,setLang]=useState("EN");    
const changeLang=()=>{
    setLang((lang)=>(lang==="EN"?"HIN":"EN"))
}
return(
<LangContext.Provider value={{lang,changeLang}}>
        {children}
    </LangContext.Provider>)
}   

export default LangContext;