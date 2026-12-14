import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';

describe('useContadorDeTarefas', () => {
  it('retorna 0 para lista vazia', () => {
    // 1. executa o hook sem precisar de um componente
    const { result } = renderHook(() => useContadorDeTarefas([]));

    // 2. confere o valor retornado
    expect(result.current).toBe(0);
  });
});