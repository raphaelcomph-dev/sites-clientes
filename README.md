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
- [ ] Atualizar o link "Website" na ficha do Google do cliente
