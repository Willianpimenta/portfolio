# Willian Pimenta — Portfólio

Portfólio pessoal desenvolvido em **React + TypeScript + Vite**.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse em `http://localhost:5173`

## Imagens

Coloque os arquivos de imagem em `public/`:
- `public/perfil.jpg` — foto de perfil (seção Sobre)
- `public/evento.jpg` — foto do evento internacional (seção Trajetória)

Se os arquivos não existirem, o site exibe placeholders automáticos.

## Deploy na Vercel

1. Suba o repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) e clique em **Add New Project**
3. Importe o repositório — a Vercel detecta Vite automaticamente
4. Clique em **Deploy** (sem configuração extra necessária)
5. Após o deploy, vá em **Settings > Domains** e adicione `willianpimenta.com`
6. Ajuste o DNS do seu domínio conforme as instruções da Vercel (registro A ou CNAME)

## Estrutura

```
src/
  components/   # Nav, Hero, Sobre, Trajetoria, Stack, Projetos, AlemDoCodigo, Contato, Footer
  data/         # content.ts — todos os textos centralizados
  hooks/        # useReveal.ts — animação de entrada via IntersectionObserver
  index.css     # Design system completo (CSS Variables, tipografia, utilitários)
public/
  perfil.jpg    # Foto de perfil
  evento.jpg    # Foto do evento internacional
```
