import type { Tarefa } from '@/types/tarefa';

const tarefas: Tarefa[] = [
  { id: 1, titulo: 'Estudar Next.js' },
  { id: 2, titulo: 'Escrever testes' },
];

export function buscarTarefas(): Promise<Tarefa[]> {
  return Promise.resolve(tarefas);
}
