# Telas do Projeto 1 (S4)

Front: `npx http-server -p 5500 -c-1` em `frontend/` · API: `npm run dev` em `backend/`

| Lista | Estado | Como provocar | O que aparece |
|---|---|---|---|
| Livros | carregando | Network → throttling 3G → F5 | spinner "Carregando livros…" |
| Livros | vazio | API recém-iniciada | "Nenhum livro ainda…" |
| Livros | erro | Ctrl+C na API → F5 | "Não consegui falar com a API…" + Tentar de novo |
| Livros | sucesso | cadastrar "Dom Casmurro" / "Machado de Assis" | tabela com 1 linha |
| Livros | erro de regra (409) | cadastrar o mesmo título e autor de novo | aviso "Já existe um livro com este título e autor" |
| Livros | erro de regra (409) | remover um livro que tem playlist | aviso "Remova as playlists deste livro antes de removê-lo" |
| Playlists | carregando | Network → throttling 3G → F5 | spinner "Carregando playlists…" |
| Playlists | vazio | sem playlists | "Nenhuma playlist ainda…" |
| Playlists | erro | Ctrl+C na API → F5 | "Não consegui falar com a API…" + Tentar de novo |
| Playlists | sucesso | escolher um livro e usuário 1 | tabela com o título do livro |
| Playlists | erro de regra (400) | usuário vazio, 0 ou negativo | aviso "Informe o ID do usuário (inteiro positivo)." (validação do front; o back responde 400) |

## Camadas
- api: `js/api.js` · services: `js/services/` · state: `js/state/store.js` · ui: `js/ui/`
