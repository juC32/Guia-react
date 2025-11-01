import React, { useState } from "react";

interface NotaProps {
  valor: number;
}

const Nota: React.FC<NotaProps> = ({ valor }) => {
  const [mensaje, setMensaje] = useState<string>("");

  const procesarNota = () => {
    if (valor >= 0 && valor <= 6.9) {
      setMensaje("Nota Reprobada");
    } else if (valor >= 7 && valor <= 10) {
      setMensaje("Nota Aprobada");
    } else {
      setMensaje("Nota Incorrecta");
    }
  };

  return (
    <div>
      <h3>Nota: {valor}</h3>
      <button onClick={procesarNota}>Procesar Nota</button>
      <p>{mensaje}</p>
    </div>
  );
};

export default Nota;