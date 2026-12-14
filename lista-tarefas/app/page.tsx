import ListaDeTarefas from '@/components/ListaDeTarefas';
import { buscarTarefas } from '@/lib/tarefas';

export default async function Page() {
  const tarefas = await buscarTarefas();

  return (
    <main>
      <h1>Minhas tarefas</h1>
      <ListaDeTarefas iniciais={tarefas} />
    </main>
  );
}