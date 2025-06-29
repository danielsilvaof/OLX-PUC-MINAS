# Projeto da Solução

<span style="color:red">Pré-requisitos: <a href="4-Gestão-Configuração.md"> Ambiente e Ferramentas de Trabalho</a></span>

## Tecnologias Utilizadas

> Descreva aqui qual(is) tecnologias você vai usar para resolver o seu
> problema, ou seja, implementar a sua solução. Liste todas as
> tecnologias envolvidas, linguagens a serem utilizadas, serviços web,
> frameworks, bibliotecas, IDEs de desenvolvimento, e ferramentas.
> Apresente também uma figura explicando como as tecnologias estão
> relacionadas ou como uma interação do usuário com o sistema vai ser
> conduzida, por onde ela passa até retornar uma resposta ao usuário.
> 
> Inclua os diagramas de User Flow, esboços criados pelo grupo
> (stoyboards), além dos protótipos de telas (wireframes). Descreva cada
> item textualmente comentando e complementando o que está apresentado
> nas imagens.
A implementação da plataforma OLX PUC contou com o uso de diversas tecnologias web modernas, integradas de forma a proporcionar uma experiência eficiente, responsiva e segura para os usuários. Abaixo, descrevemos as tecnologias utilizadas, bem como a interação entre elas e os usuários.

-Linguagens de Programação
HTML5
Utilizado para estruturar semanticamente todas as páginas da aplicação, garantindo acessibilidade e organização dos elementos.

CSS3
Aplicado para estilização visual das interfaces, com foco em responsividade e design intuitivo.

JavaScript
Empregado para tornar a interface dinâmica, possibilitando interações como carrossel de imagens, filtros de busca e controle do carrinho de compras.

-Bibliotecas e Frameworks
Bootstrap
Utilizado para acelerar o desenvolvimento do front-end, oferecendo um sistema de grid responsivo e componentes prontos (cards, botões, formulários, etc.).

Font Awesome
Aplicado para inserção de ícones modernos e intuitivos, que auxiliam na navegação e clareza visual da plataforma.

-Armazenamento e Dados
JSON (JavaScript Object Notation)
Usado como estrutura de simulação de banco de dados local. Os anúncios e demais informações são armazenados em um arquivo .json, permitindo operações de leitura e exibição de dados durante a navegação.

-IDE e Versionamento
Visual Studio Code (VS Code)
IDE escolhida por sua leveza, suporte a extensões e integração com o GitHub, sendo o ambiente principal de desenvolvimento do projeto.

GitHub
Utilizado para versionamento do código-fonte e colaboração entre os integrantes da equipe. Todos os commits, branches e melhorias foram organizados através do repositório do grupo.

-Colaboração e Prototipação
Figma
Ferramenta de design usada para criação dos wireframes e protótipos de alta fidelidade. Foi essencial para validar a interface antes do desenvolvimento.

Miro
Utilizado durante a fase de Design Thinking para criação das personas, definição do user flow e construção de brainstorms.

-Diagrama de Interação das Tecnologias
mermaid
Copiar
Editar
graph TD
    A[Usuário] -->|Interação via Navegador| B[HTML + CSS + JS]
    B --> C[Bootstrap e Font Awesome]
    B --> D[JSON (dados simulados)]
    D --> B
    B --> E[Figma (modelo visual implementado)]

-User Flow
O fluxo do usuário foi mapeado na ferramenta Miro, com base nas histórias de usuário. Ele representa a jornada do usuário desde o login até a conclusão de uma compra ou troca. Principais pontos:

Login com e-mail institucional.

Acesso à página inicial com destaques.

Busca e filtros aplicados aos produtos.

Visualização detalhada do produto.

Contato com vendedor via chat interno.

Adição a favoritos ou carrinho.

Finalização de negociação (compra ou troca).
![UserFlow](images/userFlow.png)

