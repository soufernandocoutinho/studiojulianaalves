# Modelo de Landing Page

Repositório-base para iniciar landing pages com estrutura organizada e instruções permanentes para assistentes de programação.

## O que já vem neste modelo

- `AGENTS.md`: instruções para agentes de programação, incluindo Codex.
- `.github/copilot-instructions.md`: instruções do GitHub Copilot.
- `PROFISSIONAL_CRIADOR_DE_LANDPAGE_COMPLETO_ATUALIZADO.txt`: manual principal de criação, desenvolvimento e auditoria.
- `index.html`: página inicial de exemplo.
- `css/`: folhas de estilo separadas por responsabilidade.
- `js/`: scripts separados por funcionalidade.
- `img/`: pastas para imagens.
- `assets/fonts/`: fontes locais, se necessárias.

## Estrutura

```text
modelo-landing-page/
├── .github/
│   └── copilot-instructions.md
├── AGENTS.md
├── PROFISSIONAL_CRIADOR_DE_LANDPAGE_COMPLETO_ATUALIZADO.txt
├── README.md
├── .gitignore
├── index.html
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── style.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── forms.js
│   └── whatsapp.js
├── img/
│   ├── logo/
│   ├── banners/
│   ├── icons/
│   └── backgrounds/
└── assets/
    └── fonts/
```

## Como usar no GitHub

1. Crie um repositório chamado `modelo-landing-page`.
2. Envie todos os arquivos deste pacote para a raiz do repositório.
3. No GitHub, abra **Settings** do repositório.
4. Na área **General**, habilite **Template repository**.
5. Salve a configuração.

Para iniciar uma landing page nova:

1. Abra o repositório modelo no GitHub.
2. Clique em **Use this template** e depois em **Create a new repository**.
3. Defina o nome do novo repositório e crie-o.
4. No VS Code, clone o novo repositório.
5. Abra a pasta clonada e trabalhe nela com Codex ou GitHub Copilot.

Cada cliente terá seu próprio repositório, independente do modelo e dos demais projetos.

## Como trabalhar com Codex ou Copilot

- O Codex pode usar as instruções da raiz em `AGENTS.md`.
- O GitHub Copilot pode usar as instruções em `.github/copilot-instructions.md`.
- Os dois arquivos apontam para o mesmo manual principal.
- Se atualizar o manual, mantenha as instruções coerentes com ele.

Ao começar um projeto, peça primeiro um diagnóstico do briefing e dos arquivos. Depois autorize a implementação.

## Personalização inicial

Antes de publicar cada landing page, substitua os textos demonstrativos de `index.html`, configure identidade visual, contatos, links, imagens e informações comerciais reais.

O formulário de demonstração não envia dados para servidor. Para receber contatos, conecte-o a um backend ou serviço de formulários apropriado e informe isso na página de privacidade, quando aplicável.

## Executar localmente

Abra `index.html` no navegador ou use a extensão Live Server do VS Code. Não há dependências obrigatórias nem etapa de build neste modelo.

## Segurança

Não versione senhas, tokens, chaves de API, credenciais ou arquivos `.env`. Revise o `.gitignore` antes de adicionar ferramentas ou dependências.
