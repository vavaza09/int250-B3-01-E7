<script setup>
// Purely decorative composited code window — the brand's "product UI mockup" motif.
// Renders a fake editor chrome with syntax-highlighted lines.
const lines = [
  { tokens: [{ t: 'keyword', v: 'const' }, { t: 'name', v: ' createServer' }, { t: 'plain', v: ' = ' }, { t: 'fn', v: 'async' }, { t: 'plain', v: ' () => {' }] },
  { tokens: [{ t: 'plain', v: '  ' }, { t: 'keyword', v: 'const' }, { t: 'name', v: ' app' }, { t: 'plain', v: ' = ' }, { t: 'fn', v: 'express' }, { t: 'plain', v: '()' }] },
  { tokens: [] },
  { tokens: [{ t: 'plain', v: '  app.' }, { t: 'fn', v: 'use' }, { t: 'plain', v: '(' }, { t: 'str', v: "'/api'" }, { t: 'plain', v: ', router)' }] },
  { tokens: [{ t: 'plain', v: '  app.' }, { t: 'fn', v: 'use' }, { t: 'plain', v: '(cors(), json())' }] },
  { tokens: [] },
  { tokens: [{ t: 'keyword', v: '  await' }, { t: 'plain', v: ' db.' }, { t: 'fn', v: 'connect' }, { t: 'plain', v: '({' }] },
  { tokens: [{ t: 'plain', v: '    ' }, { t: 'name', v: 'host' }, { t: 'plain', v: ': ' }, { t: 'str', v: 'process.env.DB_HOST' }] },
  { tokens: [{ t: 'plain', v: '  })' }] },
  { tokens: [] },
  { tokens: [{ t: 'keyword', v: '  return' }, { t: 'plain', v: ' app.' }, { t: 'fn', v: 'listen' }, { t: 'plain', v: '(' }, { t: 'num', v: '3000' }, { t: 'plain', v: ')' }] },
  { tokens: [{ t: 'plain', v: '}' }] },
]

const tokenClass = {
  keyword: 'text-[#7dd3fc]',
  name: 'text-[#a5f3fc]',
  fn: 'text-[#86efac]',
  str: 'text-[#fca5a5]',
  num: 'text-[#fdba74]',
  plain: 'text-[#cbd5e1]',
}
</script>

<template>
  <div class="bg-canvas-night rounded-lg shadow-level-2 overflow-hidden font-mono text-[13px] select-none">
    <!-- Window chrome bar -->
    <div class="flex items-center gap-1.5 px-4 py-3 bg-canvas-night-soft border-b border-white/5">
      <span class="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-[#28c840]"></span>
      <span class="ml-4 caption text-[#5a5a5a]">server.js</span>
    </div>

    <!-- Code lines -->
    <div class="px-5 py-4 leading-6">
      <div
        v-for="(line, i) in lines"
        :key="i"
        class="flex items-start"
      >
        <span class="w-6 text-right mr-5 text-[#3a3a3a] caption shrink-0">{{ i + 1 }}</span>
        <span v-if="line.tokens.length === 0">&nbsp;</span>
        <span v-else>
          <span
            v-for="(tok, j) in line.tokens"
            :key="j"
            :class="tokenClass[tok.t]"
          >{{ tok.v }}</span>
        </span>
      </div>
    </div>

    <!-- Status bar -->
    <div class="flex items-center gap-4 px-5 py-2 bg-canvas-night-soft border-t border-white/5">
      <span class="micro text-[#5a5a5a]">JavaScript</span>
      <span class="micro text-[#5a5a5a]">UTF-8</span>
      <span class="w-1.5 h-1.5 rounded-full bg-primary ml-auto"></span>
      <span class="micro text-[#5a5a5a]">Node.js v20</span>
    </div>
  </div>
</template>
