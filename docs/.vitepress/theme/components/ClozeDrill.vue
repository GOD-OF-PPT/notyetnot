<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

type Mode = 'key' | 'relay' | 'full'

interface ClozePart {
  text: string
  blank?: boolean
  hint?: string
}

interface ClozeRow {
  label: string
  parts: ClozePart[]
}

const MODES_ZH: Record<Mode, { name: string; desc: string; rows: ClozeRow[] }> = {
  key: {
    name: '模式一 · 核心短语填空',
    desc: '遮住最容易混淆的关键短语，先默念口诀再点击揭晓。',
    rows: [
      { label: '① 四不', parts: [{ text: '心不是有，心不是无，心不非有，心不非无。' }] },
      {
        label: '② 两堕',
        parts: [
          { text: '是有是无，' },
          { text: '即堕是', blank: true, hint: '肯定堕？' },
          { text: '；非有非无，' },
          { text: '即堕非', blank: true, hint: '否定堕？' },
          { text: '。' }
        ]
      },
      {
        label: '③ 首次接力',
        parts: [
          { text: '如是，只是' },
          { text: '是非之非', blank: true, hint: '中心词：非' },
          { text: '，未是' },
          { text: '非是非非之是', blank: true, hint: '中心词：是' },
          { text: '。' }
        ]
      },
      {
        label: '④ 两破',
        parts: [
          { text: '今以双非破两是，是破非是，' },
          { text: '犹是非', blank: true, hint: '破是结果' },
          { text: '；又以双非破两非，非破非非，' },
          { text: '即是是', blank: true, hint: '破非结果' },
          { text: '。' }
        ]
      },
      {
        label: '⑤ 二次接力',
        parts: [
          { text: '如是，只是' },
          { text: '非是非非之是', blank: true, hint: '接上句“未是”' },
          { text: '，未是' },
          { text: '不非不不非、不是不不是', blank: true, hint: '中心词：不' },
          { text: '。' }
        ]
      },
      {
        label: '⑥ 收尾',
        parts: [
          { text: '是非之惑，' },
          { text: '绵微难见', blank: true, hint: '为何难察' },
          { text: '，' },
          { text: '神清虑静，细而研之', blank: true, hint: '唯一方法' },
          { text: '。' }
        ]
      }
    ]
  },
  relay: {
    name: '模式二 · 六块接力骨架',
    desc: '只留每块提示词，独立推出完整句子。',
    rows: [
      { label: '① 四不', parts: [{ text: '心不是有，心不是无，心不非有，心不非无。', blank: true, hint: '四不（2×2 格子）' }] },
      { label: '② 两堕', parts: [{ text: '是有是无，即堕是；非有非无，即堕非。', blank: true, hint: '两堕（肯定堕是，否定堕非）' }] },
      { label: '③ 只是非', parts: [{ text: '如是，只是是非之非，未是非是非非之是。', blank: true, hint: '只是非，未是是' }] },
      { label: '④ 两破', parts: [{ text: '今以双非破两是，是破非是，犹是非；又以双非破两非，非破非非，即是是。', blank: true, hint: '破是犹非，破非即是' }] },
      { label: '⑤ 只是是', parts: [{ text: '如是，只是非是非非之是，未是不非不不非、不是不不是。', blank: true, hint: '只是是，未是不' }] },
      { label: '⑥ 收尾', parts: [{ text: '是非之惑，绵微难见，神清虑静，细而研之。', blank: true, hint: '绵微难见，细而研之' }] }
    ]
  },
  full: {
    name: '模式三 · 全文默写核对',
    desc: '在心里默背整段，点击揭开核对逐字断句。',
    rows: [
      {
        label: '全文',
        parts: [
          {
            text: '明其是非者：心不是有，心不是无，心不非有，心不非无。是有是无，即堕是；非有非无，即堕非。如是，只是是非之非，未是非是非非之是。今以双非破两是，是破非是，犹是非；又以双非破两非，非破非非，即是是。如是，只是非是非非之是，未是不非不不非、不是不不是。是非之惑，绵微难见，神清虑静，细而研之。',
            blank: true,
            hint: '点击核对校正断句全文'
          }
        ]
      }
    ]
  }
}

