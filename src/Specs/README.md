# AllFood

## Sobre o Projeto

O AllFood é uma aplicação web desenvolvida para facilitar a pesquisa, visualização e organização de produtos alimentícios sustentáveis.

A plataforma foi criada com foco em usabilidade, navegação intuitiva e incentivo ao consumo consciente, permitindo que os usuários encontrem produtos por meio de pesquisas e filtros por categoria.

O projeto utiliza React e segue uma arquitetura baseada em componentes reutilizáveis, priorizando organização, manutenção e escalabilidade.

## Objetivos

* Facilitar a descoberta de produtos sustentáveis;
* Incentivar hábitos de consumo consciente;
* Oferecer uma experiência simples e intuitiva;
* Permitir a pesquisa rápida de produtos;
* Organizar produtos por categorias.

## Funcionalidades

### Usuários

* Cadastro de usuários;
* Visualização da página de perfil;
* Exibição dos dados cadastrados.

### Produtos

* Exibição de produtos em cards;
* Pesquisa de produtos por nome;
* Filtragem por categorias;
* Organização dos produtos em grade.

### Navegação

* Barra de navegação com ícones;
* Menu lateral de categorias;
* Navegação entre páginas utilizando React Router DOM.

## Tecnologias Utilizadas

* React
* React Router DOM
* React Icons
* JavaScript
* CSS

## Estrutura do Projeto

src/
├── assets/
├── components/
│   ├── Navbar/
│   ├── ProductCard/
│   ├── SideBar/
│   └── Titulo/
├── pages/
│   ├── PageLogin/
│   ├── Cadastro/
│   ├── Home/
│   └── Perfil/
├── specs/
├── App.jsx
└── main.jsx

## Rotas da Aplicação

A navegação da aplicação é realizada por meio do React Router DOM, utilizando o componente `BrowserRouter`.

As rotas disponíveis são:

- `/` → exibe a tela de login (`PageLogin`);
- `/cadastro` → exibe a tela de cadastro de usuários (`Cadastro`);
- `/home` → exibe a página principal com a listagem de produtos (`Home`);
- `/perfil` → exibe a página de perfil do usuário (`Perfil`).

A navegação entre as páginas ocorre sem recarregar o navegador, proporcionando uma experiência mais fluida e dinâmica.

## Instalação

git clone https://github.com/maria-veiga/allfood-pweb.git

cd allfood-pweb

npm install

npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:5173
```

## Identidade Visual

A identidade visual utiliza tons de verde para representar sustentabilidade, alimentação saudável e conexão com a natureza.

Cores principais:

* `#146152`
* `#44803F`
* `#B4CF66`

## Futuras Implementações

* Sistema de favoritos;
* Carrinho de compras;
* Histórico de pedidos;
* Sistema de notificações;
* Integração com API;
* Área administrativa.
