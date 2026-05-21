import { useState } from "react";

export function Caja() {
  const [color, setColor] = useState("");

  const cambiarRojo = () => {
    setColor("red");
  };

  const cambiarAzul = () => {
    setColor("blue");
  };
  const cambiarVerde = () => {
    setColor("green");
  };
  const reset = () => {
    setColor("white");
  };

  return (
    <>
      <div
        style={{
          height: "200px",
          width: "200px",
          border: "1px solid black",
          margin: "auto",
          backgroundColor: color,
          marginTop: "100px",
        }}
      ></div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          height: "50px",
          gap: "5px",
          marginTop: "10px",
        }}
      >
        <button onClick={cambiarRojo}>Rojo</button>
        <button onClick={cambiarAzul}>Azul</button>
        <button onClick={cambiarVerde}>Verde</button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
}
