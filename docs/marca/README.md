# Marca Wolflower

Tudo o que foi definido sobre a marca está em [manual-de-marca-wolflower.md](manual-de-marca-wolflower.md): posicionamento, significado do nome, frentes de atuação, tom de voz, cores, tipografia, regras do logotipo e o que ainda está em aberto. Cole esse arquivo inteiro como contexto antes de pedir qualquer peça a uma IA, a um designer ou a um redator.

## Arquivos do logotipo (A2 · Loba no globo)

Todos os SVG têm o texto convertido em curvas e todos os PNG têm fundo transparente.

| Pasta | Arquivo | Uso |
| --- | --- | --- |
| `logo/horizontal/` | `wolflower-logo-horizontal` (.svg/.png) | Site, propostas, documentos, assinatura de e-mail (fundo claro) |
| | `wolflower-logo-horizontal-negativo` (.svg/.png) | Fundos azul-marinho, slides escuros, tema escuro |
| `logo/simbolo/` | `wolflower-simbolo` e `-negativo` | Só o globo com a loba, para peças grandes |
| `logo/icone/` | `wolflower-icone-claro-globo` | Foto de perfil em fundo claro (64 px ou mais) |
| | `wolflower-icone-globo` | Foto de perfil, versão escura |
| | `wolflower-icone-claro` e `wolflower-icone` | Versões sem os riscos do globo |
| `logo/favicon/` | `favicon.ico`, `favicon.svg`, `favicon-16/32/48.png`, `apple-touch-icon.png` | Aba do navegador e atalho no celular |
| `logo/google-workspace/` | `wolflower-google-workspace-320x132.png` | Admin Console do Google Workspace |

A flor dourada de cinco pétalas faz parte do símbolo em todas as versões. A única exceção é o favicon, onde ela vira um ponto dourado porque as pétalas não aparecem em 16 a 48 px.

## Imagem-alma

`imagem-alma-wolflower.png` é a ilustração que traduz a visão original da marca: a loba sentada com flores, diante do planeta cercado de conexões. Ela conta a origem da marca (Quem somos, post de lançamento, abertura de apresentações) e não substitui o logotipo. Regras de uso na seção 8.6 do manual.

## Arquivos usados pelo site

A pasta `public/brand/` na raiz do repositório tem os arquivos que o site carrega: símbolo do header, logo do rodapé, favicons, imagem de compartilhamento (`og-image.png`, 1200 x 630) e ícone para os dados estruturados. O Vite publica essa pasta como `brand/`, então no código o caminho deve usar a base do site: `` `${import.meta.env.BASE_URL}brand/wolflower-simbolo.svg` ``.
