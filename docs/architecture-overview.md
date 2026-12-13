# Arquitetura e escopo técnico

## Organização do código

script.js: eventos de teclado e toque, salto, detecção de colisão e reinício; style.css: animações; index.html: estrutura.

## Fluxo de execução

```text
Navegador --> DOM e eventos --> script.js --> classes CSS e temporizadores
```

## Estado da implementação

Não há backend, contas nem banco. O PR #2 propõe ciclo único e testes de regressão.

A descrição considera a branch principal e identifica separadamente propostas em revisão. Um pull request não comprova que uma alteração foi integrada ou testada.

## Validação para entrega

Abrir index.html, testar salto, colisão e reinício em desktop e celular. Executar node --check script.js. Recursos de terceiros não implicam licença comercial.

## Decisões de manutenção

Preservar compatibilidade e arquivos de usuários, revisar alterações por pull request quando houver impacto funcional e registrar somente resultados de testes efetivamente executados. Não incluir credenciais, dados de clientes ou artefatos de produção no repositório.
