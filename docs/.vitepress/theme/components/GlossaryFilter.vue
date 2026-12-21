<script setup lang="ts">
import { ref, computed } from 'vue'

const TERMS = [
  { term: '是', def: '动词：肯定；名词化：肯定这一边。也作系词“是”、代词“这”' },
  { term: '非', def: '动词：否定；名词化：否定这一边' },
  { term: '堕是 ／ 堕非', def: '落入肯定一边 ／ 落入否定一边' },
  { term: '双非', def: '两个否定，如“不是有、不是无”或“不非有、不非无”' },
  { term: '两是 ／ 两非', def: '是有、是无 ／ 非有、非无' },
  { term: '是非之非', def: '施加在是、非上的否定动作；仍属“非”一边（第 2 级）' },
  { term: '非是非非之是', def: '以“既否定是、又否定非”为内容的肯定立场（第 3 级）' },
  { term: '不非不不非、不是不不是', def: '心不起表态，也不刻意不起（第 4 级）' },
  { term: '绵 ／ 微', def: '连绵不断 ／ 细微难察' },
  { term: '表态楼梯', def: '本站的简明框架：每一级都是表态，直到心不起表态' },
  { term: '表诠 ／ 遮诠', def: '正面说“是什么” ／ 用否定说“不是什么”（宗密语）' },
  { term: '四不 ／ 两堕 ／ 两破', def: '开篇四句 ／ 第二句 ／ 第 5、6 句（本站的分块名）' },
  { term: '极性', def: '数学模型中表态的方向：+1 为是，−1 为非' }
]

const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return TERMS
  return TERMS.filter((t) => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q))
})
</script>

<template>
  <div class="gloss-wrap">
    <div class="gloss-bar">
      <input
        v-model="query"
        type="search"
        class="gloss-input"
        placeholder="筛选术语，例如：双非、遮诠、极性、第 4 级…"
        aria-label="筛选术语表"
      />
      <span class="gloss-count">{{ filtered.length }} / {{ TERMS.length }} 条</span>
    </div>

    <table class="gloss-table">
      <thead>
        <tr>
          <th style="width: 30%;">术语</th>
          <th>本站释义</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in filtered" :key="item.term">
          <td><strong>{{ item.term }}</strong></td>
          <td>{{ item.def }}</td>
        </tr>
        <tr v-if="filtered.length === 0">
          <td colspan="2" style="text-align: center; color: var(--nyn-faint);">未匹配到相关术语</td>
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
