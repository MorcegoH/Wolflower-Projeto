# Wolflower Business Consulting

Site institucional em React 19, Vite e Tailwind CSS 4, com um servidor Express opcional para os formulários.

## Comandos

Requer Node.js 22.18 ou superior.

| Comando | O que faz |
| --- | --- |
| `npm install` | Instala as dependências |
| `npm run dev` | Abre o site em <http://localhost:3000>, com a API de formulários |
| `npm run lint` | Verifica os tipos |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm start` | Serve `dist/` com a API de formulários (rode o build antes) |

## Onde editar

Todos os textos ficam em `src/content/`. Para listar o que falta preencher antes da publicação, busque por `[PREENCHER:` nessa pasta.

| Para alterar | Arquivo |
| --- | --- |
| WhatsApp, e-mail, LinkedIn, endereço, atuação, agenda | `contact.ts` |
| ID do Google Analytics 4 | `tracking.ts` |
| Menu e links do rodapé | `navigation.ts` |
| Títulos e descrições para buscadores | `seo.ts` |
| Página inicial | `home.ts`, `methodFlow.ts`, `cases.ts` |
| Soluções, Sobre, Contato, Privacidade | `solutions.ts`, `about.ts`, `contactPage.ts`, `privacy.ts` |
| Treinamentos | `academy.ts`, `courses.ts` |
| Diagnóstico Flow | `diagnostico.ts` |
| Fotos | `media.ts` (arquivos em `src/assets/images/`) |

O tema claro ou escuro segue automaticamente o sistema do visitante. As cores de ambos são variáveis no início de `src/index.css`.

## Marca

O manual de marca e os arquivos do logotipo ficam em [`docs/marca/`](docs/marca/README.md). Os arquivos de marca que o site carrega (símbolo, logo do rodapé, favicons e imagem de compartilhamento) ficam em `public/brand/`.

## Estrutura

```
src/
  content/       textos e dados do site
  pages/         uma pasta por página, com as seções que só ela usa
  components/
    layout/      cabeçalho, rodapé, aviso de cookies
    forms/       campos e lógica de envio comuns aos formulários
    ui/          botões, links, imagens e outras peças reutilizáveis
    brand/       logotipo e diagrama da marca
  lib/           rotas, medição, SEO e envio de formulários
server/          API de formulários: validação, e-mail (Resend) e webhook
shared/          formato dos formulários, usado pelo site e pelo servidor
build-tools/     plugins do Vite que geram um HTML por página, sitemap e robots.txt
```

### Criar uma página

1. Adicione a rota em `src/content/seo.ts`.
2. Crie `src/pages/<rota>/NomePage.tsx` com `export default`. A pasta deve ter o mesmo nome da rota.
3. Registre a página em `PAGES`, em `src/App.tsx`.

O HTML próprio e a entrada no sitemap são gerados no build.

## Publicação

Cada push na `main` publica no GitHub Pages (`.github/workflows/deploy.yml`). Em **Settings > Pages**, a opção **Source** deve ser **GitHub Actions**. O endereço, com ou sem domínio próprio, é detectado automaticamente.

### Formulários

O GitHub Pages não executa o servidor. Para receber os formulários, escolha uma opção:

- **Serviço externo (ex.: Formspree):** crie a variável `VITE_PUBLIC_FORM_ENDPOINT` em **Settings > Secrets and variables > Actions > Variables** e publique novamente.
- **Servidor próprio:** hospede com `npm run build` e `npm start`, preenchendo as variáveis de `.env.example`.

Sem uma delas, o visitante vê uma mensagem de erro que o orienta a usar o WhatsApp.
