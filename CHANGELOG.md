# CHANGELOG

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/). Versionamento: [SemVer](https://semver.org/lang/pt-BR/) (MAJOR.MINOR.PATCH).

O número atual vive em `package.json` (`version`, hoje 0.1.0).

## [Não lançado]

### Adicionado
- Biblioteca de interface 0.1.0 em `modelos/interface/` (CSS dos componentes, camada de efeitos e vitrine), para Análise Comercial e Comissão. Aplicada primeiro no Comissão.
- Governança: página "Checklist de segurança web" (acesso, dados do navegador, texto digitado, sessão e portão de publicação, com teste rápido de 3 minutos). Não muda o `GOVERNANCA.md` do padrão.
- Fichas do BaixarXML (em uso) e do CooperAcesso (pronto para uso). O catálogo passa a ter 25 soluções.
- Consulta Meta: lançamento contábil da transferência, calculadora de juros e quem lançou e baixou o pagamento, com prints.
- Controle de Vendas: módulo da Lojinha. Meta Pipeline: botão de atualizar a planilha e conferência dos totais.
- Análise Comercial: meta orçada por ciclo, vários ciclos somados, pacotes por vendedor, peso pela embalagem e contato do cliente.
- Comissão: ficha por vendedor e em partes, avisos de nota paga sem baixa e de peso errado, supermercado separado.
- Controle de Vendas: conferência da planilha do balcão e prints da Lojinha.
- Onde está o código: BaixarXML e CooperAcesso, agora com repositório na organização.
- `CLAUDE.md`: lista do que muda junto quando uma ficha entra ou muda.
- `GOVERNANCA.md` (padrão Cooperacre v1.0) e este changelog. O histórico anterior a 20/10/2026 está no git.
- Modelos de partida em `modelos/`: `README-modelo.md`, `CLAUDE-modelo.md` e `CLAUDE.local-modelo.md`, para o padrão de README e a divisão entre os dois CLAUDE ficarem escritos.

### Alterado
- Padrão Cooperacre v1.1 (`modelos/GOVERNANCA.md` e página Mudanças e versionamento): seção `### Implantação` no changelog quando publicar não basta (o que fazer e como desfazer); versão `0.x` até a entrada oficial em produção, que é a `1.0.0`; cada sistema documenta onde testa sem expor nem alterar dado real; como ler o resultado do `gitleaks dir`.
- `CLAUDE.md` (guia de manutenção para quem desenvolve e para a IA) passa a ser versionado; notas só da máquina local ficam em `CLAUDE.local.md`, fora do git.
- Padrão Cooperacre v1.2 (`modelos/GOVERNANCA.md`, `modelos/gitignore-base` e páginas Mudanças e versionamento e Desenvolvimento com IA): seção Organização do repositório, com raiz limpa, pastas gerais em inglês e regra de negócio em português, testes em `tests/`, dados reais em `local/` (fora do git), `CLAUDE.md` enxuto com o que é local em `CLAUDE.local.md`, e o PRD apagado na entrega, com o que vale passando para `docs/`. Vale para projeto novo e reorganização planejada; projeto em uso não renomeia pasta só por isso.
- Padrão Cooperacre v1.3 (`modelos/GOVERNANCA.md` e `modelos/CHANGELOG.md`): datas do changelog no padrão brasileiro (DD/MM/AAAA), inclusive no título da versão, no lugar de AAAA-MM-DD.
- Padrão Cooperacre v1.4 (`modelos/GOVERNANCA.md` e página Mudanças e versionamento): `CLAUDE.md` traz o que outra máquina precisa para manter o sistema, e detalhes, dado sensível e contexto de negócio vão para o `CLAUDE.local.md`; projeto novo parte dos modelos; hospedagem que publica a pasta do repositório bloqueia `*.md`, `docs/`, testes e `.claude/`. Motivo: o `CLAUDE.md` do webapp da Filial IV estava aberto na internet.
