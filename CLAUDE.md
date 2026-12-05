@AGENTS.md

# UC Site Kit (protocolo v5)

Base dos sites da Universo Criativo. Cada site novo nasce de uma cópia deste repositório.
O passo a passo completo está em `docs/PROTOCOLO.md`.

## Regras fixas
- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento, extra)`, que empurra no dataLayer
  (o GTM distribui para GA4, Google Ads e Meta) e grava em `public.site_leads` via RPC `registrar_lead_site`.
  Eventos: whatsapp_click, form_submit, call_click. Parâmetros: local, unidade. Nunca disparar fbq/gtag direto no código.
- Dados pessoais (nome, telefone, e-mail) nunca vão para o dataLayer: só para o Supabase.
- Segredos (token CAPI etc.) nunca entram no código nem no Supabase de briefing: só variáveis da Vercel.
- Fontes servidas pelo próprio site em `app/fonts` (o ambiente do Claude não alcança o Google Fonts).
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
- A identidade visual é criada para cada cliente. Nunca copiar o CSS ou a composição de outro cliente.
- Antes de publicar: `npm run build` e `npm run lint` sem erro, capturas em 1440 e 390 revisadas,
  Lighthouse mobile 90+, clique de cada WhatsApp testado (dataLayer + linha em site_leads, depois apagar o teste).

## Este projeto
- Cliente: MA Fisioterapia Esportiva & Saúde (Magno Araújo), Porto Velho/RO
- Briefing: sem linha em `public.site_briefings` (contexto tirado das campanhas Meta/Google, Instagram, Google Meu Negócio e da LP antiga `ney-glitch/ma-fisioterapia-lp`)
- Site em `public.sites`: slug `ma-fisioterapia`
- GTM: GTM-KLFVKR7D (mesmo contêiner do domínio, atualizado para os eventos do kit) · GA4: G-QX964CE9RG (propriedade 538646445) · Google Ads: 2276946666 · Meta CA: 1855029424976079
- Identidade: amarelo #FFCA01 e preto da logo; Oswald (títulos) e Manrope (texto); faixa "mural" com as cores das pinturas da clínica.
- Fotos: equipe em estúdio (pasta UC/sites/ma-fisio-2) e fotos reais da clínica da LP antiga. Não usar a LP antiga como referência visual.
