# [Nome do sistema]: contexto de manutenção

Regras comuns da Cooperacre (mudanças, changelog, credenciais, IA): @GOVERNANCA.md

<!--
  Versionado: o que outra pessoa, em outra máquina, precisa para manter o sistema sem quebrar nada.
  Fica enxuto. Referência longa vai para docs/.
  Detalhe, dado sensível, contexto comercial e caminhos desta máquina vão para o CLAUDE.local.md.
  Regra de negócio da qual o código depende fica aqui; o contexto comercial dela, no local.
  Se a hospedagem publica a raiz do repositório, este arquivo pode ficar acessível pela internet.
  Trocar o que está entre [colchetes] e apagar este comentário.
-->

[Uma ou duas frases: o que o sistema é.]

## Stack

[Linguagem, banco, hospedagem e o que não existe (framework, build).]

## Como rodar

```bash
[comandos]
```

## Onde testar

[Banco de teste próprio ou, se só existe o de produção, como testar sem expor nem alterar dado real: registros fictícios identificáveis, apagados ao fim do teste.]

## Estrutura

```text
[pasta/]    [o que fica ali]
```

## Regras que não podem quebrar

- [Regra de que o código depende, e o que quebra se ela for ignorada.]

## Como publicar e voltar

[Como publica e como volta à última versão estável. Se publicar exige ação manual, onde isso fica registrado.]
