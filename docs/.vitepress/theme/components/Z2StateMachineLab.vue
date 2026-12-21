<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

type EdgeKey = '' | 's2f' | 'f2s' | 'loop-s' | 'loop-f' | 'bounce'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const polarity = ref<1 | -1>(1)
const sequence = ref<Array<1 | -1>>([1])
const lastEdge = ref<EdgeKey>('')
const isBounce = ref<boolean>(false)

const stepCount = computed(() => sequence.value.length - 1)

const wavePoints = computed(() => {
  const recent = sequence.value.slice(-11)
  const stepX = recent.length > 1 ? 304 / (recent.length - 1) : 0
  return recent.map((v, i) => ({
    x: Math.round(32 + i * stepX),
    y: v === 1 ? 16 : 56,
    v
  }))
})

const polylineAttr = computed(() => wavePoints.value.map((pt) => `${pt.x},${pt.y}`).join(' '))

const trailLabel = computed(() =>
  sequence.value
    .slice(-8)
    .map((v) => (v === 1 ? '+1' : '−1'))
    .join(' → ')
)

const noteText = computed(() => {
  if (isBounce.value) {
    return isEn.value
      ? 'Theorem 4 (Unspeakable · Bounced back to +1): Asserting “I am at 0” is an affirmative act (+1); the dashed red arc bounces you straight back to Affirm (+1).'
      : '定理 4（不可说 · 反弹回 +1）：说出“我处于 0”本身即是一次肯定主张，最外层动作为 +1，虚线弧将其直接弹回左侧「是 +1」节点！'
  }
  if (stepCount.value === 0) {
    return isEn.value
      ? 'Tap “Affirm ×(+1)” or “Negate ×(−1)” and watch the state machine and waveform: the trace crosses 0 repeatedly, yet never lands on 0.'
      : '点击「是 ×(+1)」或「非 ×(−1)」，观察左侧状态机与右侧振荡波形：折线会反复穿过 0 线，却永远不会停在 0 上。'
  }
  if (stepCount.value >= 5) {
    return isEn.value
      ? `Theorems 1–3 verified: after ${stepCount.value} steps, the state stays locked inside S = {+1, −1}. Oscillation has no limit and cannot cross the dashed boundary to 0.`
      : `定理 1–3 验证显现：已执行 ${stepCount.value} 步操作，状态始终封闭在左框 S = {+1, −1} 内，连续取反振荡无极限，无法跨越虚线进入 0。`
  }
  return isEn.value
    ? `State p_${stepCount.value} = ${polarity.value === 1 ? '+1 (Affirm)' : '−1 (Negate)'}. Notice Level 4 beyond the dashed boundary: no arrow leads to 0.`
    : `当前状态 p_${stepCount.value} = ${polarity.value === 1 ? '+1（堕是）' : '−1（堕非）'}。看看右侧虚线外的第 4 级：没有任何入边通向 0。`
})

function applyShi() {
  isBounce.value = false
  lastEdge.value = polarity.value === 1 ? 'loop-s' : 'loop-f'
  sequence.value.push(polarity.value)
}

function applyFei() {
  isBounce.value = false
  lastEdge.value = polarity.value === 1 ? 's2f' : 'f2s'
  polarity.value = polarity.value === 1 ? -1 : 1
  sequence.value.push(polarity.value)
}

function claimZero() {
  polarity.value = 1
  sequence.value.push(1)
  lastEdge.value = 'bounce'
  isBounce.value = true
}

function reset() {
  polarity.value = 1
  sequence.value = [1]
  lastEdge.value = ''
  isBounce.value = false
}
</script>

