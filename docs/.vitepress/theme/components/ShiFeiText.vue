<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'
import { PASSAGE_BLOCKS, MISPUNCT_SEGMENTS, type TokenRole } from '../data/shifei-passage'

const props = withDefaults(
  defineProps<{
    compact?: boolean
    defaultShowPos?: boolean
  }>(),
  {
    compact: false,
    defaultShowPos: false
  }
)

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const activeId = ref<string>('1')
const showPos = ref<boolean>(props.defaultShowPos)
const showMis = ref<boolean>(false)

const activeBlock = computed(
  () => PASSAGE_BLOCKS.find((b) => b.id === activeId.value) ?? PASSAGE_BLOCKS[1]
)

function tokenClass(role: TokenRole): string {
  switch (role) {
    case 'shi':
      return 'nyn-shi'
    case 'shi-head':
      return 'nyn-shi-head'
    case 'fei':
      return 'nyn-fei'
    case 'fei-head':
      return 'nyn-fei-head'
    case 'bu-fake':
      return 'nyn-bu-fake'
    case 'bu-true':
      return 'nyn-bu-true'
    case 'copula':
    case 'pronoun':
      return showPos.value ? 'nyn-copula' : ''
    default:
      return ''
  }
}

function tokenMark(role: TokenRole): string {
  if (role === 'shi' || role === 'shi-head') return '+'
  if (role === 'fei' || role === 'fei-head') return '−'
  if (role === 'bu-true') return '○'
  return ''
}
</script>

<template>
  <div class="sf-wrap" :class="{ compact }">
    <div class="sf-bar">
      <div class="sf-legend" :aria-label="isEn ? 'Color-blind accessible semantic legend' : '色弱友好语义标注说明'">
        <span>
          <span class="nyn-shi">是<sup class="nyn-sup">+</sup></span>
          {{ isEn ? ' Affirm (+1)' : ' 肯定 (+1)' }}
        </span>
        <span>
          <span class="nyn-fei">非<sup class="nyn-sup">−</sup></span>
          {{ isEn ? ' Negate (−1)' : ' 否定 (−1)' }}
        </span>
        <span>
          <span class="nyn-bu-true">不<sup class="nyn-sup">○</sup></span>
          {{ isEn ? ' Level-4 Non-arising (0)' : ' 第4级不起表态 (0)' }}
        </span>
        <span class="sf-muted">
          {{ isEn ? 'Uncolored = Copula / Pronoun' : '无色字 = 系词 / 代词' }}
        </span>
      </div>
      <div class="sf-actions">
        <button
          type="button"
          class="nyn-pill"
          :class="{ active: showPos }"
          @click="showPos = !showPos"
        >
          {{
            isEn
              ? showPos
                ? 'POS Tags: ON'
                : 'POS Tags'
              : showPos
                ? '词性微注：开'
                : '词性微注'
          }}
        </button>
        <button
          type="button"
          class="nyn-pill"
          :class="{ active: showMis }"
          @click="showMis = !showMis"
        >
          {{
            isEn
              ? showMis
                ? 'Back to Corrected Text'
                : 'Mis-punctuation Diff'
              : showMis
                ? '回到校正断句'
                : '常见误断对比'
          }}
        </button>
      </div>
    </div>

    <!-- 校正断句原文 -->
    <div
      v-if="!showMis"
      class="sf-passage"
      role="group"
      :aria-label="isEn ? 'Annotated Classical Chinese Passage' : '明其是非校正断句原文'"
    >
      <button
        v-for="block in PASSAGE_BLOCKS"
        :key="block.id"
        type="button"
        class="sf-clause"
        :class="{ selected: activeId === block.id }"
        @click="activeId = block.id"
      >
        <span class="sf-badge">{{ isEn ? block.badgeEn : block.badge }}</span>
        <span class="sf-body-col">
          <span class="sf-tokens">
            <template v-for="(tok, idx) in block.tokens" :key="idx">
              <span :class="tokenClass(tok.role)" :title="isEn ? tok.tipEn || tok.tip : tok.tip">
                {{ tok.text }}<sup v-if="tokenMark(tok.role)" class="nyn-sup">{{ tokenMark(tok.role) }}</sup><sup v-if="showPos && (isEn ? tok.posEn : tok.pos)" class="nyn-pos">{{ isEn ? tok.posEn : tok.pos }}</sup>
              </span>
            </template>
          </span>
          <span v-if="isEn" class="sf-en-line">{{ block.enLine }}</span>
        </span>
      </button>
    </div>

    <!-- 常见误断对比 -->
    <div v-else class="sf-mis">
      <p class="sf-mis-text">
        <template v-for="(seg, idx) in MISPUNCT_SEGMENTS" :key="idx">
          <mark v-if="seg.bad" class="sf-mis-bad">{{ seg.text }}</mark>
          <span v-else>{{ seg.text }}</span>
        </template>
      </p>
      <p class="sf-mis-note" v-if="!isEn">
        <strong>常见断句为何越读越乱？</strong>
        标红处把核心名词短语「是非之非」「非是非非之是」生生切开，也破坏了第 ③ 块与第 ⑤ 块平行的「只是 X，未是 Y」接力骨架。再次点击右上角可恢复校正断句。
      </p>
      <p class="sf-mis-note" v-else>
        <strong>Why does the common punctuation confuse readers?</strong>
        The highlighted breaks slice right through the core noun phrases <em>是非之非</em> (“negation of affirmation-and-negation”) and <em>非是非非之是</em> (“affirmation of neither-affirming-nor-negating”), destroying the parallel “merely X, not yet Y” relay between Blocks ③ and ⑤. Click the button above to return to the corrected text.
      </p>
    </div>

    <!-- 轻注脚展开区 -->
    <div v-if="!showMis" class="sf-whisper" aria-live="polite">
      <div class="sf-whisper-head">
        <strong>
          {{ isEn ? `${activeBlock.badgeEn} · ${activeBlock.nameEn}` : `${activeBlock.badge} · ${activeBlock.name}` }}
        </strong>
        <span class="sf-whisper-meta">
          {{ isEn ? `${activeBlock.levelEn} · ${activeBlock.polarityEn}` : `${activeBlock.level} · ${activeBlock.polarity}` }}
        </span>
      </div>
      <p class="sf-whisper-body">{{ isEn ? activeBlock.summaryEn : activeBlock.summary }}</p>
      <p class="sf-whisper-extra">{{ isEn ? activeBlock.extraEn : activeBlock.extra }}</p>
    </div>
  </div>
