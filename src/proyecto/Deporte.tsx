import React from "react";

const Deporte: React.FC = () => {
  const deportes = ["Arqueria", "Futbol", "Ajedrez",];

  return (
    <div>
      <h3>Mis deportes favoritos son:</h3>
      <ul>
        {deportes.map((deporte, index) => (
          <li key={index}>{deporte}</li>
        ))}
      </ul>
    </div>
  );
};

export default Deporte;