const MODES_EN: Record<Mode, { name: string; desc: string; rows: ClozeRow[] }> = {
  key: {
    name: 'Mode 1 · Key Phrases',
    desc: 'Recall the most easily confused Classical Chinese phrases from the mnemonic, then tap each blank to verify.',
    rows: [
      { label: '① Four Nots', parts: [{ text: '心不是有，心不是无，心不非有，心不非无。' }] },
      {
        label: '② Two Falls',
        parts: [
          { text: '是有是无，' },
          { text: '即堕是 (falls into Affirmation)', blank: true, hint: 'Falls into?' },
          { text: '；非有非无，' },
          { text: '即堕非 (falls into Negation)', blank: true, hint: 'Falls into?' },
          { text: '。' }
        ]
      },
      {
        label: '③ 1st Relay',
        parts: [
          { text: '如是，只是 ' },
          { text: '是非之非 (Negation of Yes/No)', blank: true, hint: 'Head: Negation' },
          { text: '，未是 ' },
          { text: '非是非非之是 (Affirmation of Neither)', blank: true, hint: 'Head: Affirmation' },
          { text: '。' }
        ]
      },
      {
        label: '④ Two Refut.',
        parts: [
          { text: '今以双非破两是，是破非是，' },
          { text: '犹是非 (still Negation)', blank: true, hint: 'Refute Yes → ?' },
          { text: '；又以双非破两非，非破非非，' },
          { text: '即是是 (precisely Affirmation)', blank: true, hint: 'Refute No → ?' },
          { text: '。' }
        ]
      },
      {
        label: '⑤ 2nd Relay',
        parts: [
          { text: '如是，只是 ' },
          { text: '非是非非之是 (Affirmation of Neither)', blank: true, hint: 'Relays from ③' },
          { text: '，未是 ' },
          { text: '不非不不非、不是不不是 (Non-arising)', blank: true, hint: 'Head: Non-arising' },
          { text: '。' }
        ]
      },
      {
        label: '⑥ Closing',
        parts: [
          { text: '是非之惑，' },
          { text: '绵微难见 (continuous & subtle)', blank: true, hint: 'Why hard to see?' },
          { text: '，' },
          { text: '神清虑静，细而研之 (examine quietly)', blank: true, hint: 'The only method' },
          { text: '。' }
        ]
      }
    ]
  },
  relay: {
    name: 'Mode 2 · 6-Block Relay',
    desc: 'Reconstruct each of the six blocks independently from its structural cue.',
    rows: [
      { label: '① Four Nots', parts: [{ text: '心不是有，心不是无，心不非有，心不非无。', blank: true, hint: 'Four Nots (2×2 grid)' }] },
      { label: '② Two Falls', parts: [{ text: '是有是无，即堕是；非有非无，即堕非。', blank: true, hint: 'Two Falls (+1 / −1)' }] },
      { label: '③ Merely No', parts: [{ text: '如是，只是是非之非，未是非是非非之是。', blank: true, hint: 'Merely No, not yet Yes' }] },
      { label: '④ Two Refut.', parts: [{ text: '今以双非破两是，是破非是，犹是非；又以双非破两非，非破非非，即是是。', blank: true, hint: 'Refute Yes → No; Refute No → Yes' }] },
      { label: '⑤ Merely Yes', parts: [{ text: '如是，只是非是非非之是，未是不非不不非、不是不不是。', blank: true, hint: 'Merely Yes, not yet Non-arising' }] },
      { label: '⑥ Closing', parts: [{ text: '是非之惑，绵微难见，神清虑静，细而研之。', blank: true, hint: 'Subtle to see — examine quietly' }] }
    ]
  },
  full: {
    name: 'Mode 3 · Full Text Check',
    desc: 'Recite the entire passage silently, then tap to verify every clause and break.',
    rows: [
      {
        label: 'Full Text',
        parts: [
          {
            text: '明其是非者：心不是有，心不是无，心不非有，心不非无。是有是无，即堕是；非有非无，即堕非。如是，只是是非之非，未是非是非非之是。今以双非破两是，是破非是，犹是非；又以双非破两非，非破非非，即是是。如是，只是非是非非之是，未是不非不不非、不是不不是。是非之惑，绵微难见，神清虑静，细而研之。',
            blank: true,
            hint: 'Tap to reveal full corrected text'
          }
        ]
      }
    ]
  }
}

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const mode = ref<Mode>('key')
const showMantra = ref<boolean>(true)
const revealed = ref<Record<string, boolean>>({})

const activeModes = computed(() => (isEn.value ? MODES_EN : MODES_ZH))
const currentRows = computed(() => activeModes.value[mode.value].rows)

const totalBlanks = computed(() => {
  let count = 0
  currentRows.value.forEach((r) => {
    r.parts.forEach((p) => {
      if (p.blank) count++
    })
  })
  return count
})

const revealedCount = computed(() => {
  let count = 0
  currentRows.value.forEach((r, ri) => {
    r.parts.forEach((p, pi) => {
      if (p.blank && revealed.value[`${mode.value}-${ri}-${pi}`]) count++
    })
  })
  return count
})

function toggleKey(ri: number, pi: number) {
  const k = `${mode.value}-${ri}-${pi}`
  revealed.value[k] = !revealed.value[k]
}

