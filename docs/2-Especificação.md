# Especificações Do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Contexto.md"> Documentação de Contexto</a></span>

> Levantamento de Requisitos: Identificação das funcionalidades essenciais para a plataforma, com base nas necessidades dos usuários.

Histórias de Usuário: Definição de casos de uso práticos que representam as principais interações dentro do sistema.

Modelagem de Personas: Criação de perfis de usuários para compreender melhor seus objetivos e desafios dentro da plataforma.

Requisitos Funcionais e Não Funcionais: Definição das funcionalidades essenciais e características técnicas para garantir o desempenho e a segurança do sistema.

## Personas
1 - Roberta Prado tem 22 anos e é estudante do oitavo período de Direito na PUC Minas. Além dos estudos, trabalha como estagiária em um renomado escritório de advocacia, o que exige que ela gerencie bem seu tempo e finanças. Para economizar dinheiro, ela busca um marketplace universitário confiável onde possa comprar e vender livros e materiais de estudo usados com segurança. A praticidade na negociação e a possibilidade de interagir com outros estudantes tornam a plataforma essencial para facilitar sua rotina acadêmica e profissional.

2 - Oliver Silva tem 20 anos e cursa o quarto período de Engenharia de Software na PUC Minas. Ele é um entusiasta da tecnologia e gosta de interagir com seus colegas de curso. Como estudante, ele constantemente precisa comprar e vender equipamentos eletrônicos, livros e outros materiais acadêmicos. Para otimizar seu tempo e economizar dinheiro, busca uma plataforma intuitiva e eficiente que lhe permita realizar essas transações de maneira rápida e sem burocracias. Além disso, a possibilidade de trocar informações e dicas sobre produtos com outros alunos da PUC Minas é um grande diferencial para ele.

3 - Junior Freire tem 19 anos e está no segundo período do curso de Jogos Digitais na PUC Minas. Apaixonado por tecnologia e videogames, ele está sempre em busca de periféricos, consoles e componentes para melhorar seu setup gamer. No entanto, como estudante, seu orçamento é limitado, então ele procura uma plataforma onde possa encontrar produtos a preços acessíveis e também vender itens que não utiliza mais. Além disso, deseja um espaço onde possa interagir com outros estudantes que compartilham dos mesmos interesses, criando uma comunidade gamer dentro da universidade.

4 - Julia Santos tem 23 anos e está no sétimo período do curso de Medicina Veterinária na PUC Minas. Desde criança, sempre teve paixão por animais, e essa conexão se estendeu para sua vida acadêmica. Além de precisar de livros e equipamentos específicos para suas aulas práticas, ela também tem pets e busca uma plataforma onde possa encontrar produtos para eles a preços acessíveis. Para Julia, é importante que a plataforma seja segura e tenha uma comunidade confiável, onde possa adquirir e vender materiais com facilidade, além de eventualmente doar itens para colegas que necessitem.


> **Links Úteis**:
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)


## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Aluno da PUC | Criar uma conta na plataforma usando meu e-mail institucional.|Garantir que apenas membros da universidade possam acessar e negociar com segurança. |
|Vendedor.|Cadastrar um item para venda com foto, descrição e preço.|Que outros usuários possam visualizar e entrar em contato para negociar. |
|Comprador.|Buscar produtos específicos e filtrar por categorias, preço e localização dentro da PUC.| Encontrar rapidamente o que preciso sem perder tempo. |
|Interessado em um item.| Enviar mensagens para o vendedor dentro da plataforma.|Negociar detalhes da compra de forma rápida e segura. |
| Comprador.| Salvar anúncios de interesse.| Acompanhar preços e entrar em contato depois, sem perder os produtos que gostei.|
|Comprador.|Avaliar minha experiência com um vendedor após uma negociação.|Ajudar outros usuários a identificar vendedores confiáveis.|
|Usuário da plataforma. | Receber notificações sobre mensagens, novos produtos em categorias que sigo e mudanças em 
meus anúncios. | Me manter atualizado sem precisar acessar o site o tempo todo. |
|Vendedor. | Editar, pausar ou excluir meus anúncios a qualquer momento. | Controlar melhor minhas vendas e remover itens vendidos. |
|Administrador da plataforma. | Garantir que apenas membros da PUC possam se cadastrar. | Evitar fraudes e tornar o ambiente seguro para negociações. |
|Usuário interessado em trocar itens. | Ter a opção de marcar um item como disponível para troca em vez de venda. |  Encontrar outros dispostos a realizar trocas. |



 **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| O sistema deve permitir que os usuários editem, pausem ou deletem seus anúncios.  | ALTA | 
|RF-002| O sistema deve permitir o cadastro de usuários apenas com e-mails institucionais da PUC.| MÉDIA |
|RF-003| O sistema deve permitir que os usuários publiquem anúncios de itens usados, incluindo título, descrição, preço e imagens.  | ALTA | 
|RF-004|O sistema deve oferecer uma funcionalidade de busca e filtragem por categoria, preço e localização dentro da PUC. | MÉDIA |
|RF-005|O sistema deve permitir que compradores e vendedores conversem através de um chat interno.| MÉDIA |  
|RF-006| O sistema deve permitir que usuários favoritem anúncios para acessá-los posteriormente. | BAIXA |
|RF-007|O sistema deve notificar os usuários sobre novas mensagens, atualizações nos anúncios e interações relevantes. | MÉDIA | 
|RF-008|O sistema deve permitir que os usuários avaliem vendedores após uma negociação concluída.| BAIXA |
|RF-009|O sistema deve oferecer uma opção para que usuários sinalizem anúncios inadequados ou fraudulentos. | MÉDIA |
|RF-010|O sistema deve permitir que os usuários definam se querem vender ou trocar os itens anunciados. | MÉDIA |




### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| O sistema deve ser responsivo e adaptável para dispositivos móveis e desktops. | ALTA | 
|RNF-002| O sistema deve garantir a segurança dos dados dos usuários, incluindo criptografia das senhas 
armazenadas. | ALTA | 

> Com base nas Histórias de Usuário, enumere os requisitos da sua
> solução. Classifique esses requisitos em dois grupos:
>
> - [Requisitos Funcionais
>   (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
>   correspondem a uma funcionalidade que deve estar presente na
>   plataforma (ex: cadastro de usuário).
>
> - [Requisitos Não Funcionais
>   (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
>   correspondem a uma característica técnica, seja de usabilidade,
>   desempenho, confiabilidade, segurança ou outro (ex: suporte a
>   dispositivos iOS e Android).


## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O acesso ao sistema será restrito a alunos da PUC, sendo obrigatório o uso de um e-mail institucional 
para cadastro.  |
|02| O sistema será desenvolvido como uma aplicação web, utilizando tecnologias como HTML, CSS, 
JavaScript e um framework back-end adequado.  |
 
> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)
