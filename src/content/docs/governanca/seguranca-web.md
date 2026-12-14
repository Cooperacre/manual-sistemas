---
title: Checklist de segurança web
description: O mínimo que todo sistema web da Cooperacre confere antes de ir ao ar, em especial os feitos com ajuda de IA.
---

Sistemas feitos com ajuda de IA costumam **funcionar na tela** e falhar na segurança, porque a IA entrega o que foi pedido e dificilmente lembra do que não foi. Este checklist é o mínimo a conferir antes de publicar qualquer sistema web com login, formulário ou valores.

A regra de ouro: **o navegador nunca é confiável.** Tudo o que importa (quem pode ver o quê, quanto custa, se o cupom já foi usado) é decidido **no servidor**.

O responsável técnico confere o checklist antes da publicação, e quem constrói o sistema (inclusive por [vibe coding](/governanca/vibe-coding/)) entrega o checklist preenchido.

## 1. Acesso e permissões

- [ ] Toda tela de administração exige login **e o papel certo**, conferidos no servidor. Esconder o link não protege.
- [ ] Cada consulta confere se o usuário pode ver **aquele** dado. Trocar o número do registro na URL não pode mostrar dado de outra pessoa.
- [ ] Nenhuma conta ou senha padrão, e nenhuma conta de teste esquecida.
- [ ] Senhas e chaves fora do código e fora do navegador (ver [Credenciais e backup](/governanca/credenciais-e-backup/)).

## 2. O que vem do navegador não é confiável

- [ ] Preço, total, desconto, quantidade e permissão são **calculados no servidor**. O valor enviado pelo navegador é só um pedido.
- [ ] Código de uso único (cupom, protocolo, link) é marcado como usado no servidor, de uma vez só: duas tentativas ao mesmo tempo não podem usá-lo duas vezes.
- [ ] Todo campo é validado no servidor (tipo, tamanho, formato), mesmo que a tela já valide.
- [ ] Arquivo enviado tem tipo e tamanho conferidos, nome gerado pelo sistema e fica fora da pasta que executa programas.

## 3. Texto digitado e exibido

- [ ] Todo texto digitado por alguém é exibido **como texto**, nunca como código da página (evita script escondido no nome de usuário ou em um comentário).
- [ ] O banco é consultado por parâmetros, sem montar o comando juntando texto digitado.
- [ ] Mensagens de erro não mostram detalhe técnico, caminho de pasta ou comando do banco.

## 4. Login e sessão

- [ ] O sistema só funciona por HTTPS.
- [ ] Senhas guardadas com hash forte (bcrypt ou argon2), nunca em texto.
- [ ] Há limite de tentativas de login.
- [ ] Sair do sistema encerra a sessão de verdade.
- [ ] Ação que altera dado (salvar, apagar, aprovar) tem proteção contra pedido forjado (token CSRF ou equivalente).

## 5. Antes de publicar

- [ ] Modo de depuração desligado, e listagem de pastas desligada.
- [ ] Arquivos como `.env`, `.git`, backups e planilhas **não** podem ser baixados pelo navegador.
- [ ] Dependências atualizadas (`npm audit`, `composer audit` ou equivalente) e sem falha grave conhecida.
- [ ] Os registros (logs) não guardam senha nem dado pessoal.
- [ ] **Auditoria em duas passadas:** uma sessão da IA simula um atacante e lista as falhas; outra, em conversa separada, corrige. Vale só para sistema da própria Cooperacre. Testar sistema de terceiros exige autorização por escrito.
- [ ] O plano de voltar à versão anterior está claro (ver [Mudanças e versionamento](/governanca/mudancas/)).

## Teste rápido (cerca de 3 minutos)

1. **Sem login**, abra o endereço da tela de administração. Deve negar acesso.
2. **Com um usuário comum**, abra a mesma tela e tente trocar o número de um registro na URL. Deve negar acesso.
3. No campo de nome, digite `<b>teste</b>`. Deve aparecer exatamente assim, e não em negrito.
4. Se há valores, altere o preço no navegador antes de enviar. O servidor deve ignorar a mudança.
5. Se há código de uso único, use-o duas vezes. A segunda deve falhar.

## O que este checklist não faz

Não substitui a revisão do responsável técnico nem uma auditoria completa. É o piso: se algum item falha, o sistema não vai ao ar até corrigir. Os itens vêm de falhas comuns em sistemas feitos com IA e das categorias do OWASP Top 10.
