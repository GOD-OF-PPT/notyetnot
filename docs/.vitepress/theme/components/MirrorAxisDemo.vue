<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const polarity = ref<1 | -1>(1)
const history = ref<Array<{ type: 'init' | 'shi' | 'fei' | 'zero'; val: 1 | -1 }>>([
  { type: 'init', val: 1 }
])
const risingToZero = ref<boolean>(false)
const zeroClaimed = ref<boolean>(false)
let bounceTimer: ReturnType<typeof setTimeout> | null = null

const dotX = computed(() => (risingToZero.value ? 260 : polarity.value === 1 ? 430 : 90))
const dotY = computed(() => (risingToZero.value ? 52 : 142))
const dotColor = computed(() =>
  risingToZero.value ? 'var(--nyn-bu)' : polarity.value === 1 ? 'var(--nyn-shi)' : 'var(--nyn-fei)'
)

const stepCount = computed(() => history.value.length - 1)

const message = computed(() => {
  if (zeroClaimed.value) {
    return isEn.value
      ? 'The moment “I am at 0” arises, the mirror ripples—dropping straight back to +1 (Theorem 4: Unspeakable). Claiming 0 is itself an affirmative stance.'
      : '念头才起“我处于 0”，镜面已生涟漪——立刻坠回 +1（定理 4 · 不可说）：宣称“我处于 0”本身就是一次肯定主张。'
  }
  if (stepCount.value === 0) {
    return isEn.value
      ? 'A single thought stirs and lands on +1 (Affirmation). Try reaching the dashed mirror at 0 using only Affirm and Negate.'
      : '心起一念，光点已落于 +1（堕是）。试着只用「是」与「非」进入上方那轮虚线圆镜。'
  }
  if (stepCount.value >= 5) {
    return isEn.value
      ? `After ${stepCount.value} steps, you remain on ${polarity.value === 1 ? '+1 (Affirmation)' : '−1 (Negation)'}. Theorems 1–3: the axis is closed under multiplication, and 0 lies outside it.`
      : `已在轴上往返 ${stepCount.value} 次，仍停在 ${polarity.value === 1 ? '+1（堕是）' : '−1（堕非）'}。定理 1–3：此轴对乘法封闭，0 在轴外，任何有限步或无穷步都不可达。`
  }
  return isEn.value
    ? `Currently at ${polarity.value === 1 ? '+1 (Affirmation)' : '−1 (Negation)'}. Negating always flips to the opposite pole; affirming stays in place.`
    : `当前落于 ${polarity.value === 1 ? '+1（堕是 · 肯定一边）' : '−1（堕非 · 否定一边）'}。取反必然转向对面，不取反则留在原地。`
})

const trailText = computed(() => {
  const recent = history.value.slice(-8).map((item) => {
    const v = item.val === 1 ? '+1' : '−1'
    if (item.type === 'init') return v
    if (item.type === 'shi') return isEn.value ? `Aff(${v})` : `是(${v})`
    if (item.type === 'fei') return isEn.value ? `Neg(${v})` : `非(${v})`
    return isEn.value ? 'Claim"0"→+1' : '主张“0”→+1'
  })
  const prefix = history.value.length > 8 ? '… → ' : ''
  return prefix + recent.join(' → ')
})

function doShi() {
  if (bounceTimer) clearTimeout(bounceTimer)
  risingToZero.value = false
  zeroClaimed.value = false
  history.value.push({ type: 'shi', val: polarity.value })
}

function doFei() {
  if (bounceTimer) clearTimeout(bounceTimer)
  risingToZero.value = false
  zeroClaimed.value = false
  polarity.value = polarity.value === 1 ? -1 : 1
  history.value.push({ type: 'fei', val: polarity.value })
}

function tryZero() {
  if (bounceTimer) clearTimeout(bounceTimer)
  polarity.value = 1
  zeroClaimed.value = true
  history.value.push({ type: 'zero', val: 1 })
  risingToZero.value = true
  bounceTimer = setTimeout(() => {
    risingToZero.value = false
  }, 340)
}

function reset() {
  if (bounceTimer) clearTimeout(bounceTimer)
  risingToZero.value = false
  zeroClaimed.value = false
  polarity.value = 1
  history.value = [{ type: 'init', val: 1 }]
}
</script>

