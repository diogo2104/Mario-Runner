# Mario Runner

Jogo de navegador inspirado em jogos clássicos de plataforma, desenvolvido para praticar manipulação do DOM, eventos e animações.

## Funcionalidades
- Salto com Espaço, seta para cima ou toque na área do jogo.
- Obstáculo animado e detecção de colisão.
- Tela de fim de jogo e reinício.

## Tecnologias
HTML, CSS e JavaScript.

## Executar
Clone o repositório e abra `index.html` no navegador. Não é necessário instalar dependências.

## Estrutura
- `index.html`: interface.
- `style.css`: estilos e animações.
- `script.js`: lógica de jogo.
- `assets/`: recursos visuais.

## Estado
Projeto de estudo. Os personagens e recursos de terceiros pertencem aos seus respectivos titulares; não há autorização comercial implícita.

**Autor:** Diogo Alessandro de Paula.

## Testes de regressão

Com Node.js 22, execute `node --check script.js` e `node --test tests/game.test.mjs`. Os testes utilizam DOM e temporizadores simulados, verificando salto, colisão e reinício. A experiência visual e os controles em dispositivos reais ainda devem ser testados no navegador.
