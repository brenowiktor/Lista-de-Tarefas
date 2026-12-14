'use client';

import { useState } from 'react';
import NovaTarefa from './NovaTarefa';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import type { Tarefa } from '@/types/tarefa';

export default function ListaDeTarefas({ iniciais }: { iniciais: Tarefa[] }) {
  const [tarefas, setTarefas] = useState(iniciais);
  const total = useContadorDeTarefas(tarefas);

  function adicionar(titulo: string) {
    setTarefas((atuais) => [...atuais, { id: Date.now(), titulo }]);
  }

  return (
    <>
      <NovaTarefa onAdicionar={adicionar} />
      <p>Total de tarefas: {total}</p>
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>{tarefa.titulo}</li>
        ))}
      </ul>
    </>
  );
}