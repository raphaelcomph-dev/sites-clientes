# Sites de clientes

Um projeto Firebase, um site de Hosting por cliente. Cada cliente tem sua pasta em `sites/<cliente>/public`.

## Primeira vez
1. Projeto Firebase: `sites-clientes-ad2e3` (já configurado no `.firebaserc`).
2. Ative o plano Blaze com alerta de orçamento (Google Cloud > Faturamento > Orçamentos e alertas). A cota de Hosting é do projeto inteiro, somando todos os sites.
3. `firebase login`

## Adicionar um cliente
```bash
firebase hosting:sites:create <site-id>              # ex.: lautoservcar -> lautoservcar.web.app
firebase target:apply hosting <cliente> <site-id>
```
Depois, crie `sites/<cliente>/public/` e adicione um bloco em `firebase.json` com `"target": "<cliente>"`.

## Crédito no rodapé (todo site, sempre)
Todo site, da demonstração à produção, leva no rodapé quem criou e mantém o site, com link para raphael.com.ph. É por ele
que um visitante (ou o próprio cliente) acha como falar comigo. Ele nunca sai, nem na troca de demonstração para produção.
```html
<span class="credito">Site criado e mantido por Raphael Soares · <a href="https://raphael.com.ph" target="_blank" rel="noopener">raphael.com.ph</a></span>
```
- Visível sem esforço: mesmo tamanho do texto da base do rodapé, link com cor de destaque e sublinhado.
- Botão flutuante (WhatsApp, status) não pode cobrir o crédito: dê folga embaixo da base do rodapé no computador e
  confira com a página rolada até o fim, no computador e no celular.
- `rel="noopener"` sem `noreferrer`, para o raphael.com.ph saber de qual site veio a visita.

## Publicar
Nenhum workflow do GitHub roda sozinho neste repo: todo deploy é manual (CLI ou "Run workflow" no Actions).
```bash
firebase deploy --only hosting:lautoservcar          # um cliente
firebase deploy --only hosting                       # todos
```

## Checklist da demonstração (antes do "sim")
- [ ] `<meta name="robots" content="noindex, nofollow">` presente
- [ ] Rodapé com "Versão de demonstração" e o crédito
- [ ] Se o cliente recusar: `firebase hosting:disable --site <site-id>` no mesmo dia

## Checklist de produção (depois do "sim")
- [ ] Remover `noindex` e o texto de demonstração (o crédito fica)
- [ ] Domínio no CNPJ do cliente; apontar DNS (Console > Hosting > Adicionar domínio personalizado)
- [ ] Atualizar o link "Website" na ficha do Google do cliente, com UTM (`?utm_source=google&utm_medium=organic&utm_campaign=ficha_google`)

## Google Analytics (GA4)
Uma propriedade por cliente, todas na conta "Clientes". Não vincule pelo Firebase: isso cria uma propriedade só para o projeto
inteiro e mistura os clientes.
- O ID de medição vai na constante `GA_ID`, no `<head>` do site; vazio desliga o rastreamento.
- Na propriedade: retenção de 14 meses, dimensões personalizadas de escopo Evento para os parâmetros que o site envia, e
  `clique_whatsapp` (uma vez por sessão) e `envio_formulario` (uma vez por evento) como eventos principais, criados com
  "Criar com código" e sem valor padrão.
- **Suas visitas não contam:** abra `https://<site>/?interno=1` uma vez em cada aparelho e navegador que você usa. Ele fica
  marcado e não carrega o GA4. Para testar eventos no Tempo real, abra `?interno=0` e marque de novo depois. Janela anônima
  ou dados do navegador apagados perdem a marca.

## Exceção: Clínica Reabilit (`sites/clinica-reabilit`)
Site em produção em clinicareabilit.com, migrado do repo `clinica-reabilit`. Diferente dos demais:
- Tem build (Parcel): `npm ci && npm run build` dentro da pasta gera `dist/`.
- Continua no projeto Firebase próprio `clinica-reabilit-website`, com `firebase.json`/`.firebaserc` dentro da pasta.
  Para publicar à mão, rode o deploy de dentro dela: `cd sites/clinica-reabilit && firebase deploy --only hosting`.
- Workflows `.github/workflows/clinica-reabilit-*.yml` só rodam por disparo manual (Actions > Run workflow).
  O de produção só publica a partir da `main`. Precisam do secret `FIREBASE_SERVICE_ACCOUNT_CLINICA_REABILIT` neste repo.

## Chalé Refúgio dos Corais (`sites/chalerefugiodoscorais`)
Site estático, sem build, no mesmo projeto Firebase dos demais (target `chalerefugiodoscorais`). Em produção desde o
início: não leva `noindex` nem o rodapé de demonstração.
- **Calendário do formulário de reservas:** lê ao vivo os feeds do Organizi (`<feed>.json`, formato
  `{ from, busy: [{ start, end }] }`, `end` exclusivo, CORS aberto). As URLs dos feeds ficam na constante `FEEDS`
  do `index.html`; se o `.json` falhar, o site tenta o `.ics` e, por último, `disponibilidade.json`.
- **`disponibilidade.json`** é só a cópia de segurança (com `atualizado`). Vale regerar quando o Organizi mudar muito,
  mas o site não depende dele para funcionar.
- **Fotos de terceiros:** a foto "A vila de Japaratinga vista do Monte Tabor" é CC BY 2.0. A linha de crédito embaixo
  da seção Japaratinga precisa ficar enquanto a foto estiver no site.