<template>
  <div
    class="z2-lab"
    :aria-label="isEn ? 'Interactive Z2 State Machine and Polarity Lab' : 'Z2 状态转移机与极性振荡交互实验室'"
  >
    <div class="z2-head">
      <div>
        <div class="z2-title">
          {{ isEn ? 'Interactive Z₂ State Machine & ±1 Polarity Lab' : '交互式 Z₂ 状态转移机 & ±1 极性实验室' }}
        </div>
        <div class="z2-sub">
          {{
            isEn
              ? 'Try reaching 0 outside the dashed boundary from the closed loop S = {+1, −1}'
              : '亲手尝试能否从闭环 S = {+1, −1} 走到虚线外的 0'
          }}
        </div>
      </div>
      <span class="z2-chip">{{ isEn ? 'S closed under × · 0 ∉ S' : 'S 对 × 封闭 · 0 ∉ S' }}</span>
    </div>

    <div class="z2-grid">
      <!-- 左：SVG Z2 状态转移图 -->
      <div class="z2-svg-box">
        <svg
          viewBox="0 0 500 248"
          role="img"
          :aria-label="
            isEn
              ? 'Z2 State Machine: Affirm +1 and Negate -1 loop, with isolated 0 outside dashed line'
              : 'Z2 状态机：是+1与非-1闭环，0在虚线隔离区外无入边'
          "
        >
          <defs>
            <marker id="z2-arr-idle" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-faint)" />
            </marker>
            <marker id="z2-arr-shi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-shi)" />
            </marker>
            <marker id="z2-arr-fei" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-fei)" />
            </marker>
          </defs>

          <!-- 左侧闭合群 S -->
          <rect
            x="6"
            y="10"
            width="320"
            height="224"
            rx="10"
            fill="var(--nyn-bg)"
            stroke="var(--nyn-hair-strong)"
            stroke-width="1.3"
          />
          <text x="18" y="34" font-size="13.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-muted)">
            {{ isEn ? 'Closed Group S = { +1, −1 }' : '闭合群 S = { +1, −1 }' }}
          </text>

          <!-- 翻转弧：是 -> 非 -->
          <path
            d="M 112 104 Q 166 64 220 104"
            fill="none"
            class="z2-edge"
            :stroke="lastEdge === 's2f' ? 'var(--nyn-fei)' : 'var(--nyn-faint)'"
            :stroke-width="lastEdge === 's2f' ? 3.2 : 1.8"
            :marker-end="lastEdge === 's2f' ? 'url(#z2-arr-fei)' : 'url(#z2-arr-idle)'"
          />
          <text x="166" y="75" text-anchor="middle" font-size="13" font-family="var(--vp-font-family-mono)" fill="var(--nyn-muted)">
            {{ isEn ? 'Neg ×(−1)' : '非 ×(−1)' }}
          </text>

          <!-- 翻转弧：非 -> 是 -->
          <path
            d="M 220 154 Q 166 196 112 154"
            fill="none"
            class="z2-edge"
            :stroke="lastEdge === 'f2s' ? 'var(--nyn-shi)' : 'var(--nyn-faint)'"
            :stroke-width="lastEdge === 'f2s' ? 3.2 : 1.8"
            :marker-end="lastEdge === 'f2s' ? 'url(#z2-arr-shi)' : 'url(#z2-arr-idle)'"
          />
          <text x="166" y="198" text-anchor="middle" font-size="13" font-family="var(--vp-font-family-mono)" fill="var(--nyn-muted)">
            {{ isEn ? 'Neg ×(−1)' : '非 ×(−1)' }}
          </text>

          <!-- 自环：是 (+1) -->
          <path
            d="M 54 102 C 20 62, 20 196, 54 156"
            fill="none"
            class="z2-edge"
            :stroke="lastEdge === 'loop-s' ? 'var(--nyn-shi)' : 'var(--nyn-faint)'"
            :stroke-width="lastEdge === 'loop-s' ? 3.2 : 1.7"
            :marker-end="lastEdge === 'loop-s' ? 'url(#z2-arr-shi)' : 'url(#z2-arr-idle)'"
          />
          <text x="52" y="60" text-anchor="middle" font-size="12.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-muted)">
            {{ isEn ? 'Aff ×(+1)' : '是 ×(+1)' }}
          </text>

          <!-- 自环：非 (+1) -->
          <path
            d="M 278 102 C 312 62, 312 196, 278 156"
            fill="none"
            class="z2-edge"
            :stroke="lastEdge === 'loop-f' ? 'var(--nyn-fei)' : 'var(--nyn-faint)'"
            :stroke-width="lastEdge === 'loop-f' ? 3.2 : 1.7"
            :marker-end="lastEdge === 'loop-f' ? 'url(#z2-arr-fei)' : 'url(#z2-arr-idle)'"
          />
          <text x="280" y="60" text-anchor="middle" font-size="12.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-muted)">
            {{ isEn ? 'Aff ×(+1)' : '是 ×(+1)' }}
          </text>

          <!-- 节点：是 (+1) -->
          <g>
            <circle
              cx="84"
              cy="129"
              r="34"
              :fill="polarity === 1 ? 'var(--nyn-shi-bg)' : 'var(--nyn-bg)'"
              stroke="var(--nyn-shi)"
              :stroke-width="polarity === 1 ? 3.4 : 1.6"
              class="z2-ring"
            />
            <text x="84" y="125" text-anchor="middle" :font-size="isEn ? 15 : 18" font-weight="700" fill="var(--nyn-shi)">
              {{ isEn ? 'Affirm' : '是' }}
            </text>
            <text x="84" y="146" text-anchor="middle" font-size="13.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-shi)">+1</text>
          </g>

          <!-- 节点：非 (-1) -->
          <g>
            <circle
              cx="248"
              cy="129"
              r="34"
              :fill="polarity === -1 ? 'var(--nyn-fei-bg)' : 'var(--nyn-bg)'"
              stroke="var(--nyn-fei)"
              :stroke-width="polarity === -1 ? 3.4 : 1.6"
              class="z2-ring"
            />
            <text x="248" y="125" text-anchor="middle" :font-size="isEn ? 15 : 18" font-weight="700" fill="var(--nyn-fei)">
              {{ isEn ? 'Negate' : '非' }}
            </text>
            <text x="248" y="146" text-anchor="middle" font-size="13.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-fei)">−1</text>
          </g>

          <!-- 虚线隔离边界 -->
          <line x1="342" y1="18" x2="342" y2="230" stroke="var(--nyn-hair-strong)" stroke-width="1.5" stroke-dasharray="5 5" />

          <!-- 右侧孤立节点：0 -->
          <g class="z2-zero-node" @click="claimZero">
            <circle
              cx="424"
              cy="126"
              r="42"
              fill="var(--nyn-bg)"
              stroke="var(--nyn-bu)"
              stroke-width="1.8"
              stroke-dasharray="5 4"
            />
            <text x="424" y="120" text-anchor="middle" font-size="14" font-weight="600" fill="var(--nyn-muted)">
              {{ isEn ? 'Level 4' : '不非不不非' }}
            </text>
            <text x="424" y="142" text-anchor="middle" font-size="13.5" font-family="var(--vp-font-family-mono)" fill="var(--nyn-bu)">0 ∉ S</text>
            <text x="424" y="192" text-anchor="middle" font-size="13" fill="var(--nyn-muted)">
              {{ isEn ? 'No incoming arrows' : '无箭头通向此处' }}
            </text>
          </g>

          <!-- 定理 4 红色虚线反弹弧 -->
          <path
            d="M 384 106 Q 242 8 100 94"
            fill="none"
            stroke="var(--nyn-shi)"
            stroke-width="2.6"
            stroke-dasharray="5 4"
            marker-end="url(#z2-arr-shi)"
            :opacity="isBounce ? 1 : 0"
            class="z2-edge"
          />
        </svg>
      </div>

      <!-- 右：操作台与实时振荡折线图 -->
      <div class="z2-controls">
        <div class="z2-status">
          <div>
            <div class="z2-kicker">CURRENT STATE</div>
            <div class="z2-val" :style="{ color: polarity === 1 ? 'var(--nyn-shi)' : 'var(--nyn-fei)' }">
              {{
                isEn
                  ? polarity === 1
                    ? '+1 · Affirm'
                    : '−1 · Negate'
                  : polarity === 1
                    ? '+1 · 堕是'
                    : '−1 · 堕非'
              }}
            </div>
          </div>
          <div class="z2-step">k = <strong>{{ stepCount }}</strong></div>
        </div>

        <div class="z2-btns">
          <button type="button" class="z2-btn is-shi" @click="applyShi">
            {{ isEn ? 'Affirm ×(+1)' : '是 · ×(+1)' }}
          </button>
          <button type="button" class="z2-btn is-fei" @click="applyFei">
            {{ isEn ? 'Negate ×(−1)' : '非 · ×(−1)' }}
          </button>
          <button type="button" class="z2-btn is-zero" @click="claimZero">
            {{ isEn ? 'Claim “I am at 0”' : '主张「我处于 0」' }}
          </button>
          <button type="button" class="z2-btn is-reset" @click="reset">
            {{ isEn ? 'Reset k = 0' : '重置 k = 0' }}
          </button>
        </div>

        <div class="z2-wave-box">
          <div class="z2-wave-head">
            <span>{{ isEn ? 'Oscillation p_k = (−1)^k p_0' : '振荡波形 p_k = (−1)^k p_0' }}</span>
            <span>{{ trailLabel }}</span>
          </div>
          <svg viewBox="0 0 360 72" width="100%" height="72" role="img" :aria-label="isEn ? 'Polarity oscillation chart' : '极性振荡折线图'">
            <line x1="26" y1="36" x2="348" y2="36" stroke="var(--nyn-hair-strong)" stroke-dasharray="3 3" stroke-width="1" />
            <text x="4" y="19" font-size="10" font-family="var(--vp-font-family-mono)" fill="var(--nyn-shi)">+1</text>
            <text x="11" y="39" font-size="10" font-family="var(--vp-font-family-mono)" fill="var(--nyn-faint)">0</text>
            <text x="4" y="61" font-size="10" font-family="var(--vp-font-family-mono)" fill="var(--nyn-fei)">−1</text>
            <polyline :points="polylineAttr" fill="none" stroke="var(--nyn-ink)" stroke-width="1.9" />
            <circle
              v-for="(pt, idx) in wavePoints"
              :key="idx"
              :cx="pt.x"
              :cy="pt.y"
              r="4"
              :fill="pt.v === 1 ? 'var(--nyn-shi)' : 'var(--nyn-fei)'"
            />
          </svg>
        </div>

        <div class="z2-note" :class="{ bounce: isBounce }" aria-live="polite">
          {{ noteText }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.z2-lab {
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  padding: 22px 24px;
  margin: 26px 0;
}

.z2-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--nyn-hair);
}

