<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

interface PairEntry {
  id: number
  left: string
  leftEn: string
  leftTag: string
  leftTagEn: string
  right: string
  rightEn: string
  rightPol: '+1' | '−1'
  resultText: string
  resultTextEn: string
  resultPol: '+1' | '−1'
  formula: string
  kind: 'break-shi' | 'break-fei'
}

const PAIRS: PairEntry[] = [
  {
    id: 0,
    left: '心不是有',
    leftEn: '心不是有 · Not affirm being',
    leftTag: '双非 A₁',
    leftTagEn: '2×Neg A₁',
    right: '是有（堕是）',
    rightEn: '是有 · Affirm being',
    rightPol: '+1',
    resultText: '以双非破两是 → 非是 → 犹是非（仍在否定一边）',
    resultTextEn: 'Refuting affirmation → Negating Yes → Still Negation (−1)',
    resultPol: '−1',
    formula: '(−1) × (+1) = −1',
    kind: 'break-shi'
  },
  {
    id: 1,
    left: '心不是无',
    leftEn: '心不是无 · Not affirm non-being',
    leftTag: '双非 A₂',
    leftTagEn: '2×Neg A₂',
    right: '是无（堕是）',
    rightEn: '是无 · Affirm non-being',
    rightPol: '+1',
    resultText: '以双非破两是 → 非是 → 犹是非（仍在否定一边）',
    resultTextEn: 'Refuting affirmation → Negating Yes → Still Negation (−1)',
    resultPol: '−1',
    formula: '(−1) × (+1) = −1',
    kind: 'break-shi'
  },
  {
    id: 2,
    left: '心不非有',
    leftEn: '心不非有 · Not negate being',
    leftTag: '双非 B₁',
    leftTagEn: '2×Neg B₁',
    right: '非有（堕非）',
    rightEn: '非有 · Negate being',
    rightPol: '−1',
    resultText: '以双非破两非 → 非非 → 即是是（否定的否定回到肯定）',
    resultTextEn: 'Refuting negation → Negating No → Precisely Affirmation (+1)',
    resultPol: '+1',
    formula: '(−1) × (−1) = +1',
    kind: 'break-fei'
  },
  {
    id: 3,
    left: '心不非无',
    leftEn: '心不非无 · Not negate non-being',
    leftTag: '双非 B₂',
    leftTagEn: '2×Neg B₂',
    right: '非无（堕非）',
    rightEn: '非无 · Negate non-being',
    rightPol: '−1',
    resultText: '以双非破两非 → 非非 → 即是是（否定的否定回到肯定）',
    resultTextEn: 'Refuting negation → Negating No → Precisely Affirmation (+1)',
    resultPol: '+1',
    formula: '(−1) × (−1) = +1',
    kind: 'break-fei'
  }
]

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const activeMode = ref<'single' | 'group-shi' | 'group-fei'>('single')
const activeIdx = ref<number>(0)

function isLit(idx: number): boolean {
  if (activeMode.value === 'group-shi') return idx === 0 || idx === 1
  if (activeMode.value === 'group-fei') return idx === 2 || idx === 3
  return activeIdx.value === idx
}

function selectSingle(idx: number) {
  activeMode.value = 'single'
  activeIdx.value = idx
}

const currentSummary = computed(() => {
  if (activeMode.value === 'group-shi') {
    return {
      title: isEn.value
        ? 'Refuting the Two Affirmations → Still Negation (−1)'
        : '今以双非破两是，是破非是，犹是非',
      detail: isEn.value
        ? 'Using “not affirm being / non-being” (Double Negation) to refute “affirm being / non-being” (Two Affirmations) leaves you on the Negation side.'
        : '用「不是有、不是无」（双非）去破「是有、是无」（两是），推翻肯定后自己落在否定一边。',
      formula: '(−1) × (+1) = −1',
      isShi: false
    }
  }
  if (activeMode.value === 'group-fei') {
    return {
      title: isEn.value
        ? 'Refuting the Two Negations → Precisely Affirmation (+1)'
        : '又以双非破两非，非破非非，即是是',
      detail: isEn.value
        ? 'Using “not negate being / non-being” (Double Negation) to refute “negate being / non-being” (Two Negations) flips you right back into Affirmation.'
        : '用「不非有、不非无」（双非）去破「非有、非无」（两非），否定的否定正好弹回肯定一边。',
      formula: '(−1) × (−1) = +1',
      isShi: true
    }
  }
  const p = PAIRS[activeIdx.value]
  return {
    title: isEn.value
      ? `“${p.left}” ──refutes──▶ “${p.rightEn}”`
      : `「${p.left}」 ──破──▶ 「${p.right}」`,
    detail: isEn.value ? p.resultTextEn : p.resultText,
    formula: p.formula,
    isShi: p.resultPol === '+1'
  }
})
</script>

