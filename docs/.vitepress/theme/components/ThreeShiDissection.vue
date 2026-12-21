<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const SEVEN_CHARS = [
  { char: '是', pos: '指示代词', posEn: 'Pronoun', gloss: '这一（破）', glossEn: 'This', tone: 'neutral' },
  { char: '破', pos: '动词', posEn: 'Verb', gloss: '破除', glossEn: 'Refutes', tone: 'neutral' },
  { char: '非', pos: '动词', posEn: 'Verb', gloss: '否定 (−1)', glossEn: 'Negate (−1)', tone: 'fei' },
  { char: '是', pos: '名物化', posEn: 'Nominal', gloss: '肯定 (+1)', glossEn: 'Affirm (+1)', tone: 'shi' },
  { char: '犹', pos: '副词', posEn: 'Adverb', gloss: '仍然', glossEn: 'Still', tone: 'neutral' },
  { char: '是', pos: '系词', posEn: 'Copula', gloss: '是', glossEn: 'Is', tone: 'neutral' },
  { char: '非', pos: '名词化', posEn: 'Nominal', gloss: '非一边 (−1)', glossEn: 'No (−1)', tone: 'fei' }
]
</script>

<template>
  <div class="dissect-card" :aria-label="isEn ? 'Grammar dissection of three roles of Shi' : '是破非是犹是非七字三是非词性解剖'">
    <div class="dissect-head">
      <strong>
        {{
          isEn
            ? 'Micro-Grammar Dissection: Three Roles of “是” in Seven Characters'
            : '显微词性解剖：「是破非是，犹是非」七字三“是”'
        }}
      </strong>
      <span>{{ isEn ? 'Three distinct parts of speech—never color blindly' : '三个“是”身份各异，不能一概标红' }}</span>
    </div>

    <div class="dissect-grid">
      <div
        v-for="(item, idx) in SEVEN_CHARS"
        :key="idx"
        class="dissect-cell"
        :class="'tone-' + item.tone"
      >
        <span class="d-char">{{ item.char }}</span>
        <span class="d-pos">{{ isEn ? item.posEn : item.pos }}</span>
        <span class="d-gloss">{{ isEn ? item.glossEn : item.gloss }}</span>
      </div>
    </div>

    <p class="dissect-note" v-if="!isEn">
      连起来即：<strong>这一破，是对“肯定”的否定，仍然是“非”</strong>。同理后句「即<strong>是</strong><span class="nyn-shi">是<sup class="nyn-sup">+</sup></span>」里，前一个“是”为系词（正好是），后一个“是”才是肯定一边（+1）。
    </p>
    <p class="dissect-note" v-else>
      Read together: <strong>This refutation negates “affirmation,” and still is “negation.”</strong> Likewise in <em>即<strong>是</strong><span class="nyn-shi">是<sup class="nyn-sup">+</sup></span></em>, the first 是 is the copula (“precisely is”), while the second 是 is the side of affirmation (+1).
    </p>
  </div>
</template>

<style scoped>
.dissect-card {
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  padding: 20px 22px;
  margin: 22px 0;
}

.dissect-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 14.5px;
}

.dissect-head span {
  font-size: 12px;
  color: var(--nyn-faint);
}

.dissect-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
}

.dissect-cell {
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
  padding: 12px 4px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dissect-cell.tone-shi {
  background: var(--nyn-shi-bg);
  border-color: var(--nyn-shi-border);
}

.dissect-cell.tone-fei {
  background: var(--nyn-fei-bg);
  border-color: var(--nyn-fei-border);
}

.d-char {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
}

.tone-shi .d-char {
  color: var(--nyn-shi);
}

.tone-fei .d-char {
  color: var(--nyn-fei);
}

.d-pos {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--nyn-muted);
  white-space: nowrap;
}

.d-gloss {
  font-size: 11px;
  color: var(--nyn-faint);
}

.dissect-note {
  margin: 14px 0 0;
  font-size: 13.5px;
  line-height: 1.8;
  color: var(--nyn-muted);
}

@media (max-width: 640px) {
  .dissect-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
