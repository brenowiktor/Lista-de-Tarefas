import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

describe('NovaTarefa', () => {
  const setup = () => {
    const onAdicionar = jest.fn();
    render(<NovaTarefa onAdicionar={onAdicionar} />);
    return {
      onAdicionar,
      input: screen.getByLabelText('Nova tarefa'),
      botao: screen.getByRole('button', { name: 'Adicionar' }),
    };
  };

  it('renderiza o input vazio e o botão desabilitado', () => {
    const { input, botao } = setup();
    expect(input).toHaveValue('');
    expect(botao).toBeDisabled();
  });

  it('envia o texto sem espaços sobrando e limpa o input', () => {
    const { input, botao, onAdicionar } = setup();
    fireEvent.change(input, { target: { value: '  Ler documentação  ' } });
    fireEvent.click(botao);
    expect(onAdicionar).toHaveBeenCalledWith('Ler documentação');
    expect(input).toHaveValue('');
  });

  it('não envia texto só com espaços', () => {
    const { input, onAdicionar } = setup();
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(input.closest('form')!);
    expect(onAdicionar).not.toHaveBeenCalled();
  });
});
