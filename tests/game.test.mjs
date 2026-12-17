import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../script.js', import.meta.url), 'utf8');

function setup() {
    const intervals = new Map(), timeouts = new Map(), events = new Map();
    let nextId = 0;
    function element(rect) {
        const handlers = new Map(), classes = new Set();
        return {
            style: {}, offsetLeft: rect.left, rect, handlers, classes,
            getBoundingClientRect() { return this.rect; },
            classList: { add: c => classes.add(c), remove: c => classes.delete(c) },
            addEventListener: (name, handler) => handlers.set(name, handler),
            focus() { this.focused = true; },
        };
    }
    const mario = element({left:0,right:100,top:300,bottom:400});
    const pipe = element({left:200,right:260,top:340,bottom:400});
    const cloud = element({left:200,right:700,top:0,bottom:100});
    const overlay = element({left:0}), restart = element({left:0}), board = element({left:0});
    const elements = {'.mario':mario,'.pipe':pipe,'.cloud':cloud,'.game-over':overlay,'.restart':restart,'.game-board':board};
    vm.runInNewContext(source, {
        document: { querySelector: selector => elements[selector], addEventListener: (name, handler) => events.set(name, handler) },
        getComputedStyle: () => ({bottom:'0px'}),
        setInterval: fn => { intervals.set(++nextId, fn); return nextId; },
        clearInterval: id => intervals.delete(id),
        setTimeout: fn => { timeouts.set(++nextId, fn); return nextId; },
        clearTimeout: id => timeouts.delete(id),
    });
    const key = (value, repeat=false) => events.get('keydown')({key:value,repeat,preventDefault(){}});
    const tick = () => [...intervals.values()].forEach(fn => fn());
    const collide = () => { pipe.rect = {left:50,right:110,top:340,bottom:400}; tick(); };
    return {intervals,timeouts,mario,pipe,overlay,restart,board,key,tick,collide};
}

test('starts a single loop and ignores restart while running', () => {
    const game = setup();
    assert.equal(game.intervals.size, 1);
    game.restart.handlers.get('click')();
    assert.equal(game.intervals.size, 1);
});
test('only jump keys start one jump timer', () => {
    const game = setup();
    game.key('a');
    assert.equal(game.timeouts.size, 0);
    game.key(' ');
    game.key('ArrowUp');
    game.board.handlers.get('pointerdown')();
    assert.equal(game.timeouts.size, 1);
    assert.ok(game.mario.classes.has('jump'));
});
test('collision stops timers and restart resets the player', () => {
    const game = setup();
    game.key(' ');
    game.collide();
    assert.equal(game.intervals.size, 0);
    assert.equal(game.timeouts.size, 0);
    assert.equal(game.overlay.style.visibility, 'visible');
    assert.ok(game.restart.focused);
    game.key(' ');
    assert.equal(game.timeouts.size, 0);
    game.restart.handlers.get('click')();
    game.restart.handlers.get('click')();
    assert.equal(game.intervals.size, 1);
    assert.equal(game.overlay.style.visibility, 'hidden');
    assert.equal(game.mario.src, 'assets/imgs/mario.gif');
    assert.equal(game.mario.style.width, '');
});
test('vertical separation avoids false collision', () => {
    const game = setup();
    game.mario.rect = {left:0,right:100,top:180,bottom:280};
    game.collide();
    assert.equal(game.intervals.size, 1);
});
