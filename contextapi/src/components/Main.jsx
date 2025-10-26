import React, { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import  LangContext from "../context/LangContext";
export const Main = () => {
  const { theme, changeTheme } = useContext(ThemeContext);
  const { lang, changeLang } = useContext(LangContext);

  return (
    <div>
      <hr />
      <h1>Main</h1>
      <p>Theme: {theme}</p>
      <p>Lang: {lang}</p>
      <button onClick={changeTheme}>Change: {theme}</button>
      <button onClick={changeLang}>Change: {lang}</button>
    </div>
  );
};
