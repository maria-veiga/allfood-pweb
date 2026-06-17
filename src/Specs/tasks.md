# Wireframe - AllFood

## Objetivo

Este documento descreve a organização visual e funcional das telas do sistema AllFood.

As definições presentes neste documento servem como referência para implementação da interface e padronização da experiência do usuário.

## Tela Login

### Rota

`/`

### Componentes

- Logo AllFood;
- Campo de e-mail;
- Campo de senha;
- Botão de login;
- Link para cadastro.

## Tela Cadastro

### Rota

`/cadastro`

### Componentes

- Campo de nome;
- Campo de e-mail;
- Campo de senha;
- Campo de confirmação de senha;
- Botão de cadastro.

## Tela Home

### Rota

`/home`

### Componentes

- Navbar;
- SideBar;
- ProductCard.

### Elementos da Navbar

- Logo AllFood;
- Campo de pesquisa;
- Ícone Explorar;
- Ícone Carrinho;
- Ícone Notificações;
- Ícone Perfil.

### Categorias da SideBar

- Frutas;
- Verduras;
- Temperos;
- Outros.

### Informações exibidas no ProductCard

- Imagem;
- Nome;
- Preço;
- Botão "Comprar".

## Tela Perfil (em desenvolvimento)

### Rota

`/perfil`

### Componentes

- Foto de perfil;
- Nome;
- E-mail;
- Botão de edição.

## Comportamentos Globais

### Pesquisa

O campo de pesquisa deve atualizar os produtos em tempo real.

### Categorias

A seleção de categorias deve atualizar a listagem de produtos.

### Navegação

A navegação entre páginas deve ocorrer sem recarregar a aplicação.

### Responsividade

A interface deve adaptar-se a dispositivos móveis, tablets e desktops.

### Feedback Visual

Os componentes devem apresentar efeitos visuais ao passar o cursor.

Elementos com hover:

- Logo;
- Ícones da Navbar;
- Botões de categoria;
- Cards de produtos;
- Botão "Comprar".