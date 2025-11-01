import React from "react";
import Deporte from "./proyecto/Deporte";
import Nota  from "./proyecto/Nota";

const App: React.FC = () => {
  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <p>“cuando escalo una montaña en mi mente ya he fracasado entonces empiezo a subir.”</p>
      <h2>Juan Carlos Cortez Vasquez.
        Nelson Diego Mercado Aquino.
      </h2>
      <hr />
      <Deporte />
      <hr />
      <Nota valor={10} />
    
    </div>
  );
}

export default App;
