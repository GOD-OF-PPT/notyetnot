<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

const TERMS_ZH = [
  { term: '是', def: '动词：肯定；名词化：肯定这一边。也作系词“是”、代词“这”' },
  { term: '非', def: '动词：否定；名词化：否定这一边' },
  { term: '堕是 ／ 堕非', def: '落入肯定一边 ／ 落入否定一边' },
  { term: '双非', def: '两个否定，如“不是有、不是无”或“不非有、不非无”' },
  { term: '两是 ／ 两非', def: '是有、是无 ／ 非有、非无' },
  { term: '是非之非', def: '施加在是、非上的否定动作；仍属“非”一边（第 2 级）' },
  { term: '非是非非之是', def: '以“既否定是、又否定非”为内容的肯定立场（第 3 级）' },
  { term: '不非不不非、不是不不是', def: '心不起表态，也不刻意不起（第 4 级）' },
  { term: '绵 ／ 微', def: '连绵不断 ／ 细微难察' },
  { term: '表态楼梯', def: '理解全段的四级阶梯：前三级皆属表态，至第四级心不起表态' },
  { term: '表诠 ／ 遮诠', def: '正面说“是什么” ／ 用否定说“不是什么”（宗密语）' },
  { term: '四不 ／ 两堕 ／ 两破', def: '开篇四句 ／ 第二句 ／ 第五、六句的结构简称' },
  { term: '极性', def: '数学模型中表态的方向：+1 为是，−1 为非' }
]

const TERMS_EN = [
  { term: '是 (shì)', def: 'Verb: to affirm; nominalized: the side of affirmation (+1). Also functions as the copula “is” or demonstrative “this.”' },
  { term: '非 (fēi)', def: 'Verb: to negate; nominalized: the side of negation (−1).' },
  { term: '堕是 / 堕非 (Falling into Yes / No)', def: 'Slipping into the affirmative side (+1) or the negative side (−1).' },
  { term: '双非 (Double Negation)', def: 'A pair of negations, e.g. “not affirm being, not affirm non-being” or “not negate being, not negate non-being.”' },
  { term: '两是 / 两非 (Two Affirmations / Two Negations)', def: 'Affirm-being & affirm-non-being / Negate-being & negate-non-being.' },
  { term: '是非之非 (Negation of Yes/No)', def: 'Negation applied to affirmation and negation; still belongs to the Negation side (Level 2, −1).' },
  { term: '非是非非之是 (Affirmation of Neither)', def: 'An affirmative stance (+1) whose content is “neither affirming nor negating” (Level 3).' },
  { term: '不非不不非、不是不不是 (Non-arising)', def: 'Neither negating nor straining not to negate; neither affirming nor straining not to affirm (Level 4, 0 ∉ S).' },
  { term: '绵 / 微 (Continuous / Subtle)', def: 'Unending oscillation between poles / Subtle enough to hide inside higher stances.' },
  { term: '表态楼梯 (Staircase of Stance-Taking)', def: 'Four-level progression showing that Levels 1–3 are all stances, until no stance arises at Level 4.' },
  { term: '表诠 / 遮诠 (Kataphatic / Apophatic)', def: 'Zongmi’s distinction between positive predication (“what it is”) and via negativa (“what it is not”).' },
  { term: '四不 / 两堕 / 两破 (Four Nots / Two Falls / Two Refutations)', def: 'Structural shorthand for Blocks ①, ②, and ④ of the passage.' },
  { term: '极性 (Polarity)', def: 'Direction of a mental stance in the Z₂ model: +1 for affirmation, −1 for negation.' }
]

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const query = ref('')

const terms = computed(() => (isEn.value ? TERMS_EN : TERMS_ZH))

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return terms.value
  return terms.value.filter(
    (t) => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div class="gloss-wrap">
    <div class="gloss-bar">
      <input
        v-model="query"
        type="search"
        class="gloss-input"
        :placeholder="
          isEn
            ? 'Filter glossary, e.g. double negation, apophatic, polarity, Level 4…'
            : '筛选术语，例如：双非、遮诠、极性、第 4 级…'
        "
        :aria-label="isEn ? 'Filter glossary' : '筛选术语表'"
      />
      <span class="gloss-count">
        {{ isEn ? `${filtered.length} / ${terms.length} terms` : `${filtered.length} / ${terms.length} 条` }}
      </span>
    </div>

    <table class="gloss-table">
      <thead>
        <tr>
          <th style="width: 34%;">{{ isEn ? 'Term' : '术语' }}</th>
          <th>{{ isEn ? 'Definition' : '释义' }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in filtered" :key="item.term">
          <td><strong>{{ item.term }}</strong></td>
          <td>{{ item.def }}</td>
        </tr>
        <tr v-if="filtered.length === 0">
          <td colspan="2" style="text-align: center; color: var(--nyn-faint);">
            {{ isEn ? 'No matching terms found' : '未匹配到相关术语' }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.gloss-wrap {
  margin: 18px 0 28px;
}

.gloss-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.gloss-input {
  flex: 1;
  min-width: 0;
  font-family: var(--vp-font-family-base);
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid var(--nyn-hair-strong);
  background: var(--nyn-surface);
  color: var(--nyn-ink);
}

.gloss-input:focus {
  outline: none;
  border-color: var(--nyn-ink);
}

.gloss-count {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--nyn-faint);
  white-space: nowrap;
}
</style>
