# Juliana Alves Concept — Landing page da campanha

Landing page institucional e de campanha para o **Juliana Alves Concept — Studio de Personal & Estética Avançada**, em Ribeirão Preto/SP. O projeto foi criado sob medida para apresentar os serviços do studio e direcionar interessados ao grupo oficial de WhatsApp.

## Sobre a página

A página divulga a frase principal **“Em 2027, experimente treinar de um jeito diferente.”** e apresenta:

- Treinamento personalizado de musculação com sessões de 30 minutos, metodologia própria, horário agendado e até dois alunos por horário.
- Aula experimental sem custo para quem entrar no grupo de WhatsApp. Fora do grupo, a aula custa R$ 50,00, abatidos se a pessoa fechar.
- Avaliação física a cada três meses.
- Convênios Gympass, TotalPass e Real Hub, com orientação para consultar categorias e condições no grupo.
- Endereço e horários de atendimento, mapa, fotos do studio e perguntas frequentes.

## Acesso ao repositório e atualizações

Este repositório permite que o cliente consulte o projeto, leia o histórico de alterações e baixe uma cópia do código-fonte. A página é um trabalho exclusivo, desenvolvido para um cliente e uma campanha de vendas na internet; o repositório não representa uma autorização para reutilizar o material em outros projetos.

**Não redistribua, publique como modelo, revenda, copie ou adapte este código, textos, identidade visual e materiais para terceiros sem autorização prévia por escrito dos titulares dos direitos.** O acesso para consulta e download destina-se ao cliente. A disponibilidade do repositório não concede uma licença ampla de uso ou redistribuição.

Consulte o histórico de commits do repositório para acompanhar as atualizações. Para obter a versão mais recente, sincronize ou baixe novamente os arquivos do repositório. Alterações futuras na campanha, nos dados comerciais ou no destino da página devem ser registradas no histórico para facilitar a revisão.

## Tecnologias e estrutura

- HTML semântico em `index.html`.
- Bootstrap 5.3 carregado por CDN e estilos próprios organizados em `css/`.
- JavaScript local em `js/` para navegação mobile, carrossel e interações da página.
- Fotos e logotipo locais em formato WebP, dentro de `img/`.
- Metadados de SEO, Open Graph e Twitter, canonical, dados estruturados FAQ em JSON-LD e Pixel da Meta.

```text
.
├── index.html
├── css/
│   ├── components.css
│   ├── reset.css
│   ├── responsive.css
│   ├── style.css
│   └── variables.css
├── img/
│   ├── carrossel/
│   └── logo/
└── js/
    ├── carousel.js
    ├── forms.js
    ├── main.js
    ├── navigation.js
    └── whatsapp.js
```

O Bootstrap é servido pelo CDN, então sua folha de estilos depende de conexão com a internet. Os caminhos de CSS, JavaScript e imagens usados pela página são relativos ao projeto.

## Observações para manutenção

- Os botões de chamada direcionam para o grupo de WhatsApp configurado em `index.html`.
- O canonical e os metadados de compartilhamento apontam para `https://studiojulianaalves.smallbio.com.br`.
- Antes de atualizar informações comerciais ou divulgar uma nova campanha, confirme os textos e links com o cliente e revise os metadados, o JSON-LD e os destinos dos CTAs.
- O Pixel da Meta e a medição dos cliques fazem parte das integrações da campanha. Preserve-os ao editar a página, salvo quando uma alteração for solicitada e aprovada.
