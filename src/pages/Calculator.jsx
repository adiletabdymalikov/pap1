import { useState } from "react";

const TemperatureConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("C");
  const [toUnit, setToUnit] = useState("F");
  const [result, setResult] = useState("");

  function convert() {
    const num = parseFloat(value);

    if (isNaN(num)) {
      setResult("Ошибка: введите число");
      return;
    }

    let tempInC = 0;
 
    // Приводим всё к Цельсию
    if (fromUnit === "C") tempInC = num;
    if (fromUnit === "F") tempInC = ((num - 32) * 5) / 9;
    if (fromUnit === "K") tempInC = num - 273.15;

    let output = 0;

    // Конвертация из Цельсия в нужную единицу
    if (toUnit === "C") output = tempInC;
    if (toUnit === "F") output = (tempInC * 9) / 5 + 32;
    if (toUnit === "K") output = tempInC + 273.15;

    setResult(output.toFixed(2));
  }

  return (
    <>
      <h3>Temperature Converter</h3>

      Enter Temperature:
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <br />

      Degree:
      <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
        <option value="C">°C</option>
        <option value="F">°F</option>
        <option value="K">K</option>
      </select>

      <br />

      Convert In:
      <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
        <option value="C">Celsius (°C)</option>
        <option value="F">Fahrenheit (°F)</option>
        <option value="K">Kelvin (K)</option>
      </select>

      <br />

      <button onClick={convert}>Convert</button>

      <br />
      Result: {result}
    </>
  );
};

export default TemperatureConverter; 