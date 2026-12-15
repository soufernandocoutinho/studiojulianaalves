# Juliana Alves Concept

Landing page do studio de treino personalizado em Ribeirão Preto, construída com HTML semântico, Bootstrap 5.3 via CDN e CSS organizado por responsabilidade.

## Conteúdo da página

A página apresenta o Juliana Alves Concept e o treinamento personalizado de musculação oferecido no Jardim Anhanguera, em Ribeirão Preto. O conteúdo destaca sessões objetivas de 30 minutos, atendimento agendado, no máximo dois alunos por horário e avaliação física a cada três meses.

As seções do HTML seguem esta ordem:

1. **Apresentação:** chamada da campanha, descrição do treino e CTA.
2. **Diferenciais:** duração das sessões, limite de alunos, acompanhamento, agendamento, avaliação física e ambiente.
3. **Como começar:** entrar no grupo, tirar dúvidas e agendar.
4. **Conheça o studio:** carrossel com oito fotos reais e textos alternativos.
5. **Para quem é:** pessoas que valorizam qualidade, praticidade e atenção profissional.
6. **Convênios selecionados:** informa que as categorias devem ser consultadas.
7. **Localização e horários:** endereço no Jardim Anhanguera, horários de funcionamento e mapa interativo do Google Maps.
8. **Perguntas frequentes:** respostas sobre treinos, agendamento, avaliação, convênios, endereço e horários.
9. **Chamada final e rodapé:** reforçam o próximo passo e repetem informações práticas.

## SEO e recursos incluídos

- `title`, meta description, meta keywords, canonical e metadados Open Graph/Twitter.
- Dados estruturados `FAQPage` em JSON-LD, correspondentes às perguntas visíveis.
- Hierarquia semântica de títulos, navegação por âncoras e layout responsivo com Bootstrap.
- Imagens WebP com dimensões declaradas, texto alternativo e carregamento tardio no carrossel.
- Pixel da Meta configurado para registrar `PageView`.

O link do grupo de WhatsApp ainda precisa ser configurado: os CTAs relacionados levam à seção final da página, que informa essa pendência. Antes da publicação, confirme também se a URL absoluta de `og:image` corresponde ao caminho público da foto no domínio.

## Estrutura em uso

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
    ├── main.js
    └── navigation.js
```

As fotos e a logo são arquivos locais em WebP. O CSS do Bootstrap é carregado pelo CDN, portanto a página precisa de conexão à internet para carregar os estilos da biblioteca. O menu mobile e o carrossel usam scripts locais.

