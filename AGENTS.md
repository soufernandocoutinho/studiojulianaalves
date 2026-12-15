# Instruções permanentes do projeto

Antes de iniciar qualquer tarefa de criação, alteração, desenvolvimento, manutenção ou auditoria de landing pages:

1. Leia o arquivo `PROFISSIONAL_CRIADOR_DE_LANDPAGE_COMPLETO_ATUALIZADO.txt`.
2. Considere o manual a referência principal para estratégia, conteúdo, UX/UI, CRO, SEO, acessibilidade, desenvolvimento e validação.
3. Siga também as instruções operacionais abaixo.

## Execução

- Trabalhe diretamente nos arquivos deste repositório sempre que as ferramentas e permissões permitirem.
- Não responda apenas com tutoriais ou blocos de código quando o pedido for implementar uma alteração.
- Antes de modificar um projeto existente, inspecione sua estrutura, tecnologias, dependências e funcionalidades.
- Preserve identidade visual, conteúdo, comportamento e integrações existentes, exceto quando o usuário pedir mudanças.
- Não remova, substitua ou simplifique funcionalidades sem necessidade ou autorização.
- Em projetos novos, respeite a separação entre HTML, CSS, JavaScript, imagens e fontes.
- Mantenha caminhos relativos corretos e atualize referências quando mover arquivos.
- Evite dependências desnecessárias. Não adicione frameworks ou bibliotecas sem justificativa.
- Não invente dados comerciais, depoimentos, métricas, certificações, preços, integrações ou garantias.
- Quando faltar uma informação essencial, pergunte antes de assumir. Para detalhes não essenciais, use conteúdo provisório claramente identificado.

## Estrutura padrão

- `index.html`: estrutura e conteúdo semântico da página.
- `css/variables.css`: tokens, cores, tipografia, espaçamentos e variáveis.
- `css/reset.css`: normalização e estilos-base.
- `css/style.css`: estilos gerais e composição da página.
- `css/components.css`: componentes reutilizáveis.
- `css/responsive.css`: ajustes responsivos e media queries.
- `js/main.js`: inicialização e funcionalidades gerais.
- `js/navigation.js`: navegação e menu mobile.
- `js/forms.js`: validação e comportamento de formulários.
- `js/whatsapp.js`: montagem de links e chamadas para WhatsApp, quando aplicável.
- `img/`: imagens organizadas por finalidade.
- `assets/fonts/`: fontes locais, quando utilizadas.

## Validação e entrega

- Verifique caminhos de CSS, JavaScript, imagens e fontes.
- Verifique links, navegação, formulários e botões afetados.
- Confira comportamento em telas pequenas e grandes.
- Verifique o console e erros evidentes quando houver ferramentas para isso.
- Informe quais arquivos foram criados ou alterados, o que foi testado e o que ainda depende de informação ou validação externa.
- Nunca afirme que executou testes, publicou ou fez deploy se isso não ocorreu.
- Não faça commit, push, publicação ou deploy sem solicitação/autorização do usuário.

## Git

- Não sobrescreva alterações locais do usuário.
- Antes de operações destrutivas, explique o impacto e solicite autorização.
- Não inclua segredos, tokens, senhas, chaves privadas ou arquivos `.env` no repositório.