.z2-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--nyn-ink);
}

.z2-sub {
  font-size: 12.5px;
  color: var(--nyn-faint);
  margin-top: 2px;
}

.z2-chip {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  padding: 3px 10px;
  border-radius: 4px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  color: var(--nyn-muted);
}

.z2-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 20px;
  align-items: stretch;
}

.z2-svg-box {
  background: var(--nyn-card);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  align-items: center;
}

.z2-svg-box svg {
  width: 100%;
  height: auto;
  display: block;
}

.z2-edge,
.z2-ring {
  transition: all 0.2s ease;
}

.z2-zero-node {
  cursor: pointer;
}

.z2-controls {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.z2-status {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
}

.z2-kicker {
  font-family: var(--vp-font-family-mono);
  font-size: 10.5px;
  color: var(--nyn-faint);
  letter-spacing: 0.08em;
}

.z2-val {
  font-family: var(--vp-font-family-mono);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
}

.z2-step {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  color: var(--nyn-muted);
}

.z2-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.z2-btn {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  padding: 10px 8px;
  border-radius: 6px;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: opacity 0.15s ease, transform 0.1s ease;
}

.z2-btn:active {
  transform: scale(0.98);
}

.z2-btn.is-shi {
  background: var(--nyn-shi);
  color: #ffffff;
}

.z2-btn.is-fei {
  background: var(--nyn-fei);
  color: #ffffff;
}

.z2-btn.is-zero {
  background: var(--nyn-bg);
  color: var(--nyn-muted);
  border: 1.5px dashed var(--nyn-bu-border);
}

.z2-btn.is-reset {
  background: var(--nyn-bg);
  color: var(--nyn-faint);
  border-color: var(--nyn-hair-strong);
}

.z2-wave-box {
  background: var(--nyn-card);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
  padding: 10px 12px;
}

.z2-wave-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--nyn-faint);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.z2-note {
  padding: 11px 14px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.75;
  background: var(--nyn-fei-bg);
  border-left: 3px solid var(--nyn-fei);
  color: var(--nyn-ink);
}

.z2-note.bounce {
  background: var(--nyn-shi-bg);
  border-left-color: var(--nyn-shi);
}

@media (max-width: 820px) {
  .z2-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .z2-lab {
    padding: 16px 10px;
  }
  .z2-svg-box {
    padding: 6px;
  }
}

@media (max-width: 420px) {
  .z2-btn {
    font-size: 11px;
    padding: 10px 4px;
    white-space: nowrap;
  }
}
</style>