</template>

<style scoped>
.sf-wrap {
  margin: 24px 0;
}

.sf-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--nyn-hair);
}

.sf-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  font-size: 12.5px;
  color: var(--nyn-muted);
}

.sf-muted {
  color: var(--nyn-faint);
}

.sf-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.sf-passage {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sf-clause {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 12px;
  align-items: baseline;
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  border-radius: 6px;
  padding: 9px 12px;
  margin: 0 -12px;
  cursor: pointer;
  color: var(--nyn-ink);
  font-family: var(--vp-font-family-base);
  transition: background-color 0.18s ease;
}

.sf-clause:hover,
.sf-clause.selected {
  background: var(--nyn-surface);
}

.sf-badge {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--nyn-faint);
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.sf-clause.selected .sf-badge {
  color: var(--nyn-shi);
  font-weight: 600;
}

.sf-body-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.sf-tokens {
  font-size: 19px;
  line-height: 2.25;
  letter-spacing: 0.04em;
}

.sf-en-line {
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--nyn-muted);
  font-style: italic;
}

.compact .sf-tokens {
  font-size: 17.5px;
  line-height: 2.15;
}

.sf-whisper {
  margin-top: 20px;
  padding: 18px 22px;
  background: var(--nyn-surface);
  border-left: 2.5px solid var(--nyn-shi);
  border-radius: 0 6px 6px 0;
}

.sf-whisper-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.sf-whisper-head strong {
  font-size: 14.5px;
  color: var(--nyn-ink);
}

.sf-whisper-meta {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--nyn-faint);
}

.sf-whisper-body {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.9;
  color: var(--nyn-ink);
}

.sf-whisper-extra {
  margin: 10px 0 0;
  padding-top: 10px;
  border-top: 1px dashed var(--nyn-hair-strong);
  font-size: 13px;
  line-height: 1.75;
  color: var(--nyn-muted);
}

.sf-mis {
  padding: 18px 22px;
  background: var(--nyn-surface);
  border-radius: 6px;
}

.sf-mis-text {
  margin: 0;
  font-size: 18px;
  line-height: 2.2;
  color: var(--nyn-muted);
}

.sf-mis-bad {
  background: var(--nyn-shi-bg);
  color: var(--nyn-shi);
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 600;
}

.sf-mis-note {
  margin: 14px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--nyn-hair);
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--nyn-muted);
}

@media (max-width: 640px) {
  .sf-clause {
    grid-template-columns: 1fr;
    gap: 2px;
    margin: 0;
    padding: 8px 10px;
  }
  .sf-tokens {
    font-size: 17px;
  }
}
</style>
