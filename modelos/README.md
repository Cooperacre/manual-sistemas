# Modelos de governança

Arquivos-padrão copiados para todos os repositórios da Cooperacre. Esta pasta é
a fonte única: mudança no padrão é feita aqui, sobe a versão no cabeçalho do
`GOVERNANCA.md` e é copiada para cada projeto. Não faz parte do site.

| Arquivo | Vai para o projeto como | Observação |
|---|---|---|
| `GOVERNANCA.md` | `GOVERNANCA.md` (versionado) | Copiado inteiro, sem editar no projeto. |
| `CHANGELOG.md` | `CHANGELOG.md` | Só quando o projeto ainda não tem; depois é mantido no projeto. |
| `rodape-readme.md` | fim do `README.md` | Igual em todos os projetos. |
| `gitignore-base` | fim do `.gitignore` | Bloco acrescentado ao que o projeto já ignora. |
| `README-modelo.md` | `README.md` | Só em projeto novo ou README refeito; preenchido no projeto. Termina com o `rodape-readme.md`. |
| `CLAUDE-modelo.md` | `CLAUDE.md` (versionado) | Contexto para manter o sistema de outra máquina. Preenchido no projeto. |
| `CLAUDE.local-modelo.md` | `CLAUDE.local.md` (fora do git) | Detalhes, dado sensível e contexto de negócio. Preenchido no projeto. |

Os três últimos são pontos de partida e não têm versão: mudar um deles não sobe a
versão do `GOVERNANCA.md` nem exige copiar nada para os projetos que já existem.

No `CLAUDE.md` de cada projeto, logo abaixo do título, entra a linha que faz o
Claude Code carregar as regras comuns:

```
Regras comuns da Cooperacre (mudanças, changelog, credenciais, IA): @GOVERNANCA.md
```
