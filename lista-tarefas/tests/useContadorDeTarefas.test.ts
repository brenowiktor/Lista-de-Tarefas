import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import type { Tarefa } from '@/types/tarefa';

describe('useContadorDeTarefas', () => {
  it('retorna 0 para lista vazia', () => {
    const { result } = renderHook(() => useContadorDeTarefas([]));
    expect(result.current).toBe(0);
  });

  it('atualiza o valor quando a lista muda', () => {
    const inicial: Tarefa[] = [{ id: 1, titulo: 'A' }];
    const { result, rerender } = renderHook((lista) => useContadorDeTarefas(lista), {
      initialProps: inicial,
    });
    expect(result.current).toBe(1);

    rerender([...inicial, { id: 2, titulo: 'B' }]);
    expect(result.current).toBe(2);
  });
});