<template>
  <div class="pl-card" :aria-label="isEn ? 'Four Nots and Two Falls Pairing Diagram' : '四不与两堕配对连线演示'">
    <div class="pl-header">
      <div>
        <div class="pl-title">
          {{ isEn ? 'Four Nots (Blade) ↔ Two Falls (Target) Pairing' : '四不（刀）↔ 两堕（靶）配对连线' }}
        </div>
        <div class="pl-sub">
          {{
            isEn
              ? 'Hover or tap any item to see its exact target and polarity flip'
              : '悬停或点击左侧任意一句，查看它对应的靶项与翻转结果'
          }}
        </div>
      </div>
      <div class="pl-quick">
        <button
          type="button"
          class="nyn-pill"
          :class="{ active: activeMode === 'group-shi' }"
          @click="activeMode = 'group-shi'"
        >
          {{ isEn ? 'Refute 2 Affirmations (−1)' : '双非破两是 (−1)' }}
        </button>
        <button
          type="button"
          class="nyn-pill"
          :class="{ active: activeMode === 'group-fei' }"
          @click="activeMode = 'group-fei'"
        >
          {{ isEn ? 'Refute 2 Negations (+1)' : '双非破两非 (+1)' }}
        </button>
      </div>
    </div>

    <div class="pl-grid">
      <!-- 左列：四不（刀） -->
      <div class="pl-col">
        <div class="pl-col-label">
          {{ isEn ? '① Four Nots · Blade (Double Neg = −1)' : '① 四不 · 工具（双非 = −1）' }}
        </div>
        <button
          v-for="item in PAIRS"
          :key="'l-' + item.id"
          type="button"
          class="pl-node"
          :class="{
            'lit-fei': isLit(item.id) && item.kind === 'break-shi',
            'lit-shi': isLit(item.id) && item.kind === 'break-fei'
          }"
          @mouseenter="selectSingle(item.id)"
          @click="selectSingle(item.id)"
        >
          <span>{{ isEn ? item.leftEn : item.left }}</span>
          <small>{{ isEn ? item.leftTagEn : item.leftTag }}</small>
        </button>
      </div>

      <!-- 中列：SVG 贝塞尔连线 -->
      <svg class="pl-svg" viewBox="0 0 140 248" aria-hidden="true">
        <defs>
          <marker id="pl-arr-idle" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-hair-strong)" />
          </marker>
          <marker id="pl-arr-fei" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-fei)" />
          </marker>
          <marker id="pl-arr-shi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-shi)" />
          </marker>
        </defs>

        <g v-for="(y, idx) in [38, 98, 158, 218]" :key="idx">
          <path
            :d="`M 6 ${y} C 68 ${y}, 68 ${y}, 130 ${y}`"
            fill="none"
            class="pl-curve"
            :stroke="
              !isLit(idx)
                ? 'var(--nyn-hair-strong)'
                : idx < 2
                  ? 'var(--nyn-fei)'
                  : 'var(--nyn-shi)'
            "
            :stroke-width="isLit(idx) ? 2.8 : 1.4"
            :stroke-dasharray="idx < 2 ? 'none' : '5 3'"
            :marker-end="
              !isLit(idx)
                ? 'url(#pl-arr-idle)'
                : idx < 2
                  ? 'url(#pl-arr-fei)'
                  : 'url(#pl-arr-shi)'
            "
          />
          <text
            x="68"
            :y="y - 8"
            text-anchor="middle"
            font-size="11"
            :fill="
              !isLit(idx)
                ? 'var(--nyn-faint)'
                : idx < 2
                  ? 'var(--nyn-fei)'
                  : 'var(--nyn-shi)'
            "
          >
            {{ isEn ? 'refutes' : '破' }}
          </text>
        </g>
      </svg>

      <!-- 右列：两堕（靶） -->
      <div class="pl-col">
        <div class="pl-col-label">
          {{ isEn ? '② Two Falls · Target (Yes / No)' : '② 两堕 · 对象（两是 / 两非）' }}
        </div>
        <button
          v-for="item in PAIRS"
          :key="'r-' + item.id"
          type="button"
          class="pl-node"
          :class="{
            'lit-shi': isLit(item.id) && item.rightPol === '+1',
            'lit-fei': isLit(item.id) && item.rightPol === '−1'
          }"
          @mouseenter="selectSingle(item.id)"
          @click="selectSingle(item.id)"
        >
          <span>{{ isEn ? item.rightEn : item.right }}</span>
          <small>{{ item.rightPol }}</small>
        </button>
      </div>
    </div>

    <div
      class="pl-result"
      :class="currentSummary.isShi ? 'res-shi' : 'res-fei'"
      aria-live="polite"
    >
      <div>
        <div class="pl-res-title">{{ currentSummary.title }}</div>
        <div class="pl-res-detail">{{ currentSummary.detail }}</div>
      </div>
      <div class="pl-formula">{{ currentSummary.formula }}</div>
    </div>

    <p class="pl-footnote" v-if="!isEn">
      <strong>① 是刀，② 是靶，④ 是挥刀，⑤ 是发现刀也成了靶。</strong>
      原文亲口称「不是有、不是无」为<strong>双非</strong>，正是开篇“不”即“非”的直接证据。
    </p>
    <p class="pl-footnote" v-else>
      <strong>① is the blade, ② is the target, ④ is swinging the blade, and ⑤ is realizing the blade itself has become a target.</strong>
      Yongjia explicitly calls “not affirm being / non-being” <strong>Double Negation (双非)</strong>—direct textual proof that the opening “not” is disguised negation.
    </p>
  </div>
