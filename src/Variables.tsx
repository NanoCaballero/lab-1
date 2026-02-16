import React from "react";

export const Variables = () => {
  const nombre = "Bernardo";
  const semestre = 8;

  return (
    <div>
      <h1>Componente con Variables</h1>
      <p>Nombre: {nombre}</p>
      <p>Semestre: {semestre}</p>
    </div>
  );
};
