import React, { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:3001/add-name", {
        name: name,
      });

      setMessage(res.data.message);
    } catch (error) {
      setMessage("Erreur serveur");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Ajouter un nom</h1>

      <input
        type="text"
        placeholder="Entre un nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>Envoyer</button>

      <p>{message}</p>
    </div>
  );
}

export default App;