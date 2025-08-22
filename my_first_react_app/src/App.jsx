import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import MyFirstComponent from "./components/MyFirstComponent.jsx";
import MySecondComponent from "./components/MySecondComponent.jsx";
import ComponentSummaryAboutYou from "./components/ComponentSummaryAboutYou.jsx";
import AboutMeList from "./components/AboutMeList.jsx";

function App() {
  return (
    <>
      <MyFirstComponent />
      <MySecondComponent />
      <ComponentSummaryAboutYou name="Guilherme" age={99} profession="Developer" teste="Teeste">
      <AboutMeList linha1="Linha 1!" linha2="Linha 2!" linha3="Linha 3!" linha4="Linha 4!"/>
      </ComponentSummaryAboutYou>
    </>
  );
}

export default App;
