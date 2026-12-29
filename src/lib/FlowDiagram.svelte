<script>
  let { slug } = $props()

  // Small hand-tuned architecture diagrams. Each node is {id,x,y,w,h,label,accent?}
  // and each edge connects node ids via explicit anchor sides, optionally dashed/curved.
  const diagrams = {
    setu: {
      viewBox: '0 0 720 220',
      nodes: [
        { id: 'app', x: 10, y: 60, w: 90, h: 36, label: 'Your App' },
        { id: 'gw', x: 180, y: 60, w: 110, h: 36, label: 'Setu', accent: true },
        { id: 'a', x: 400, y: 14, w: 120, h: 34, label: 'Provider A' },
        { id: 'b', x: 400, y: 76, w: 120, h: 34, label: 'Provider B' },
        { id: 'redis', x: 180, y: 160, w: 110, h: 34, label: 'Redis Budgets' },
        { id: 'nats', x: 400, y: 160, w: 120, h: 34, label: 'NATS JetStream' },
        { id: 'pg', x: 590, y: 160, w: 120, h: 34, label: 'Postgres Ledger' },
      ],
      edges: [
        { from: 'app', to: 'gw' },
        { from: 'gw', to: 'a' },
        { from: 'gw', to: 'b', dashed: true },
        { from: 'gw', to: 'redis' },
        { from: 'gw', to: 'nats' },
        { from: 'nats', to: 'pg' },
      ],
    },
    suraksha: {
      viewBox: '0 0 700 240',
      nodes: [
        { id: 'agent', x: 10, y: 92, w: 90, h: 36, label: 'Agent' },
        { id: 'tool', x: 128, y: 92, w: 100, h: 36, label: 'Tool Call' },
        { id: 'policy', x: 256, y: 92, w: 120, h: 36, label: 'Policy Engine', accent: true },
        { id: 'allow', x: 424, y: 20, w: 90, h: 32, label: 'Allow' },
        { id: 'block', x: 424, y: 92, w: 90, h: 32, label: 'Block' },
        { id: 'human', x: 424, y: 164, w: 110, h: 32, label: 'Human Approval' },
        { id: 'slack', x: 580, y: 164, w: 100, h: 32, label: 'Slack / Email' },
        { id: 'audit', x: 256, y: 188, w: 120, h: 32, label: 'Audit Log' },
      ],
      edges: [
        { from: 'agent', to: 'tool' },
        { from: 'tool', to: 'policy' },
        { from: 'policy', to: 'allow' },
        { from: 'policy', to: 'block' },
        { from: 'policy', to: 'human' },
        { from: 'human', to: 'slack' },
        { from: 'slack', to: 'allow', dashed: true, curve: true },
        { from: 'policy', to: 'audit', dashed: true },
      ],
    },
    moxy: {
      viewBox: '0 0 760 200',
      nodes: [
        { id: 'source', x: 10, y: 90, w: 80, h: 34, label: 'Source' },
        { id: 'lexer', x: 118, y: 90, w: 80, h: 34, label: 'Lexer' },
        { id: 'parser', x: 226, y: 90, w: 96, h: 34, label: 'Parser / AST' },
        { id: 'symtab', x: 226, y: 20, w: 96, h: 32, label: 'Symbol Table' },
        { id: 'compiler', x: 350, y: 90, w: 90, h: 34, label: 'Compiler', accent: true },
        { id: 'vm', x: 468, y: 90, w: 100, h: 34, label: 'Bytecode VM' },
        { id: 'host', x: 606, y: 90, w: 110, h: 34, label: 'Host App' },
      ],
      edges: [
        { from: 'source', to: 'lexer' },
        { from: 'lexer', to: 'parser' },
        { from: 'parser', to: 'compiler' },
        { from: 'symtab', to: 'compiler', dashed: true },
        { from: 'compiler', to: 'vm' },
        { from: 'vm', to: 'host' },
        { from: 'host', to: 'vm', dashed: true, curve: true, reverse: true },
      ],
    },
    trakio: {
      viewBox: '0 0 640 130',
      nodes: [
        { id: 'app', x: 10, y: 46, w: 130, h: 38, label: 'Android App' },
        { id: 'ble', x: 180, y: 46, w: 120, h: 38, label: 'Bluetooth LE' },
        { id: 'esp32', x: 340, y: 46, w: 110, h: 38, label: 'ESP32-C6', accent: true },
        { id: 'display', x: 490, y: 46, w: 130, h: 38, label: 'Round Display' },
      ],
      edges: [
        { from: 'app', to: 'ble' },
        { from: 'ble', to: 'esp32' },
        { from: 'esp32', to: 'display' },
      ],
    },
    daksha: {
      viewBox: '0 0 720 200',
      nodes: [
        { id: 'docs', x: 10, y: 30, w: 130, h: 34, label: 'PDF, Image, Link' },
        { id: 'read', x: 180, y: 30, w: 130, h: 34, label: 'Read and Split' },
        { id: 'index', x: 350, y: 30, w: 130, h: 34, label: 'Chroma Index' },
        { id: 'user', x: 180, y: 130, w: 130, h: 34, label: 'Your Question' },
        { id: 'chat', x: 350, y: 130, w: 130, h: 34, label: 'Chat', accent: true },
        { id: 'llm', x: 540, y: 130, w: 150, h: 34, label: 'Local Model' },
      ],
      edges: [
        { from: 'docs', to: 'read' },
        { from: 'read', to: 'index' },
        { from: 'index', to: 'chat' },
        { from: 'user', to: 'chat' },
        { from: 'chat', to: 'llm' },
      ],
    },
  }

  const diagram = $derived(diagrams[slug])

  function nodeById(nodes, id) {
    return nodes.find((n) => n.id === id)
  }

  function anchor(node, side) {
    const cx = node.x + node.w / 2
    const cy = node.y + node.h / 2
    if (side === 'right') return { x: node.x + node.w, y: cy }
    if (side === 'left') return { x: node.x, y: cy }
    if (side === 'top') return { x: cx, y: node.y }
    return { x: cx, y: node.y + node.h }
  }

  function sideFor(a, b) {
    const dx = b.x - a.x
    const dy = b.y - a.y
    if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left'
    return dy >= 0 ? 'bottom' : 'top'
  }

  function oppositeSide(side) {
    return { right: 'left', left: 'right', top: 'bottom', bottom: 'top' }[side]
  }

  function path(nodes, edge) {
    const from = nodeById(nodes, edge.from)
    const to = nodeById(nodes, edge.to)
    const fromSide = sideFor(from, to)
    const toSide = oppositeSide(fromSide)
    const p1 = anchor(from, fromSide)
    const p2 = anchor(to, toSide)

    if (!edge.curve) return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`

    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    const bend = edge.reverse ? -1 : 1
    const c1x = p1.x + dx * 0.35
    const c1y = p1.y + bend * 34
    const c2x = p1.x + dx * 0.65
    const c2y = p2.y + bend * 34
    return `M ${p1.x} ${p1.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`
  }
</script>

{#if diagram}
  <svg class="diagram" viewBox={diagram.viewBox} role="img" aria-label="architecture diagram">
    <defs>
      <marker id="arrow-{slug}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8 Z" class="arrow-head" />
      </marker>
    </defs>

    {#each diagram.edges as edge}
      <path
        d={path(diagram.nodes, edge)}
        class="edge"
        class:dashed={edge.dashed}
        marker-end="url(#arrow-{slug})"
      />
    {/each}

    {#each diagram.nodes as node}
      <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="6" class="node" class:accent={node.accent} />
      <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 4} class="label" class:accent={node.accent}>
        {node.label}
      </text>
    {/each}
  </svg>
{/if}

<style>
  .diagram {
    width: 100%;
    height: auto;
    display: block;
  }

  .node {
    fill: var(--panel-2);
    stroke: var(--border);
    stroke-width: 1;
  }

  .node.accent {
    fill: var(--accent-soft);
    stroke: var(--accent-dim);
  }

  .label {
    font-family: var(--mono);
    font-size: 11px;
    fill: var(--text-dim);
    text-anchor: middle;
  }

  .label.accent {
    fill: var(--accent);
  }

  .edge {
    fill: none;
    stroke: var(--text-faint);
    stroke-width: 1.4;
  }

  .edge.dashed {
    stroke: var(--accent-dim);
    stroke-dasharray: 4 3;
  }

  .arrow-head {
    fill: var(--text-faint);
  }
</style>
