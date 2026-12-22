# Relatório de avaliação heurística — Projeto 1 (frontend de Livros e Playlists)

- **Sistema avaliado:** `frontend/` rodando em `http://localhost:5500` com a API de `backend/` em `http://localhost:3000`
- **Navegador:** Chrome (Lighthouse 13.8.0, Desktop, só Accessibility, janela anônima)
- **Tarefas usadas na avaliação:** cadastrar livro, editar livro, criar playlist, editar playlist, remover playlist, remover livro (com e sem playlists), cadastrar livro repetido, enviar formulário vazio.

## Lighthouse (acessibilidade)

| Momento | Nota | Evidência |
|---|---|---|
| Antes das correções | 100 | ![Lighthouse antes](docs/s6/lighthouse-antes.png) |
| Depois das correções | 100 | ![Lighthouse depois](docs/s6/lighthouse-depois.png) |

A nota 100 não encerra a avaliação: o Lighthouse não percebe os problemas 1 e 2 abaixo, que só aparecem ao usar a tela com o teclado.

## Teste do teclado

Só Tab, Shift+Tab e Enter, sem mouse.

- A ordem do Tab é lógica: campos de livro, botão Cadastrar, Editar/Remover de cada linha, campos de playlist, botão Criar playlist.
- Todo campo e botão recebe foco e o foco aparece.
- Enter envia os formulários e aciona Editar e Remover.
- **Onde falha:** depois de remover uma linha, o foco some (problema 1). Os botões "Editar" e "Remover" se repetem em todas as linhas e soam iguais (problema 3).

## Problema 1: depois de remover, o foco desaparece

- **Onde:** tabelas de Livros e de Playlists, botão "Remover"
- **O que observei:** com o teclado, apertei Enter em "Remover" e confirmei. A linha sumiu, apareceu "Livro removido." e nenhum elemento ficou com foco. O Tab seguinte recomeça do topo da página.
- **Heurística violada:** H1 Visibilidade do estado do sistema (e item de SPA: foco depois de uma ação)
- **Gravidade:** 3
- **Correção proposta:** depois da remoção, mover o foco para o título da seção (`<h2>` com `tabindex="-1"`).
- **Evidência:** ![Tela após remover, sem foco em nada](docs/s6/p1.png)

## Problema 2: a mensagem de erro aparece fora da tela

- **Onde:** formulário de Playlists (parte de baixo da página), mensagem global no topo
- **O que observei:** com a página rolada até o formulário de Playlists, enviei "ID do usuário" = 0. Nada aconteceu na tela visível. O aviso "Informe o ID do usuário (inteiro positivo)." foi para o topo da página, fora da janela. Quem olha só para o formulário acha que o botão não funciona.
- **Heurística violada:** H1 Visibilidade do estado do sistema, H9 Ajudar a reconhecer e corrigir erros
- **Gravidade:** 3
- **Correção proposta:** trazer o aviso para a área visível quando ele aparece (`scrollIntoView`).
- **Evidência:** ![Formulário de playlists com erro, sem aviso à vista](docs/s6/p4.png)

## Problema 3: botões "Editar" e "Remover" iguais em todas as linhas

- **Onde:** colunas "Ações" das duas tabelas
- **O que observei:** cada linha tem os botões "Editar" e "Remover" com o mesmo texto. Um leitor de tela, ou quem navega só por Tab, ouve "Remover, botão" várias vezes sem saber de qual livro ou playlist.
- **Heurística violada:** H6 Reconhecer em vez de lembrar (acessibilidade: nome do controle sem contexto, WCAG 2.4.6 e 2.5.3)
- **Gravidade:** 2
- **Correção proposta:** dar um nome acessível único, por exemplo `aria-label="Remover o livro Dom Casmurro"`.
- **Evidência:** ![Duas tabelas com botões repetidos](docs/s6/p1.png)

## Problema 4: a confirmação de remoção mostra só um número

- **Onde:** janela que abre ao clicar em "Remover" um livro ou uma playlist
- **O que observei:** a janela pergunta "Remover o livro #2?". A pessoa precisa lembrar qual título tem o número 2. Para playlist, "Remover a playlist #1?" não diz de qual livro. A janela também não explica que a ação não pode ser desfeita.
- **Heurística violada:** H5 Prevenção de erros, H6 Reconhecer em vez de lembrar
- **Gravidade:** 2
- **Correção proposta:** mostrar o título (`Remover "Vidas Secas"? Não dá para desfazer.`) ou trocar o `confirm()` por um "desfazer".
- **Evidência:** a janela nativa não sai em captura de tela. Ver a mesma tabela em ![Tabela de livros](docs/s6/p1.png).

## Problema 5: "Usuário #1" e o campo "ID do usuário" sem explicação

- **Onde:** formulário e tabela de Playlists
- **O que observei:** o campo pede um "ID do usuário" numérico, mas o sistema não tem tela de usuários. A tabela mostra "#1" na coluna Usuário. Não dá para saber quem é, nem qual número é válido (0 dá erro só depois de enviar).
- **Heurística violada:** H2 Correspondência entre o sistema e o mundo real, H10 Ajuda e documentação
- **Gravidade:** 1
- **Correção proposta:** texto de ajuda sob o campo ("número inteiro maior que 0") e `<caption>`/rótulo na tabela.
- **Evidência:** ![Playlists com Usuário #1](docs/s6/p4.png)

## Itens de SPA

| Item | Resultado |
|---|---|
| Estado de carregamento | Existe um spinner por seção e ele some quando a lista chega. Não é anunciado a leitores de tela (sem `role="status"`). |
| Região `aria-live` | `#aviso` tem `role="status" aria-live="polite"`. O aviso é anunciado, mas ficava fora da tela (problema 2). |
| Foco depois de uma ação | Falhava na remoção (problema 1). Ao editar, o foco vai para o primeiro campo, o que está certo. |

## Correções feitas

| Problema | Commit | O que mudou |
|---|---|---|
| 1 | `eb722d9` | `frontend/index.html` e `frontend/js/main.js`: títulos das seções com `tabindex="-1"` e foco neles após remover |
| 2 | `10fdc6b` | `frontend/js/ui/aviso.js`: `scrollIntoView({ block: 'nearest' })` ao mostrar o aviso |

Depois da correção, repeti o teste: remover uma playlist deixa o foco no título "Playlists", e o erro de ID inválido aparece no topo da janela mesmo com a página rolada.
Evidências: ![Foco após remover](docs/s6/p1-depois.png) ![Aviso visível](docs/s6/p4-depois.png)

## Resumo

O Lighthouse deu 100 antes e depois, mas o uso real mostrou cinco problemas, dois deles de gravidade 3 e ligados a SPA (foco e aviso fora da tela). Corrigi esses dois. Os três para o Projeto 2 são: nomes acessíveis únicos nos botões de cada linha (problema 3), confirmação de remoção com o nome do item ou "desfazer" (problema 4) e ajuda no campo de usuário (problema 5).
