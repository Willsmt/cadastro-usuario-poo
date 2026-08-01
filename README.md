# Registro de Usuários

Projeto do curso de JavaScript com foco em **Programação Orientada a Objetos (POO)**.

Formulário simples de cadastro de usuários (nome, idade e curso), com funcionalidades de adicionar, listar, editar e excluir, tudo em HTML, CSS e JS puro.

## Funcionalidades

- **Adicionar** usuário através do formulário
- **Listar** todos os usuários cadastrados
- **Editar** um usuário existente
- **Excluir** um usuário da lista

## Estrutura do projeto

```
├── index.html   # Estrutura do formulário e da lista
├── style.css    # Estilos da página
└── script.js    # Lógica da aplicação (POO)
```

## Conceitos de POO aplicados

- **`Usuario`**: classe que representa o modelo de dados de cada usuário (id, nome, idade, curso).
- **`GerenciadorUsuarios`**: classe responsável por gerenciar a coleção de usuários, encapsulando os métodos:
  - `adicionar(nome, idade, curso)`
  - `alterar(id, nome, idade, curso)`
  - `excluir(id)`
  - `buscarPorId(id)`
  - `listar()`

A interface (HTML/eventos do DOM) apenas consome os métodos da classe `GerenciadorUsuarios`, reaproveitando toda a lógica de manipulação da lista.

## Como executar

Basta abrir o arquivo `index.html` no navegador.
