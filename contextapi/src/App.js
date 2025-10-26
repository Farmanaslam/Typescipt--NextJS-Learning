import logo from "./logo.svg";
import "./App.css";
import ChangeThemeButton from "./components/ChangeThemeButton";
import Test from "./components/Test";
import Temp from "./components/Temp";
import ThemeContext, { ThemeContextProvider } from "./context/ThemeContext";
import { Main } from "./components/Main";
import { LangContextProvider } from "./context/LangContext";

import Footer from "./components/Footer";
import { useContext } from "react";
import Container from "./components/Container";
function App() {
  return (
    <div className>
      <LangContextProvider>
        <ThemeContextProvider >
          {/* <ChangeThemeButton />
          {/* <Test />
        <Temp/> 
          <Main />
          <Footer /> */}
          <Container />
        </ThemeContextProvider>
      </LangContextProvider>
    </div>
  );
}

export default App;
