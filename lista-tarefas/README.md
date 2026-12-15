# Lista de tarefas

Aplicação em Next.js 15 (App Router) com TypeScript, testada com Jest e Testing Library.

- `app/page.tsx` (Server Component) carrega as tarefas de um arquivo local (`lib/tarefas.ts`) e as passa para um componente cliente.
- `components/NovaTarefa.tsx` é o formulário controlado para adicionar tarefas.
- `hooks/useContadorDeTarefas.ts` retorna o número atual de tarefas.

## Pré-requisitos

Node.js 18.18 ou superior e npm.

## Instalação

    git clone https://github.com/brenowiktor/Lista-de-Tarefas.git
    cd Lista-de-Tarefas/lista-tarefas
    npm install

## Executar a aplicação

    npm run dev

Abra http://localhost:3000 no navegador.

Para gerar a versão de produção:

    npm run build
    npm start

## Executar os testes

    npm test

Para ver a cobertura:

    npm run test:coverage

## Estrutura

    app/          páginas (equivalente a "pages" no App Router)
    components/   NovaTarefa e ListaDeTarefas
    hooks/        useContadorDeTarefas
    lib/          dados locais das tarefas
    types/        tipos TypeScript
    tests/        testes unitários

As tarefas adicionadas ficam apenas em memória e somem ao recarregar a página.
