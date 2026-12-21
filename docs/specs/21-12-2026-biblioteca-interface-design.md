# Biblioteca de interface Cooperacre: desenho (21/12/2026)

## Para quê
Análise Comercial e Comissão têm caras diferentes. A biblioteca dá aos dois (e aos próximos) as mesmas peças, puxadas para o visual do Análise Comercial, que é o mais marcante.

## Objetivos
- Um arquivo CSS usado pelos dois sistemas.
- Uma vitrine onde cada peça é vista e aprovada antes de entrar em sistema.
- Uma skill que faça o Claude usar essas peças em vez de inventar outras.

## Fora do escopo
- Trocar as telas dos sistemas (vem depois, tela por tela, com aprovação).
- Reescrever o Comissão em React.
- Instalar biblioteca de terceiros.
- Copiar componentes do Oversight Supply.

## Caminhos considerados
1. **CSS comum (escolhido):** serve aos dois; peças complexas (seletor, popover) seguem próprias de cada sistema.
2. Só React: mais completo, mas obriga a reescrever o Comissão.
3. Duas versões: tudo feito duas vezes, com tendência a divergir.

## Decisões do Lucas
- Verde mantido. Visual puxado para o Análise Comercial. Componentes antes de cores. CSS comum com vitrine.

## Proposta (aprovada em 21/12/2026)
- Fonte em `cooperacre-sistemas/modelos/interface/`: `cooperacre.css`, `vitrine.html`, `README.md`. Projetos recebem cópia, nunca editam a cópia.
- Verde do Análise Comercial: `#15803d` no claro, `#22c55e` no escuro. Temas claro e escuro.
- Cores com prefixo `--ca-` (o `--accent` significa coisas diferentes nos dois sistemas) e classes com prefixo `ca-`. No React, o arquivo entra sem brigar com o Tailwind.
- Outfit nos títulos e números, Inter no texto. As fontes vêm do Google Fonts, como nos sistemas hoje; sem internet, vale a fonte do sistema.
- Gráficos continuam no ECharts; a biblioteca só fornece as cores.

## Primeira leva
1. Cartão de número e cartão principal com gráfico
2. Selo de variação (subiu, caiu) e selo de aviso
3. Tabela com coluna em destaque
4. Menu lateral e cabeçalho
5. Botões e filtro de período
6. Barra de meta
7. Avisos e tela de carregamento (com o "conferente" do Comissão)

## Como conferir
- Vitrine aberta no Edge, com dados inventados, nos dois temas e em tela estreita.
- Contraste de texto de pelo menos 4,5:1.
- Foco visível no teclado e animação desligada quando o Windows pede menos movimento.
- Lucas aprova peça por peça.
