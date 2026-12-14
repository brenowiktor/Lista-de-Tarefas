import { render, screen, fireEvent } from '@testing-library/react';
import Page from '@/app/page';

describe('Page', () => {
  it('renderiza o título, as tarefas e o total', async () => {
    // Server Component assíncrono: resolvemos antes de renderizar
    render(await Page());

    expect(screen.getByRole('heading', { name: 'Minhas tarefas' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Total de tarefas: 2')).toBeInTheDocument();
  });

  it('adiciona uma tarefa e atualiza o total', async () => {
    render(await Page());

    fireEvent.change(screen.getByLabelText('Nova tarefa'), { target: { value: 'Publicar no GitHub' } });
    fireEvent.click(screen.getByRole('button', { name: 'Adicionar' }));

    expect(screen.getByText('Publicar no GitHub')).toBeInTheDocument();
    expect(screen.getByText('Total de tarefas: 3')).toBeInTheDocument();
  });
});
