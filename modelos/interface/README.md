# Interface Cooperacre

Biblioteca de componentes em CSS para os sistemas. Versão 0.1.0 (21/12/2026).
Abra `vitrine.html` no navegador para ver todas as peças.

## Como usar

1. Copie `cooperacre.css` para o projeto. A cópia não é editada: mudança se faz aqui e é copiada de novo.
2. Ligue o arquivo (`<link rel="stylesheet" href="cooperacre.css">`, ou, no React, `@import` no CSS principal, sempre **depois** de `@import "tailwindcss"`).
3. Fontes: Inter e Outfit. Sem elas, o navegador usa a fonte do sistema.
4. Tema escuro: classe `dark` no `<html>` ou `<body>`. Fundo e texto da página: classe `ca-pagina`.

## Efeitos (opcional, em avaliação)

`cooperacre-efeitos.css` e `cooperacre-efeitos.js`, com a classe `ca-efeitos` no `<body>`: fundo desenhado (`fundo.svg`, embutido no
CSS) que acende perto do mouse, cartões com espessura, inclinação nos cartões de número e barras com volume. Tabela e texto continuam limpos.

## Regras

- Classes começam com `ca-` e cores com `--ca-`, para não colidir com o que o sistema já tem.
- O arquivo usa `@layer components`: o Tailwind consegue sobrepor. Em CSS comum, regras antigas do sistema
  (como estilo geral de `button` ou `table`) vencem a biblioteca: retire-as na tela que for migrada.
  No Comissão o `style.css` não tem camada e vale para a página inteira: na migração, colocá-lo numa camada abaixo
  (`@layer legado, components;`).
- Texto sobre fundo colorido é sempre neutro (`--ca-texto`), nunca da cor do fundo. A cor fica no fundo, no símbolo ou na barra.
- Verde é marca e ação. Subiu, caiu e aviso sempre têm símbolo ou texto, não só cor.
- Gráfico completo continua no ECharts, lendo as cores `--ca-`.
- Peça nova entra primeiro na vitrine, é aprovada e só depois vai para um sistema.
- Aplicação nos sistemas: uma tela por vez, com aprovação.

O "conferente" do carregamento precisa do SVG que está em `vitrine.html`, além do CSS. As classes `.conferente` e `.cf-*` são a exceção ao prefixo `ca-`.
