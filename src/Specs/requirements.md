# Requirements - AllFood

## Requisitos Funcionais

### RF01 - Acessar a tela de login

O sistema deve permitir que o usuário acesse a tela inicial pela rota `/`.

### RF02 - Cadastrar usuários

O sistema deve permitir o cadastro de novos usuários.

### RF03 - Navegar entre páginas

O sistema deve utilizar React Router DOM para navegação.

### RF04 - Exibir produtos

O sistema deve apresentar os produtos em formato de cards.

### RF05 - Pesquisar produtos

O sistema deve permitir pesquisar produtos pelo nome.

### RF06 - Filtrar produtos por categoria

O sistema deve permitir filtrar produtos pela SideBar.

Categorias disponíveis:

* Frutas
* Verduras
* Temperos
* Outros

### RF07 - Controlar menu lateral

O sistema deve permitir abrir e fechar a SideBar.

### RF08 - Acessar perfil

O sistema deve permitir acessar a página de perfil.

### RF09 - Reinicializar filtros

O sistema deve redefinir filtros ao clicar na logo.

## Regras de Negócio

### RN01

A pesquisa deve ignorar letras maiúsculas e minúsculas.

### RN02

A categoria padrão deve ser "Todos".

### RN03

Pesquisa e filtros devem funcionar simultaneamente.

### RN04

O botão "Comprar" não deve finalizar compras enquanto não houver integração com API.

## Requisitos Não Funcionais

### RNF01 - Responsividade

O sistema deve adaptar-se a diferentes tamanhos de tela.

### RNF02 - Desempenho

As páginas devem possuir tempo de resposta inferior a dois segundos.

### RNF03 - Tecnologia

O sistema deve utilizar React como framework principal.

### RNF04 - Manutenibilidade

O código deve ser organizado em componentes reutilizáveis.

### RNF05 - Usabilidade

A interface deve ser intuitiva e de fácil utilização.

### RNF06 - Identidade Visual

O sistema deve utilizar gradientes baseados nas cores:

* `#146152`
* `#44803F`
* `#B4CF66`
