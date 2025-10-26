import React, { useState, useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import LangContext from "../context/LangContext";

const ChangeThemeButton = () => {
  const { theme, changeTheme } = useContext(ThemeContext);
  const { lang, changeLang } = useContext(LangContext);
  return (
    <>
      <h1>Header</h1>
      <p>Theme: {theme}</p>
      <p>Lang: {lang}</p>
      <button onClick={changeTheme}>Change :{theme} </button>
      <button onClick={changeLang}>Change :{lang} </button>
    </>
  );
};
export default ChangeThemeButton;
