<script>
  let { slug } = $props()

  // Small hand-tuned architecture diagrams. Each node is {id,x,y,w,h,label,accent?}
  // and each edge connects node ids via explicit anchor sides, optionally dashed/curved.
  const diagrams = {
    suraksha: {
      viewBox: '0 0 700 240',
      nodes: [
        { id: 'agent', x: 10, y: 92, w: 90, h: 36, label: 'Agent' },
        { id: 'tool', x: 128, y: 92, w: 100, h: 36, label: 'Tool Call' },
        { id: 'policy', x: 256, y: 92, w: 120, h: 36, label: 'Policy Engine', accent: true },
        { id: 'allow', x: 424, y: 20, w: 90, h: 32, label: 'Allow' },
        { id: 'block', x: 424, y: 92, w: 90, h: 32, label: 'Block' },
        { id: 'human', x: 424, y: 164, w: 110, h: 32, label: 'Human Approval' },
        { id: 'slack', x: 580, y: 164, w: 100, h: 32, label: 'Slack' },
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
      viewBox: '0 0 700 220',
      nodes: [
        { id: 'nav', x: 10, y: 20, w: 110, h: 34, label: 'Nav Source' },
        { id: 'comm', x: 150, y: 20, w: 110, h: 34, label: 'Comm Layer' },
        { id: 'esp32', x: 290, y: 90, w: 100, h: 40, label: 'ESP32', accent: true },
        { id: 'display', x: 430, y: 20, w: 130, h: 34, label: 'Display Renderer' },
        { id: 'ui', x: 600, y: 20, w: 90, h: 34, label: 'Rider UI' },
        { id: 'power', x: 150, y: 154, w: 110, h: 34, label: 'Power Mgmt' },
      ],
      edges: [
        { from: 'nav', to: 'comm' },
        { from: 'comm', to: 'esp32' },
        { from: 'esp32', to: 'display' },
        { from: 'display', to: 'ui' },
        { from: 'power', to: 'esp32', dashed: true },
      ],
    },
    daksha: {
      viewBox: '0 0 700 200',
      nodes: [
        { id: 'upload', x: 10, y: 84, w: 110, h: 34, label: 'Document Upload' },
        { id: 'parse', x: 158, y: 84, w: 106, h: 34, label: 'Parsing / OCR' },
        { id: 'clause', x: 304, y: 22, w: 130, h: 32, label: 'Clause Extraction' },
        { id: 'summary', x: 304, y: 128, w: 130, h: 32, label: 'Summarization' },
        { id: 'chat', x: 474, y: 84, w: 120, h: 34, label: 'Chat Interface', accent: true },
        { id: 'user', x: 634, y: 84, w: 60, h: 34, label: 'User' },
      ],
      edges: [
        { from: 'upload', to: 'parse' },
        { from: 'parse', to: 'clause' },
        { from: 'parse', to: 'summary' },
        { from: 'clause', to: 'chat' },
        { from: 'summary', to: 'chat' },
        { from: 'chat', to: 'user', curve: true },
        { from: 'user', to: 'chat', dashed: true, curve: true, reverse: true },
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
