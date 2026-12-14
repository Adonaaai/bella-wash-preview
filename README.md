# Bella Wash — prévia de site

Página única de demonstração para a **Bella Wash Estética Automotiva**, no 4º piso do Shopping Difusora, em Caruaru–PE. O objetivo é apresentar a direção visual e a experiência de navegação à equipe da marca antes de qualquer publicação oficial.

> **Status:** prévia de demonstração, não é o site oficial. A página está marcada com `noindex, nofollow` (não indexada em buscadores). Publicada em GitHub Pages apenas para visualização pelo cliente; nenhuma mensagem foi enviada.

## Como visualizar

A prévia é estática, sem build e sem backend. Use um servidor HTTP local — abrir o arquivo diretamente (`file://`) funciona, mas o navegador bloqueia o carregamento das fontes locais por CORS.

```bash
cd "/home/adonai/Documents/Sales-Workspace-v1.4/Sales Workspace/bellaWashPrevia"
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`. Qualquer servidor estático (como `npx serve .`) também funciona. Para publicar, basta enviar o conteúdo desta pasta para uma hospedagem estática.

## O que está implementado

- **Cabeçalho** com wordmark, navegação com estado ativo por seção, botão de orçamento e menu móvel acessível (foco contido, `Esc`, bloqueio de rolagem).
- **Hero editorial** com a mensagem “Enquanto você aproveita o shopping, nós cuidamos do seu carro.”, CTAs “Solicitar orçamento” e “Conhecer nossos serviços”, foto real do VW Gol (desktop/tablet) — ou composição visual da Porsche 911 no mobile, identificada como tal — e selo “04 Piso”.
- **Cinco serviços** em acordeão de abertura única: vitrificação de pintura, polimento técnico, higienização interna, lavagem técnica e películas automotivas. Cada serviço tem um CTA de WhatsApp com mensagem própria.
- **Experiência** (“Seu tempo também merece cuidado.”) com foto real da unidade, três passos objetivos e parallax discreto.
- **Galeria** com três itens: Porsche 911 (composição visual, identificada como tal na legenda e no lightbox), Audi (3/2) e BMW (recorte frontal 1/1), todos com placa desfocada quando aplicável. Ampliação em `<dialog>` nativo, com anterior/próxima, teclado e retorno de foco.
- **Localização** com endereço completo (incluindo CEP `55012-290`), horários, observação de confirmação, link para o Google Maps e cartão visual “Nível 04”.
- **CTA final** em amarelo com WhatsApp, telefone e Instagram.
- **Rodapé** com lockup completo, navegação, contato, endereço completo e aviso de prévia.
- **Movimento** coordenado no hero, revelações por rolagem e hovers com easing próprio; tudo respeita `prefers-reduced-motion`.
- **Acessibilidade e desempenho**: HTML semântico, link de pular conteúdo, foco visível, `alt` descritivo, imagens com dimensões, `srcset`/WebP, lazy loading abaixo da dobra, fontes locais com `font-display: swap`.

## Contato e dados provisórios

`js/config.js` é o ponto central para WhatsApp, telefone, Instagram e Google Maps. Os valores atuais são provisórios e precisam de confirmação da empresa antes da publicação:

| Dado | Valor na prévia | Observação |
|---|---|---|
| WhatsApp | `(81) 99390-3190` → `wa.me/5581993903190` | Número usado no contato inicial; confirmar se é o canal comercial definitivo. A ficha do Shopping Difusora lista também `(81) 99182-6397`. |
| Instagram | `@esteticabellawash` | Perfil público informado no material fornecido. |
| Horários | Seg–Sáb 9h–21h · Dom 10h–20h | Divulgados no Instagram; a página informa “Horários sujeitos a confirmação”. |
| Endereço | Shopping Difusora, 4º piso do estacionamento, Av. Agamenon Magalhães, 444, Maurício de Nassau, Caruaru–PE, CEP 55012-290 | Conforme material fornecido; CEP incluído no wireframe. |
| Mensagem padrão | “Olá! Gostaria de conhecer os serviços da Bella Wash e solicitar um orçamento.” | Aplicada aos CTAs gerais; serviços usam uma variação com o nome do serviço. |

Ao alterar o número, atualize `js/config.js` e também os valores de reserva no HTML (`href="tel:..."` e o telefone visível no CTA final/rodapé), pois o JavaScript sobrescreve esses dados ao carregar. O rodapé e o CTA final exibem o telefone a partir de `whatsappNumber`/`whatsappDisplay`.

## Tratamento das fotos

- **Placas desfocadas**: as placas do VW Gol e do Audi foram borradas nas fontes e nos derivados WebP (pipeline em dois estágios, verificado por energia de borda: redução de ~95%). Nenhum derivado expõe placa legível.
- **Porsche 911**: `porsche-911-detailing.webp` é uma **reconstrução por IA** a partir de foto de referência — não é documentação fotográfica. Por isso aparece com legenda “Composição visual · Bella Wash” no tile, no lightbox e no `alt`, e nunca como foto de serviço. O rodapé do arquivo original (texto de crédito) foi removido por recorte.
- **Nenhum veículo foi distorcido**: os recortes preservam a proporção original; apenas margens foram eliminadas (topo da Porsche e da Audi).
- O repositório público inclui somente os arquivos usados pela página; originais do kit, wireframe de referência e peças de campanha não publicadas ficam fora.

