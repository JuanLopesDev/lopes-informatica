# Lopes Informática — site

React + TypeScript, Vite, Tailwind CSS, Motion, Lucide e React Router.

## Rodar

    npm install
    npm run dev        # desenvolvimento
    npm run build      # site final em dist/ (um HTML por página, para SEO)

## Colocar seus contatos

Edite `src/config/empresa.ts`:

| Campo | Exemplo |
|---|---|
| `whatsapp` | `'5524999357885'` (já preenchido) |
| `instagram` | `'lopesinformatica'` |
| `horario` | `'Segunda a sexta, das 9h às 18h'` |
| `siteUrl` | `'https://seudominio.com.br'` (gera sitemap, robots e canonical) |

O WhatsApp já está configurado. Mascote e avatar ficam em `src/assets`; as peças do PC 3D em `src/data/componentes.ts` e `src/components/pc`.

## Publicar

Este repositório é publicado em `https://juanlopesdev.github.io/lopes-informatica/`.
O workflow `.github/workflows/deploy.yml` instala as dependências, compila o site e envia `dist/` ao GitHub Pages a cada atualização da branch `main`.
Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions** como origem.

Se o nome do repositório mudar, atualize `base` em `vite.config.ts` e `siteUrl` em `src/config/empresa.ts`.

Envie o conteúdo de `dist/` para Netlify, Vercel, Cloudflare Pages ou qualquer hospedagem estática.
No Netlify/Vercel: comando `npm run build`, pasta `dist`.

## Depois de publicar

- Criar o Perfil da Empresa no Google (é o que mais pesa em buscas locais).
- Trocar/somar fotos reais da sua bancada e de PCs que você montar.

## Estrutura

    src/config      dados da empresa
    src/data        serviços, sintomas e textos de SEO
    src/components  cabeçalho, rodapé, PC 3D, blocos, contato
    src/pages       páginas
