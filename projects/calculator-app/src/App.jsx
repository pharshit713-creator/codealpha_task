import { useState } from "react";
import styles from "./App.module.css";
import ButtonContainer from "./components/ButtonContainer";
import Display from "./components/Display";
function App() {
  const [calVal, setCalVal] = useState("");
  const pressButtonClick = (buttonText) => {
    if (buttonText === "c") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result = eval(calVal);
      setCalVal(result);
       } else if (buttonText === "%") {
    const result = Number(calVal) / 100;
    setCalVal(result.toString());
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };
  return (
    <div className={styles.calculator}>
      <Display displayValue={calVal}></Display>
      <ButtonContainer onButtonClick={pressButtonClick}></ButtonContainer>
    </div>
  );
}
export default App;
