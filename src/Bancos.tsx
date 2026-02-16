import React from "react";
import { bancos } from "./bancos.js";

export const Bancos = () => {
  return (
    <div>
      <h1>Listado de Bancos</h1>
      <ul>
        {bancos.map((a: any) => (
          <li key={a.id}>
            {a.name} - {a.country}
          </li>
        ))}
      </ul>
    </div>
  );
};