-Wireframes
Os wireframes foram desenvolvidos no Figma e orientaram a estrutura da interface:
Home Page: exibição de produtos em destaque com carrossel e filtros.
![Wireframe Home Page](images/OLXW-WIREFRAME.jpg)
Tela de Login/Cadastro: autenticação por e-mail da PUC.
![Wireframe Tela de Login/Cadastro](<images/WhatsApp Image 2025-06-28 at 20.09.00.jpeg>)
Tela de Cadastro de Produto: formulário com imagem, preço, descrição e categoria.
![Wireframe Tela de Cadastro de Produto](<images/WhatsApp Image 2025-06-28 at 21.18.41.jpeg>)
Detalhes do Produto: galeria de imagens, dados do vendedor e botões de ação.
![Wireframe Detalhes do Produto](images/Screenshot_185.png)
Carrinho de Compras: visão resumida dos itens de interesse com informações para contato.
![Wireframe Carrinho de Compras](images/Screenshot_184.png)
Avaliação de Vendedor: nota e comentários após transação.
![Wireframe Avaliação de Vendedor](images/Screenshot_186.png)

## Arquitetura da solução


......  COLOQUE AQUI O SEU TEXTO E O DIAGRAMA DE ARQUITETURA .......

 Inclua um diagrama da solução e descreva os módulos e as tecnologias
 que fazem parte da solução. Discorra sobre o diagrama.

 Arquitetura da Solução
A arquitetura da plataforma OLX PUC foi desenhada para ser simples, leve e funcional, atendendo à proposta de um sistema de classificados interno voltado à comunidade da PUC Minas. A solução é baseada em tecnologias web do lado cliente (front-end), com simulação de backend via arquivos JSON.

- Módulos da Solução
A solução está dividida em três camadas principais:

Camada de Apresentação (Frontend)

Desenvolvida com HTML5, CSS3, Bootstrap e JavaScript.

Responsável pela interface com o usuário, exibição dos produtos, formulários e navegação.

Utiliza Font Awesome para enriquecimento visual com ícones.

Camada de Dados (Simulação de Backend)

Uso de JSON como repositório local de dados.

Armazena informações de produtos, usuários, avaliações e favoritos.

Os dados são carregados e manipulados via JavaScript.

Camada de Design e Planejamento

Uso de Figma para os protótipos de interface e wireframes.

Uso de Miro para construção das personas, user flow e CSD (Certezas, Suposições e Dúvidas).
 
 **Exemplo do diagrama de Arquitetura**:
 
 ![Exemplo de Arquitetura](./images/arquitetura-exemplo.png)

                 +----------------------------+
                 |        Usuário             |
                 | (navegador web - cliente)  |
                 +-------------+--------------+
                               |
                               v
          +------------------------------------------+
          |        Camada de Apresentação (Frontend) |
          |   - HTML / CSS / Bootstrap               |
          |   - JavaScript / Font Awesome            |
          +-----------------+------------------------+
                            |
                            v
          +------------------------------------------+
          |      Camada de Dados (Simulação)         |
          |   - JSON com dados de produtos/usuários  |
          +------------------------------------------+

Descrição
O usuário interage com a plataforma diretamente pelo navegador.

A camada de apresentação trata todas as interações e atualizações de interface sem necessidade de recarregar páginas.

A camada de dados, em formato .json, simula um backend simplificado. O JavaScript faz a leitura e manipulação desses dados para alimentar as páginas (listagens, detalhes, favoritos, etc.).

Ferramentas de design e planejamento, como Figma e Miro, foram essenciais para mapear o fluxo do usuário, prototipar a interface e validar a solução antes da implementação.

# Interface do Sistema


_Visão geral da interação do usuário por meio das telas do sistema. Apresente as principais interfaces da plataforma._

## Tela principal do sistema

_Descrição da tela principal do sistema._

[`Tela principal do sistema`](images/)


## Telas do requisito 1

_Descrição da tela relativa à atividade 1._

[`Tela da atividade 1`](images/)

_Descrição da tela relativa à atividade 2._

[`Tela da atividade 2`](images/)


## Telas do requisito 2

_Descrição da tela relativa à atividade 1._

[`Tela da atividade 1`](images/)

_Descrição da tela relativa à atividade 2._

[`Tela da atividade 2`](images/)