## Antes de publicar oficialmente

1. Confirmar o número de WhatsApp definitivo e os horários de atendimento.
2. Confirmar a lista de serviços que a empresa quer promover e revisar os textos descritivos.
3. Obter autorização da Bella Wash para usar as fotos, a marca e as peças de campanha. As imagens vieram do material fornecido para a demonstração (fotos e peças publicadas em cobertura do Difusão Brasil e no Instagram); o uso nesta prévia está indicado no rodapé como sujeito a autorização. Para a versão final, vale pedir o arquivo original da marca (SVG ou PNG transparente) e fotos recentes autorizadas dos serviços.
4. `og:image` já aponta para a URL absoluta do GitHub Pages; ao migrar para domínio definitivo, ajustar `og:image`, adicionar `canonical`/`og:url` e revisar as mensagens de WhatsApp nos CTAs.
5. Somente após aprovação: remover `noindex, nofollow`, revisar o aviso de prévia no rodapé e publicar.

## Demo, privacidade e conteúdo

- Não há backend, banco de dados, formulários, cookies, analytics, pixels de rastreamento ou coleta de dados.
- Os links de WhatsApp, Instagram e Google Maps apenas abrem o aplicativo ou site externo em nova aba; nenhuma mensagem é enviada automaticamente.
- `index (2).html` é o wireframe de referência fornecido, preservado localmente sem alterações e sem participação no build; não integra o repositório público.
- Peças com texto incorporado (`peca-pelicula-*` e `peca-campanha-*`) foram removidas da galeria nesta versão; os arquivos permanecem locais e fora do repositório público.
- Fontes: Barlow Condensed e Manrope, auto-hospedadas, sob SIL Open Font License 1.1 (texto em `assets/fonts/OFL.txt`). Ícones são SVG inline.

## Estrutura

```text
bellaWashPrevia/
├── index.html
├── README.md
├── .nojekyll               evita processamento Jekyll no GitHub Pages
├── .github/workflows/
│   └── pages.yml           deploy automático no GitHub Pages
├── css/
│   ├── variables.css      tokens de cor, tipografia, espaçamento e easing
│   ├── base.css           reset, tipografia base, foco, utilitários
│   ├── layout.css         seções, hero, experiência, galeria, localização, rodapé
│   ├── components.css     botões, cabeçalho, menu móvel, acordeão, lightbox
│   ├── animations.css     entrada do hero, revelações, reduced-motion
│   └── responsive.css     breakpoints (320 até 1920+)
├── js/
│   ├── config.js          configuração central de contato
│   ├── main.js            aplica links de WhatsApp, telefone, Instagram e mapa
│   ├── navigation.js      estado do cabeçalho, menu móvel, seção ativa
│   ├── services.js        acordeão de serviços
│   ├── gallery.js         lightbox com dialog nativo
│   └── animations.js      revelações de rolagem e parallax
└── assets/
    ├── fonts/             woff2 locais + licença OFL
    ├── icons/             favicon, apple-touch-icon, ícone 512
    └── images/
        ├── brand/         wordmark e lockup recortados
        ├── photos/        WebP otimizados usados pela página (hero, experiência, galeria)
        ├── og/            imagem Open Graph 1200×630
        └── originals/     arquivos originais recebidos do kit (apenas locais)
```

O repositório público contém apenas `index.html`, `README.md`, `.nojekyll`, o workflow de Pages e os ativos referenciados pela página (fontes, ícones, marca, OG e as 14 fotos WebP usadas).

## Verificações realizadas (14/12/2026)

- **Playwright (Chromium)** em 320, 375, 390, 430, 768, 1024, 1440 e 1920 px: zero erros de console, zero requisições falhas e `scrollWidth === clientWidth` em todas as larguras.
- **Interações**: menu móvel abre/fecha com foco e `Esc`; acordeão mantém apenas um serviço aberto; lightbox abre, navega, fecha com `Esc` e devolve o foco ao botão de origem.
- **Rolagem real**: revelações de rolagem ativadas em todas as seções, todas as imagens carregadas e nenhum alvo clicável abaixo de 24 px.
- **Movimento reduzido**: com `prefers-reduced-motion: reduce`, hero, revelações e imagens ficam visíveis sem animação.
- **axe-core** (WCAG 2.0/2.1 A/AA + boas práticas) em 1440 e 390 px: **0 violações**.
- **Varredura responsiva**: 87 larguras de 320 a 1920 px, zero transbordamento horizontal e zero imagens quebradas.
- **Lighthouse 13.8** (mobile, servidor local): **Desempenho 98 · Acessibilidade 100 · Boas práticas 100** (SEO 63 por causa do `noindex` intencional; LCP 2,3 s, ~295 KiB). É uma medição local de demonstração, não uma garantia de resultado em produção.
- **Limitação conhecida**: via `file://`, os navegadores bloqueiam as fontes locais por CORS e usam as fontes de reserva; para ver a tipografia final, sirva a pasta por HTTP.