function revealAll() {
  currentRows.value.forEach((r, ri) => {
    r.parts.forEach((p, pi) => {
      if (p.blank) revealed.value[`${mode.value}-${ri}-${pi}`] = true
    })
  })
}

function hideAll() {
  currentRows.value.forEach((r, ri) => {
    r.parts.forEach((p, pi) => {
      if (p.blank) revealed.value[`${mode.value}-${ri}-${pi}`] = false
    })
  })
}
</script>

<template>
  <div class="cloze-box" :aria-label="isEn ? 'Interactive Cloze Recall Practice' : '明其是非交互填空记忆练习'">
    <div class="cloze-top">
      <div class="cloze-tabs" role="tablist">
        <button
          v-for="(cfg, key) in activeModes"
          :key="key"
          type="button"
          class="nyn-pill"
          :class="{ active: mode === key }"
          @click="mode = key as Mode"
        >
          {{ cfg.name }}
        </button>
      </div>
      <div class="cloze-progress">
        {{ isEn ? `Revealed ${revealedCount} / ${totalBlanks}` : `已揭晓 ${revealedCount} / ${totalBlanks}` }}
      </div>
    </div>

    <p class="cloze-desc">{{ activeModes[mode].desc }}</p>

    <div v-if="showMantra" class="cloze-mantra">
      <template v-if="!isEn">
        <span>口诀：</span>
        四不，两堕；只是非，未是是；破是犹非，破非即是；只是是，未是不；绵微难见，细而研之。
      </template>
      <template v-else>
        <span>Mnemonic: </span>
        Four Nots, Two Falls; Merely Negation, not yet Affirmation; Refute Yes → still No, Refute No → back to Yes; Merely Affirmation, not yet Non-arising; Subtle to see — examine it quietly.
      </template>
    </div>

    <div class="cloze-rows">
      <div v-for="(row, ri) in currentRows" :key="ri" class="cloze-row">
        <span class="cr-label">{{ row.label }}</span>
        <div class="cr-content">
          <template v-for="(part, pi) in row.parts" :key="pi">
            <button
              v-if="part.blank"
              type="button"
              class="cloze-blank"
              :class="{ open: !!revealed[`${mode}-${ri}-${pi}`] }"
              @click="toggleKey(ri, pi)"
            >
              <span v-if="revealed[`${mode}-${ri}-${pi}`]">{{ part.text }}</span>
              <span v-else class="cb-hint">{{ part.hint || (isEn ? 'Tap to recall' : '点此回想') }}</span>
            </button>
            <span v-else>{{ part.text }}</span>
          </template>
        </div>
      </div>
    </div>

    <div class="cloze-foot">
      <button type="button" class="nyn-pill" @click="revealAll">{{ isEn ? 'Reveal All' : '全部揭晓' }}</button>
      <button type="button" class="nyn-pill" @click="hideAll">{{ isEn ? 'Hide All' : '重新遮住' }}</button>
      <button type="button" class="nyn-pill" @click="showMantra = !showMantra">
        {{ isEn ? (showMantra ? 'Hide Mnemonic' : 'Show Mnemonic') : showMantra ? '隐藏口诀提示' : '显示口诀提示' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.cloze-box {
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  padding: 22px 24px;
  margin: 24px 0;
}

.cloze-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.cloze-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cloze-progress {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--nyn-faint);
}

.cloze-desc {
  margin: 0 0 14px;
  font-size: 13.5px;
  color: var(--nyn-muted);
}

.cloze-mantra {
  padding: 12px 16px;
  margin-bottom: 18px;
  border-radius: 6px;
  background: var(--nyn-accent-soft);
  border: 1px solid var(--nyn-hair-strong);
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--nyn-ink);
}

.cloze-mantra span {
  font-weight: 700;
  color: var(--nyn-shi);
}

.cloze-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cloze-row {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 12px;
  align-items: baseline;
  padding: 12px 14px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
}

.cr-label {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--nyn-faint);
}

.cr-content {
  font-size: 16px;
  line-height: 2.15;
  color: var(--nyn-ink);
}

.cloze-blank {
  display: inline;
  font-family: var(--vp-font-family-base);
  font-size: inherit;
  line-height: 1.6;
  padding: 2px 10px;
  margin: 2px 3px;
  border-radius: 4px;
  border: 1.5px dashed var(--nyn-accent);
  background: var(--nyn-accent-soft);
  color: var(--nyn-ink);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.cloze-blank.open {
  border-style: solid;
  border-color: var(--nyn-hair-strong);
  background: var(--nyn-surface);
  font-weight: 600;
}

.cb-hint {
  font-size: 12.5px;
  color: var(--nyn-muted);
}

.cloze-foot {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 640px) {
  .cloze-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
