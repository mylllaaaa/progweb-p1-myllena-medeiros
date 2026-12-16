# S6 · Parte A — Achados no painel de clientes

Avaliadora: Myllena Medeiros

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido em |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST" | 2 (mundo real) | 3 | Conserto 3 |
| 2 | Título da página | Aparece "SISBANK :: MÓDULO CAD_CLI v0.3" e a aba do navegador fica sem nome | 2 (mundo real) | 2 | Conserto 1 |
| 3 | Campos do formulário | Os campos mostram "nm_cliente", "nr_doc", "ds_email" (nomes de banco de dados) e não há rótulo visível | 2 (mundo real) | 3 | Conserto 3 |
| 4 | Faixa do topo | Mostra "store v0.3 \| req: 0 \| env=dev \| build 2026-11", que só interessa a quem desenvolve | 8 (minimalista) | 2 | Conserto 3 |
| 5 | Tabela de clientes | Colunas "id", "nm", "doc", "email"; o CPF aparece como 11 números colados | 2 (mundo real) | 2 | Conserto 3 |
| 6 | Cadastro de cliente | Clico em "POST" e nada acontece por quase 1 segundo; não aparece "Salvando…" nem o botão trava | 1 (status do sistema) | 3 | Conserto 3 |
| 7 | Cadastro com erro | Aparece só "Erro 422" ou "Erro 409", em letra minúscula no canto de baixo, e some em 2 segundos | 9 (diagnosticar o erro) | 4 | Conserto 3 |
| 8 | Cadastro com sucesso | O formulário esvazia e a lista muda depois de um tempo, sem nenhuma mensagem de confirmação | 1 (status do sistema) | 3 | Conserto 3 |
| 9 | Campo CPF | Não diz que são só números, sem pontos nem traço; o erro aparece só depois de enviar | 10 (ajuda) | 3 | Conserto 3 |
| 10 | Remover cliente | O "✕" apaga a linha na hora, sem confirmação e sem desfazer | 5 (prevenção de erros) | 4 | Conserto 3 |
| 11 | Botões de ação da linha | "alt" (editar) e "✕" (remover) são abreviações; o "✕" é verde, e o botão de salvar é vermelho | 4 (consistência) | 3 | Conserto 3 |
| 12 | Edição de cliente | Ao clicar em "alt", os dados vão para o formulário, mas nada diz que estou editando; não há como cancelar | 3 (controle do usuário) | 3 | Conserto 3 |
| 13 | Texto da tela | Letras cinza-claras sobre fundo claro (títulos, tabela, placeholders) e de 10 a 13 px: difíceis de ler | 8 (minimalista) / WCAG P | 3 | Conserto 2 |
| 14 | Teclado | Não aparece nenhum contorno de foco; o Tab nunca chega no "POST" nem no "✕"; Enter nos campos não envia | 7 (flexibilidade) / WCAG O | 4 | Consertos 2 e 3 |
| 15 | Zoom da página | Não consigo ampliar a página (zoom bloqueado) | WCAG P | 3 | Conserto 1 |
| 16 | Logo | A imagem não tem texto alternativo | WCAG P | 2 | Conserto 1 |
| 17 | Títulos | Os subtítulos "Registro" e "Registros (GET /clientes)" têm aparência de nível 4 logo abaixo do título principal; "GET /clientes" é jargão | 2 (mundo real) / WCAG P | 2 | Conserto 1 |
| 18 | Depois de remover | A linha some e o foco do teclado se perde | SPA | 3 | Conserto 3 |

Os problemas 6, 7, 8, 14 e 18 são específicos de SPA (carregamento, anúncio e foco) e o Lighthouse não os detecta.

## Lighthouse (Acessibilidade, Desktop)

Medido com o Lighthouse 13.8.0 (Chrome, perfil limpo e sem extensões, só Accessibility, Desktop).

- Antes dos consertos: **47**
- Depois do Passo A6 (conserto 1): **93**
- Depois do Passo A7 (conserto 2): **100**
- Depois do Passo A8 (conserto 3): **100**

Reprovações iniciais: contraste, `<title>`, `lang`, `alt` da imagem, zoom bloqueado (`user-scalable=no`), ordem dos títulos, falta de `<main>` e células sem cabeçalho na tabela.

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? **Não.** O foco é invisível; o Tab passa pelos três campos e pelos três links "alt", e nunca chega no "POST" nem no "✕"; Enter não envia.
- Depois do conserto 2 (só CSS): o foco ficou visível nos links, mas o Tab continuou sem chegar no "POST" nem no "✕", e o Enter continuou sem enviar. Nota 100 com a tela ainda impossível de usar pelo teclado.
- Depois do conserto 3: **sim.** Ordem do Tab: Nome → CPF → E-mail → Salvar cliente → Editar → Remover. Enter envia o formulário; o navegador aponta o campo obrigatório vazio; aparecem "Salvando…" e depois "Pronto: cliente Davi Melo salvo." ou o erro da API com a frase completa; o foco volta ao campo Nome; ao remover, o foco vai para o título "Clientes cadastrados".
