import { useState } from "react";

const Calculator = () => {
  
  let [num, setNum] = useState(0);
  let [num2, setNum2] = useState(0);
  let [sum, setSum] = useState(0);
  let [name, setName] = useState();

  function plus() {
    setSum(parseFloat(num) + parseFloat(num2));
    setName("John");
  }
  function minus() {
    setSum(parseFloat(num) - parseFloat(num2));
    setName("John");
  }
  function multiply() {
    setSum(parseFloat(num) * parseFloat(num2));
    setName("John");
  }
  function divide() {
    setSum(parseFloat(num) / parseFloat(num2));
    setName("John");
  }

 
  let [consumption, setConsumption] = useState(0); 
  let [distance, setDistance] = useState(0);       
  let [price, setPrice] = useState(0);             
  let [fuelCost, setFuelCost] = useState(0);       

  function calcFuel() {
    const liters = (parseFloat(consumption) / 100) * parseFloat(distance);
    const total = liters * parseFloat(price);
    setFuelCost(total.toFixed(2)); 
  }

  return (
    <>
      <h3>Обычный калькулятор</h3>
      <input type="text" onChange={(e) => setNum(e.target.value)} />
      <input type="text" onChange={(a) => setNum2(a.target.value)} />
      <br />
      Сумма: {sum} <br />
      <button onClick={minus}>-</button>
      <button onClick={plus}>+</button>
      <button onClick={multiply}>*</button>
      <button onClick={divide}>/</button>
      <br />
      {name}

      <hr />

      <h3>Калькулятор топлива</h3>

      Расход (л/100км):  
      <input type="text" onChange={(e) => setConsumption(e.target.value)} /> <br />

      Дистанция (км):  
      <input type="text" onChange={(e) => setDistance(e.target.value)} /> <br />

      Цена за литр (€):  
      <input type="text" onChange={(e) => setPrice(e.target.value)} /> <br />

      <button onClick={calcFuel}>Рассчитать стоимость</button>

      <br />
      Итог: {fuelCost} €
    </>
  );
};

export default Calculator;