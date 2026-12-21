<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
</script>

<template>
  <figure
    class="flow-wrap"
    :aria-label="
      isEn
        ? 'Flowchart of the Staircase of Stance-Taking: solid loop inside polarity vs dashed path to Level 4'
        : '表态楼梯流程图：实线循环在是非轴内，唯虚线指向第4级'
    "
  >
    <svg
      viewBox="0 0 580 580"
      role="img"
      :aria-label="isEn ? 'Staircase of Stance-Taking Flowchart' : '永嘉明其是非表态楼梯流程图'"
    >
      <defs>
        <marker id="fl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-muted)" />
        </marker>
        <marker id="fl-arr-shi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-shi)" />
        </marker>
        <marker id="fl-arr-dash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-bu)" />
        </marker>
      </defs>

      <!-- A -->
      <rect x="210" y="10" width="190" height="40" rx="20" fill="var(--nyn-bg)" stroke="var(--nyn-hair-strong)" stroke-width="1.4" />
      <text x="305" y="36" text-anchor="middle" font-size="15.5" font-weight="600" fill="var(--nyn-ink)">
        {{ isEn ? 'A thought stirs' : '心起一念' }}
      </text>
      <line x1="305" y1="50" x2="305" y2="76" stroke="var(--nyn-muted)" stroke-width="1.6" marker-end="url(#fl-arr)" />

      <!-- B -->
      <rect x="170" y="78" width="270" height="44" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-ink)" stroke-width="1.5" />
      <text x="305" y="106" text-anchor="middle" font-size="15.5" font-weight="600" fill="var(--nyn-ink)">
        {{ isEn ? 'Stance on Being / Non-being' : '对「有、无」表态' }}
      </text>

      <!-- Branches -->
      <path d="M 235 122 L 175 158" fill="none" stroke="var(--nyn-shi)" stroke-width="1.6" marker-end="url(#fl-arr)" />
      <text x="186" y="139" text-anchor="end" font-size="14" font-weight="600" fill="var(--nyn-shi)">
        {{ isEn ? 'Affirm' : '肯定' }}
      </text>

      <path d="M 375 122 L 435 158" fill="none" stroke="var(--nyn-fei)" stroke-width="1.6" marker-end="url(#fl-arr)" />
      <text x="424" y="139" text-anchor="start" font-size="14" font-weight="600" fill="var(--nyn-fei)">
        {{ isEn ? 'Negate' : '否定' }}
      </text>

      <!-- Lv 1 -->
      <rect x="54" y="160" width="242" height="48" rx="8" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi-border)" stroke-width="1.4" />
      <text x="175" y="190" text-anchor="middle" font-size="14.5" fill="var(--nyn-ink)">
        {{ isEn ? 'Lv.1 · Affirm Yes/No (+1)' : '第 1 级 · 是有/是无 (+1)' }}
      </text>

      <rect x="314" y="160" width="242" height="48" rx="8" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei-border)" stroke-width="1.4" />
      <text x="435" y="190" text-anchor="middle" font-size="14.5" fill="var(--nyn-ink)">
        {{ isEn ? 'Lv.1 · Negate Yes/No (−1)' : '第 1 级 · 非有/非无 (−1)' }}
      </text>

      <!-- Lv 2 -->
      <path d="M 175 208 L 270 242" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 435 208 L 340 242" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="92" y="244" width="426" height="48" rx="8" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei)" stroke-width="1.5" />
      <text x="305" y="274" text-anchor="middle" font-size="15" font-weight="600" fill="var(--nyn-ink)">
        {{ isEn ? 'Lv.2 · Four “Nots”: Negation of Yes/No (−1)' : '第 2 级 · 用四个「不」去破：是非之非 (−1)' }}
      </text>

      <!-- Two Refutations -->
      <path d="M 240 292 L 175 324" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 370 292 L 435 324" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="54" y="326" width="242" height="46" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-fei-border)" stroke-width="1.4" />
      <text x="175" y="355" text-anchor="middle" font-size="14" fill="var(--nyn-ink)">
        {{ isEn ? 'Refute 2 Yes → Still No (−1)' : '双非破两是 → 犹是非 (−1)' }}
      </text>

      <rect x="314" y="326" width="242" height="46" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-shi-border)" stroke-width="1.4" />
      <text x="435" y="355" text-anchor="middle" font-size="14" fill="var(--nyn-ink)">
        {{ isEn ? 'Refute 2 No → Back to Yes (+1)' : '双非破两非 → 即是是 (+1)' }}
      </text>

      <!-- Lv 3 -->
      <path d="M 175 372 L 270 404" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 435 372 L 340 404" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="78" y="406" width="454" height="48" rx="8" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi)" stroke-width="1.5" />
      <text x="305" y="436" text-anchor="middle" font-size="15" font-weight="600" fill="var(--nyn-ink)">
        {{ isEn ? 'Lv.3 · Claim “Neither Yes Nor No” (+1)' : '第 3 级 · 主张「既非是也非非」：非是非非之是 (+1)' }}
      </text>

      <!-- Solid return loop -->
      <path d="M 78 430 L 22 430 L 22 100 L 164 100" fill="none" stroke="var(--nyn-shi)" stroke-width="2" marker-end="url(#fl-arr-shi)" />
      <rect x="6" y="210" width="32" height="166" rx="6" fill="var(--nyn-bg)" stroke="var(--nyn-shi-border)" stroke-width="1" />
      <text
        x="22"
        y="293"
        text-anchor="middle"
        dominant-baseline="central"
        font-size="13.5"
        font-weight="600"
        fill="var(--nyn-shi)"
        :writing-mode="isEn ? 'vertical-rl' : 'tb'"
      >
        {{ isEn ? 'Refute again → loop' : '再破一次仍入环' }}
      </text>

      <!-- Dashed exit to Lv 4 -->
      <line x1="305" y1="454" x2="305" y2="510" stroke="var(--nyn-bu)" stroke-width="1.8" stroke-dasharray="5 5" marker-end="url(#fl-arr-dash)" />
      <text x="316" y="488" font-size="13" fill="var(--nyn-muted)">
        {{ isEn ? 'Quiet mind, no stance arises (dashed)' : '神清虑静，心不起表态（虚线）' }}
      </text>

      <!-- Lv 4 -->
      <rect x="86" y="514" width="438" height="52" rx="26" fill="var(--nyn-bg)" stroke="var(--nyn-bu)" stroke-width="1.8" stroke-dasharray="6 4" />
      <text x="305" y="546" text-anchor="middle" font-size="15" font-weight="600" fill="var(--nyn-muted)">
        {{ isEn ? 'Lv.4 · Non-arising: 不非不不非、不是不不是 = 0' : '第 4 级 · 不非不不非、不是不不是 = 0' }}
      </text>
    </svg>

    <figcaption class="flow-cap" v-if="!isEn">
      实线是“用表态去处理表态”，走多少圈都还在左环里；通向第 4 级的只有一条<strong>虚线</strong>——它不是“破”出来的，而是心里不再起表态。
    </figcaption>
    <figcaption class="flow-cap" v-else>
      Solid arrows represent using a stance to treat another stance—no matter how many laps you run, you remain inside the loop. Only a <strong>dashed line</strong> leads to Level 4: not achieved by refutation, but by no stance arising in the mind.
    </figcaption>
  </figure>
</template>

<style scoped>
.flow-wrap {
  margin: 24px 0;
  padding: 20px 14px 16px;
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
}

.flow-wrap svg {
  width: 100%;
  max-width: 620px;
  height: auto;
  display: block;
  margin: 0 auto;
}

.flow-cap {
  margin-top: 12px;
  text-align: center;
  font-size: 13px;
  line-height: 1.75;
  color: var(--nyn-muted);
}

@media (max-width: 640px) {
  .flow-wrap {
    padding: 14px 6px 12px;
  }
}
</style>
