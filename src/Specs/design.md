# Design - AllFood

## Visão Geral

O AllFood é uma aplicação web voltada para a visualização e pesquisa de produtos alimentícios sustentáveis.

A interface foi projetada para proporcionar uma experiência intuitiva e eficiente, permitindo que o usuário encontre produtos rapidamente por meio de pesquisas e filtros.

O sistema utiliza uma arquitetura baseada em componentes reutilizáveis para facilitar a manutenção e evolução da aplicação.

## Arquitetura

### Tecnologias

* React
* React Router DOM
* React Icons
* JavaScript
* CSS

### Padrões Utilizados

* Componentização;
* Separação de responsabilidades;
* Gerenciamento de estado local com useState;
* Navegação baseada em rotas;
* Organização modular.

## Estrutura de Rotas

| Rota        | Componente |
| ----------- | ---------- |
| `/`         | PageLogin  |
| `/cadastro` | Cadastro   |
| `/home`     | Home       |
| `/perfil`   | Perfil     |

As rotas são gerenciadas pelo BrowserRouter.

## Componentes

### Navbar

Props:

* pesquisa
* setPesquisa
* setCategoriaSelecionada

Funções:

* Exibir a logo do sistema;
* Permitir pesquisa de produtos;
* Exibir ícones de navegação;
* Limpar filtros ao clicar na logo.

Ícones utilizados:

* MdOutlineExplore
* LuShoppingCart
* IoMdNotificationsOutline
* CgProfile

### SideBar

Props:

* menuAberto
* setCategoriaSelecionada

Categorias disponíveis:

* Frutas
* Verduras
* Temperos
* Outros

### ProductCard

Props:

* imagem
* nome
* preco

Funções:

* Exibir imagem do produto;
* Exibir nome;
* Exibir preço;
* Exibir botão de compra.

### Title

Responsável pela padronização dos títulos das páginas.

## Fluxo de Navegação

Login → Cadastro → Home → Perfil

Fluxos alternativos:

* Login → Home
* Home → Perfil
* Home → Pesquisa → Produto
* Home → Categoria → Produto

## Identidade Visual

### Paleta de Cores

* Verde escuro: `#146152`
* Verde médio: `#44803F`
* Verde claro: `#B4CF66`
* Branco: `#FFFFFF`

### Tipografia

* Arial
* Helvetica
* Sans-serif

### Estilo Visual

* Uso de gradientes;
* Bordas arredondadas;
* Sombras suaves;
* Efeitos hover;
* Interface minimalista.
