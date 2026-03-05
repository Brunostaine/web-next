'use client'

import { useState } from "react";

export default function Button() {

  const [nome, setNome] = useState('Sem Nome')

  function handleChangeName() {
    setNome('Bruno')
  }
  return (
    <div>
      <button onClick={handleChangeName} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Alterar nome
      </button>
      <h3>Nome: {nome}</h3>
    </div>
  );
}