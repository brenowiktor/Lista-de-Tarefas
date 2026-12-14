'use client';

import { useState, type FormEvent } from 'react';

interface Props {
  onAdicionar: (titulo: string) => void;
}

export default function NovaTarefa({ onAdicionar }: Props) {
  const [titulo, setTitulo] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const texto = titulo.trim();
    if (!texto) return;
    onAdicionar(texto);
    setTitulo('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="titulo">Nova tarefa</label>
      <input id="titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <button type="submit" disabled={!titulo.trim()}>Adicionar</button>
    </form>
  );
}
