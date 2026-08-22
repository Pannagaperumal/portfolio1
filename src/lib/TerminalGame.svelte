<script>
  import { unlock } from './achievements.svelte.js'

  let { game, onExit } = $props()

  let canvas = $state(null)
  let score = $state(0)
  let gameOver = $state(false)

  const COLORS = {
    bg: '#0a0f16',
    grid: '#161c26',
    accent: '#4ade80',
    amber: '#f0b429',
    danger: '#f87171',
    text: '#8b95a5',
  }

  const CELL = 14

  function handleKey(e) {
    if (e.key === 'Escape') {
      onExit?.()
      return
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
      e.preventDefault()
    }
    if (gameOver) {
      if (e.key.startsWith('Arrow') || e.key === ' ') restart()
      return
    }
    onKey?.(e.key)
  }

  let onKey
  let restart
  let stopLoop

  function setupSnake() {
    const cols = 20
    const rows = 20
    canvas.width = cols * CELL
    canvas.height = rows * CELL
    const ctx = canvas.getContext('2d')

    let snake, dir, nextDir, food, timer

    function place() {
      snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
      dir = { x: 1, y: 0 }
      nextDir = dir
      score = 0
      gameOver = false
      food = spawnFood()
    }

    function spawnFood() {
      while (true) {
        const p = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) }
        if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p
      }
    }

    function tick() {
      dir = nextDir
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y }

      if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows || snake.some((s) => s.x === head.x && s.y === head.y)) {
        gameOver = true
        return
      }

      snake.unshift(head)
      if (head.x === food.x && head.y === food.y) {
        score += 10
        food = spawnFood()
        if (score >= 100) unlock('snake')
      } else {
        snake.pop()
      }
    }

    function draw() {
      ctx.fillStyle = COLORS.bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = COLORS.amber
      ctx.fillRect(food.x * CELL + 1, food.y * CELL + 1, CELL - 2, CELL - 2)
      snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? COLORS.accent : 'rgba(74, 222, 128, 0.65)'
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2)
      })
      if (gameOver) drawGameOver(ctx)
    }

    function loop() {
      if (!gameOver) tick()
      draw()
    }

    onKey = (key) => {
      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      }
      const d = map[key]
      if (!d) return
      if (d.x === -dir.x && d.y === -dir.y && snake.length > 1) return
      nextDir = d
    }

    restart = () => {
      place()
      draw()
    }

    place()
    draw()
    timer = setInterval(loop, 110)
    stopLoop = () => clearInterval(timer)
  }

  function setupBlocks() {
    const cols = 10
    const rows = 16
    canvas.width = cols * CELL
    canvas.height = rows * CELL
    const ctx = canvas.getContext('2d')

    const SHAPES = {
      I: { color: COLORS.accent, rot: [[[0, 1], [1, 1], [2, 1], [3, 1]], [[2, 0], [2, 1], [2, 2], [2, 3]]] },
      O: { color: COLORS.amber, rot: [[[1, 0], [2, 0], [1, 1], [2, 1]]] },
      T: { color: '#a78bfa', rot: [[[1, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [1, 1], [2, 1], [1, 2]], [[0, 1], [1, 1], [2, 1], [1, 2]], [[1, 0], [0, 1], [1, 1], [1, 2]]] },
      S: { color: '#4ade80', rot: [[[1, 0], [2, 0], [0, 1], [1, 1]], [[1, 0], [1, 1], [2, 1], [2, 2]]] },
      Z: { color: '#f87171', rot: [[[0, 0], [1, 0], [1, 1], [2, 1]], [[2, 0], [1, 1], [2, 1], [1, 2]]] },
      J: { color: '#60a5fa', rot: [[[0, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [2, 0], [1, 1], [1, 2]], [[0, 1], [1, 1], [2, 1], [2, 2]], [[1, 0], [1, 1], [0, 2], [1, 2]]] },
      L: { color: '#fb923c', rot: [[[2, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [1, 1], [1, 2], [2, 2]], [[0, 1], [1, 1], [2, 1], [0, 2]], [[0, 0], [1, 0], [1, 1], [1, 2]]] },
    }
    const KEYS = Object.keys(SHAPES)

    let grid, piece, timer, speed

    function place() {
      grid = Array.from({ length: rows }, () => Array(cols).fill(null))
      score = 0
      gameOver = false
      speed = 480
      piece = spawn()
    }

    function spawn() {
      const key = KEYS[Math.floor(Math.random() * KEYS.length)]
      const shape = SHAPES[key]
      const p = { key, shape, r: 0, x: 3, y: -1 }
      if (collides(p, 0, 0, 0)) gameOver = true
      return p
    }

    function cells(p, rOverride, xOff, yOff) {
      const r = rOverride ?? p.r
      const states = p.shape.rot
      const offs = states[r % states.length]
      return offs.map(([ox, oy]) => ({ x: p.x + ox + xOff, y: p.y + oy + yOff }))
    }

    function collides(p, dx, dy, dr) {
      const test = cells(p, p.r + dr, dx, dy)
      return test.some(({ x, y }) => x < 0 || x >= cols || y >= rows || (y >= 0 && grid[y][x]))
    }

    function lock() {
      cells(piece, piece.r, 0, 0).forEach(({ x, y }) => {
        if (y >= 0) grid[y][x] = piece.shape.color
      })
      let cleared = 0
      for (let y = rows - 1; y >= 0; y--) {
        if (grid[y].every((c) => c)) {
          grid.splice(y, 1)
          grid.unshift(Array(cols).fill(null))
          cleared++
          y++
        }
      }
      if (cleared) {
        score += [0, 10, 30, 50, 80][cleared]
        speed = Math.max(140, speed - cleared * 12)
        if (score >= 100) unlock('blocks')
      }
      piece = spawn()
    }

    function tick() {
      if (!collides(piece, 0, 1, 0)) piece.y++
      else lock()
    }

    function draw() {
      ctx.fillStyle = COLORS.bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = COLORS.grid
      for (let x = 0; x <= cols; x++) {
        ctx.beginPath()
        ctx.moveTo(x * CELL, 0)
        ctx.lineTo(x * CELL, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y <= rows; y++) {
        ctx.beginPath()
        ctx.moveTo(0, y * CELL)
        ctx.lineTo(canvas.width, y * CELL)
        ctx.stroke()
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (grid[y][x]) {
            ctx.fillStyle = grid[y][x]
            ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2)
          }
        }
      }
      if (!gameOver) {
        ctx.fillStyle = piece.shape.color
        cells(piece, piece.r, 0, 0).forEach(({ x, y }) => {
          if (y >= 0) ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2)
        })
      }
      if (gameOver) drawGameOver(ctx)
    }

    let acc = 0
    let last = performance.now()
    function loop(now) {
      const dt = now - last
      last = now
      if (!gameOver) {
        acc += dt
        if (acc >= speed) {
          acc = 0
          tick()
        }
      }
      draw()
      raf = requestAnimationFrame(loop)
    }

    onKey = (key) => {
      if (key === 'ArrowLeft' && !collides(piece, -1, 0, 0)) piece.x--
      else if (key === 'ArrowRight' && !collides(piece, 1, 0, 0)) piece.x++
      else if (key === 'ArrowDown' && !collides(piece, 0, 1, 0)) piece.y++
      else if (key === 'ArrowUp') {
        if (!collides(piece, 0, 0, 1)) piece.r++
        else if (!collides(piece, -1, 0, 1)) { piece.x--; piece.r++ }
        else if (!collides(piece, 1, 0, 1)) { piece.x++; piece.r++ }
      }
    }

    restart = () => place()

    let raf
    place()
    raf = requestAnimationFrame(loop)
    stopLoop = () => cancelAnimationFrame(raf)
  }

  function drawGameOver(ctx) {
    ctx.fillStyle = 'rgba(5, 7, 10, 0.75)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = COLORS.danger
    ctx.font = '600 13px monospace'
    ctx.textAlign = 'center'
    ctx.fillText('game over', canvas.width / 2, canvas.height / 2 - 6)
    ctx.fillStyle = COLORS.text
    ctx.font = '11px monospace'
    ctx.fillText('press any key to retry', canvas.width / 2, canvas.height / 2 + 14)
  }

  $effect(() => {
    if (game === 'snake') setupSnake()
    else if (game === 'blocks') setupBlocks()

    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      stopLoop?.()
    }
  })
</script>

<div class="game">
  <div class="game-head mono">
    <span>{game === 'snake' ? 'snake' : 'blocks'}</span>
    <span class="score">score {score}</span>
    <button class="quit" onclick={onExit}>esc to quit</button>
  </div>
  <canvas bind:this={canvas}></canvas>
  <p class="hint mono">
    {#if game === 'snake'}arrow keys to move{:else}← → move · ↑ rotate · ↓ drop{/if}
  </p>
</div>

<style>
  .game {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 16px;
    flex: 1;
    justify-content: center;
  }

  .game-head {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 11.5px;
    color: var(--text-dim);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .score {
    color: var(--accent);
    margin-left: auto;
  }

  .quit {
    background: none;
    border: 1px solid var(--border);
    color: var(--text-faint);
    font-size: 10.5px;
    padding: 3px 8px;
    border-radius: 100px;
    text-transform: none;
    letter-spacing: normal;
  }

  .quit:hover {
    color: var(--danger);
  }

  canvas {
    border: 1px solid var(--border);
    border-radius: 6px;
    image-rendering: pixelated;
  }

  .hint {
    font-size: 11px;
    color: var(--text-faint);
  }
</style>