</template>

<style scoped>
.pl-card {
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  padding: 22px 24px;
  margin: 24px 0;
}

.pl-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--nyn-hair);
}

.pl-title {
  font-size: 15.5px;
  font-weight: 600;
  color: var(--nyn-ink);
}

.pl-sub {
  font-size: 12.5px;
  color: var(--nyn-faint);
  margin-top: 2px;
}

.pl-quick {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pl-grid {
  display: grid;
  grid-template-columns: 1fr 120px 1fr;
  align-items: center;
  gap: 8px;
}

.pl-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.pl-col-label {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--nyn-faint);
  margin-bottom: 2px;
}

.pl-node {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 11px 12px;
  border-radius: 6px;
  border: 1.5px solid var(--nyn-hair);
  background: var(--nyn-bg);
  color: var(--nyn-ink);
  font-family: var(--vp-font-family-base);
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.pl-node small {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--nyn-faint);
  white-space: nowrap;
}

.pl-node.lit-shi {
  border-color: var(--nyn-shi);
  background: var(--nyn-shi-bg);
}

.pl-node.lit-fei {
  border-color: var(--nyn-fei);
  background: var(--nyn-fei-bg);
}

.pl-svg {
  width: 100%;
  height: 248px;
  display: block;
  margin-top: 22px;
}

.pl-curve {
  transition: stroke 0.18s ease, stroke-width 0.18s ease;
}

.pl-result {
  margin-top: 18px;
  padding: 14px 18px;
  border-radius: 6px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-left: 3px solid var(--nyn-fei);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.pl-result.res-shi {
  border-left-color: var(--nyn-shi);
}

.pl-res-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--nyn-ink);
}

.pl-res-detail {
  font-size: 13px;
  color: var(--nyn-muted);
  margin-top: 2px;
}

.pl-formula {
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  font-weight: 700;
  color: var(--nyn-ink);
  white-space: nowrap;
}

.pl-footnote {
  margin: 14px 0 0;
  font-size: 13px;
  color: var(--nyn-muted);
  line-height: 1.75;
}

@media (max-width: 720px) {
  .pl-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .pl-svg {
    display: none;
  }
}
</style>
