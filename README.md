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

## Publicar
Nenhum workflow do GitHub roda sozinho neste repo: todo deploy é manual (CLI ou "Run workflow" no Actions).
```bash
firebase deploy --only hosting:lautoservcar          # um cliente
firebase deploy --only hosting                       # todos
```

## Checklist da demonstração (antes do "sim")
- [ ] `<meta name="robots" content="noindex, nofollow">` presente
- [ ] Rodapé com "Versão de demonstração"
- [ ] Se o cliente recusar: `firebase hosting:disable --site <site-id>` no mesmo dia

## Checklist de produção (depois do "sim")
- [ ] Remover `noindex` e o texto de demonstração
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