<template>
  <div
    class="mirror-stage"
    :aria-label="isEn ? 'Horizontal Polarity Axis and Empty Mirror Demo' : '水平是非极性轴与虚空心镜交互演示'"
  >
    <div class="mirror-svg-wrap">
      <svg
        viewBox="0 0 520 194"
        role="img"
        :aria-label="isEn ? 'Horizontal polarity axis with suspended empty mirror at 0' : '水平是非轴与上方虚线心镜零点'"
      >
        <!-- 轴外虚空圆镜 0 -->
        <g class="mirror-zero" @click="tryZero" role="button" tabindex="0" @keydown.enter="tryZero">
          <circle
            cx="260"
            cy="52"
            r="36"
            fill="none"
            stroke="var(--nyn-bu)"
            stroke-width="1.4"
            stroke-dasharray="4 4"
          />
          <text x="260" y="48" text-anchor="middle" font-size="13" fill="var(--nyn-muted)">
            {{ isEn ? '0 · Mirror' : '0 · 心镜' }}
          </text>
          <text x="260" y="65" text-anchor="middle" font-size="11" fill="var(--nyn-faint)">
            {{ isEn ? 'Non-arising' : '不非不不非' }}
          </text>
        </g>

        <!-- 虚线断层 -->
        <line
          x1="260"
          y1="93"
          x2="260"
          y2="124"
          stroke="var(--nyn-hair-strong)"
          stroke-width="1"
          stroke-dasharray="2 4"
        />
        <text
          x="260"
          y="114"
          text-anchor="middle"
          font-size="11.5"
          fill="var(--nyn-faint)"
          font-family="var(--vp-font-family-mono)"
        >
          {{ isEn ? '0 ∉ S · Unreachable' : '0 ∉ S · 无路径可达' }}
        </text>

        <!-- 水平是非轴 -->
        <line x1="90" y1="142" x2="430" y2="142" stroke="var(--nyn-hair-strong)" stroke-width="1.6" />
        <circle cx="90" cy="142" r="5" fill="var(--nyn-bg)" stroke="var(--nyn-fei)" stroke-width="1.8" />
        <circle cx="430" cy="142" r="5" fill="var(--nyn-bg)" stroke="var(--nyn-shi)" stroke-width="1.8" />

        <text x="90" y="175" text-anchor="middle" font-size="13.5" fill="var(--nyn-fei)">
          {{ isEn ? 'Negate · −1' : '非 · −1（堕非）' }}
        </text>
        <text x="430" y="175" text-anchor="middle" font-size="13.5" fill="var(--nyn-shi)">
          {{ isEn ? 'Affirm · +1' : '是 · +1（堕是）' }}
        </text>

        <!-- 运动光点与涟漪 -->
        <circle
          :cx="dotX"
          :cy="dotY"
          r="19"
          fill="none"
          :stroke="dotColor"
          stroke-width="1.1"
          opacity="0.32"
          class="dot-move"
        />
        <circle :cx="dotX" :cy="dotY" r="8.5" :fill="dotColor" class="dot-move" />
      </svg>
    </div>

    <div class="mirror-controls">
      <button type="button" class="m-btn is-shi" @click="doShi">
        {{ isEn ? 'Affirm · 是 (× +1)' : '肯定 · 是 (× +1)' }}
      </button>
      <button type="button" class="m-btn is-fei" @click="doFei">
        {{ isEn ? 'Negate · 非 (× −1)' : '否定 · 非 (× −1)' }}
      </button>
      <button type="button" class="m-btn is-zero" @click="tryZero">
        {{ isEn ? '“I am at 0”' : '我处于 0' }}
      </button>
      <button type="button" class="m-btn is-reset" @click="reset">
        {{ isEn ? 'Reset' : '归零重看' }}
      </button>
    </div>

    <p class="mirror-msg" aria-live="polite">{{ message }}</p>
    <div class="mirror-trail">{{ isEn ? 'Trail: ' : '轨迹：' }}{{ trailText }}</div>
  </div>
</template>

<style scoped>
.mirror-stage {
  padding: 30px 20px 24px;
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  text-align: center;
  margin: 24px 0;
}

.mirror-svg-wrap {
  max-width: 540px;
  margin: 0 auto 20px;
}

.mirror-svg-wrap svg {
  width: 100%;
  height: auto;
  display: block;
}

.mirror-zero {
  cursor: pointer;
  outline: none;
}

.mirror-zero:hover circle,
.mirror-zero:focus-visible circle {
  stroke: var(--nyn-ink);
}

.dot-move {
  transition: cx 0.4s cubic-bezier(0.22, 1, 0.36, 1), cy 0.4s cubic-bezier(0.22, 1, 0.36, 1), fill 0.2s ease;
}

.mirror-controls {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.m-btn {
  font-family: var(--vp-font-family-base);
  font-size: 13.5px;
  letter-spacing: 0.04em;
  padding: 8px 16px;
  border-radius: 999px;
  cursor: pointer;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair-strong);
  color: var(--nyn-ink);
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.m-btn.is-shi {
  border-color: var(--nyn-shi-border);
  color: var(--nyn-shi);
}
.m-btn.is-shi:hover {
  background: var(--nyn-shi);
  color: #ffffff;
}

.m-btn.is-fei {
  border-color: var(--nyn-fei-border);
  color: var(--nyn-fei);
}
.m-btn.is-fei:hover {
  background: var(--nyn-fei);
  color: #ffffff;
}

.m-btn.is-zero {
  border-style: dashed;
  color: var(--nyn-muted);
}
.m-btn.is-zero:hover {
  border-color: var(--nyn-ink);
  color: var(--nyn-ink);
}

.m-btn.is-reset {
  border-color: transparent;
  background: transparent;
  color: var(--nyn-faint);
  font-size: 12.5px;
}
.m-btn.is-reset:hover {
  color: var(--nyn-ink);
}

.mirror-msg {
  max-width: 520px;
  margin: 0 auto;
  font-size: 14px;
  line-height: 1.85;
  color: var(--nyn-ink);
  min-height: 48px;
}

.mirror-trail {
  margin-top: 10px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--nyn-faint);
  word-break: break-word;
}
</style>
