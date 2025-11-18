# Biblioteca Móvel

Aplicativo desenvolvido como projeto final da disciplina **Programação para Dispositivos Móveis**.

O app permite buscar livros pela **Google Books API**, ver detalhes e salvar livros favoritos localmente usando **SQLite**, garantindo acesso offline.

---

## Objetivo

Demonstrar conhecimentos em desenvolvimento mobile com **React Native (Expo)**, consumo de API externa, persistência local, organização de telas e navegação com **Expo Router**.

---

## Funcionalidades

- Busca de livros pela API Google Books
- Exibição de detalhes (título, autores, descrição, capa)
- Salvamento de livros na biblioteca local (SQLite)
- Listagem de livros salvos
- Exclusão de livros salvos
- Navegação entre telas com Expo Router

---

## Estrutura do Projeto

Pasta principal: `app/`

- `app/(tabs)/index.tsx` — Tela "Meus Livros" (lista de livros salvos)
- `app/(tabs)/buscar.tsx` — Tela de busca
- `app/detalhes/[id].tsx` — Tela de detalhes do livro

Outros diretórios relevantes:

- `constants/` — Constantes do projeto (tema, etc.)
- `database/` — Configuração do SQLite e serviços (ex.: `database.ts`, `livroservice.ts`)
- `components/` — Componentes reutilizáveis
- `components/ui/` — Componentes UI (ex.: `collapsible.tsx`, `icon-symbol.tsx`)

---

## Persistência de Dados

A persistência local é feita com **SQLite**. Existe uma tabela chamada `livros` com os campos abaixo:

| Campo     | Tipo | Descrição                                 |
|-----------|------|-------------------------------------------|
| `id`      | TEXT | Identificador único (ID do Google Books)  |
| `titulo`  | TEXT | Título do livro                            |
| `autores` | TEXT | Autor(es) do livro                         |
| `capa`    | TEXT | URL da imagem da capa                      |
| `descricao`| TEXT | Descrição do livro                        |

Operações implementadas:

- Create: Inserção de livros na base local
- Read: Listagem dos livros armazenados
- Delete: Remoção de livros da biblioteca

Não há operação de Update no escopo atual.

---

## API Externa

O app consome a **Google Books API**. Endpoints usados:

- Busca de livros:

```text
https://www.googleapis.com/books/v1/volumes?q=TERMO
```

- Detalhes de um livro:

```text
https://www.googleapis.com/books/v1/volumes/ID_DO_LIVRO
```

---

## Navegação

As rotas (Expo Router) principais são:

- `/(tabs)/buscar` — Tela de busca
- `/(tabs)/index` — Tela de livros salvos
- `/detalhes/[id]` — Tela de detalhes do livro selecionado

---

## Como executar o projeto

No diretório do projeto, instale dependências e inicie o Expo:

```powershell
npm install
npx expo start
```

Em seguida, escaneie o QR code com o app **Expo Go** no dispositivo móvel ou use um emulador.

---

## Considerações finais

O projeto demonstra:

- Consumo de API externa (Google Books)
- Persistência local via SQLite
- Organização modular e separação de responsabilidades
- Navegação com Expo Router

O app é extensível para funcionalidades futuras como avaliações, perfis de usuário e marcação de favoritos.