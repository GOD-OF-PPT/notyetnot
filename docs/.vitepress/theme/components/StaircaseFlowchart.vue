<template>
  <figure class="flow-wrap" aria-label="表态楼梯流程图：实线循环在是非轴内，唯虚线指向第4级">
    <svg viewBox="0 0 680 560" role="img" aria-label="永嘉明其是非表态楼梯流程图">
      <defs>
        <marker id="fl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-muted)" />
        </marker>
        <marker id="fl-arr-dash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--nyn-bu)" />
        </marker>
      </defs>

      <!-- A: 心起一念 -->
      <rect x="260" y="14" width="160" height="38" rx="19" fill="var(--nyn-surface)" stroke="var(--nyn-hair-strong)" stroke-width="1.3" />
      <text x="340" y="38" text-anchor="middle" font-size="14" fill="var(--nyn-ink)">心起一念</text>
      <line x1="340" y1="52" x2="340" y2="78" stroke="var(--nyn-muted)" stroke-width="1.4" marker-end="url(#fl-arr)" />

      <!-- B: 对 有、无 表态 -->
      <rect x="230" y="80" width="220" height="40" rx="6" fill="var(--nyn-card)" stroke="var(--nyn-ink)" stroke-width="1.4" />
      <text x="340" y="105" text-anchor="middle" font-size="13.5" font-weight="600" fill="var(--nyn-ink)">对「有、无」表态</text>

      <!-- 分支到第1级 -->
      <path d="M 270 120 L 180 156" fill="none" stroke="var(--nyn-shi)" stroke-width="1.4" marker-end="url(#fl-arr)" />
      <text x="206" y="138" font-size="11.5" fill="var(--nyn-shi)">肯定</text>

      <path d="M 410 120 L 500 156" fill="none" stroke="var(--nyn-fei)" stroke-width="1.4" marker-end="url(#fl-arr)" />
      <text x="462" y="138" font-size="11.5" fill="var(--nyn-fei)">否定</text>

      <!-- C & D: 第1级 -->
      <rect x="58" y="158" width="244" height="44" rx="6" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi-border)" stroke-width="1.3" />
      <text x="180" y="185" text-anchor="middle" font-size="13" fill="var(--nyn-ink)">第 1 级 · 是有 / 是无：堕是 (+1)</text>

      <rect x="378" y="158" width="244" height="44" rx="6" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei-border)" stroke-width="1.3" />
      <text x="500" y="185" text-anchor="middle" font-size="13" fill="var(--nyn-ink)">第 1 级 · 非有 / 非无：堕非 (−1)</text>

      <!-- 汇聚到 G: 第2级 -->
      <path d="M 180 202 L 300 236" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />
      <path d="M 500 202 L 380 236" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />

      <rect x="170" y="238" width="340" height="44" rx="6" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei)" stroke-width="1.4" />
      <text x="340" y="265" text-anchor="middle" font-size="13.5" font-weight="600" fill="var(--nyn-ink)">第 2 级 · 用四个「不」去破：是非之非 (−1)</text>

      <!-- 分支到两破 -->
      <path d="M 270 282 L 180 314" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />
      <path d="M 410 282 L 500 314" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />

      <rect x="58" y="316" width="244" height="42" rx="6" fill="var(--nyn-card)" stroke="var(--nyn-fei-border)" stroke-width="1.3" />
      <text x="180" y="342" text-anchor="middle" font-size="12.5" fill="var(--nyn-ink)">双非破两是 → 犹是非 (−1)</text>

      <rect x="378" y="316" width="244" height="42" rx="6" fill="var(--nyn-card)" stroke="var(--nyn-shi-border)" stroke-width="1.3" />
      <text x="500" y="342" text-anchor="middle" font-size="12.5" fill="var(--nyn-ink)">双非破两非 → 即是是 (+1)</text>

      <!-- 汇聚到 H: 第3级 -->
      <path d="M 180 358 L 300 390" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />
      <path d="M 500 358 L 380 390" fill="none" stroke="var(--nyn-muted)" stroke-width="1.3" marker-end="url(#fl-arr)" />

      <rect x="148" y="392" width="384" height="44" rx="6" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi)" stroke-width="1.4" />
      <text x="340" y="419" text-anchor="middle" font-size="13.5" font-weight="600" fill="var(--nyn-ink)">第 3 级 · 主张「既非是，也非非」：非是非非之是 (+1)</text>

      <!-- 实线回环：再用一层否定去破？ -->
      <path d="M 148 414 L 28 414 L 28 100 L 224 100" fill="none" stroke="var(--nyn-shi)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <text x="38" y="254" font-size="11.5" fill="var(--nyn-shi)" writing-mode="tb">再破一次？又是一次表态，回到环里</text>

      <!-- 唯一虚线到第4级 -->
      <line x1="340" y1="436" x2="340" y2="492" stroke="var(--nyn-bu)" stroke-width="1.6" stroke-dasharray="5 5" marker-end="url(#fl-arr-dash)" />
      <text x="352" y="470" font-size="12" fill="var(--nyn-muted)">神清虑静，心不起表态（虚线）</text>

      <!-- J: 第4级 -->
      <rect x="164" y="496" width="352" height="48" rx="24" fill="var(--nyn-bg)" stroke="var(--nyn-bu)" stroke-width="1.6" stroke-dasharray="5 4" />
      <text x="340" y="525" text-anchor="middle" font-size="14" fill="var(--nyn-muted)">第 4 级 · 不非不不非、不是不不是 = 0</text>
    </svg>
    <figcaption class="flow-cap">
      实线是“用表态去处理表态”，走多少圈都还在左环里；通向第 4 级的只有一条<strong>虚线</strong>——它不是“破”出来的，而是心里不再起表态。
    </figcaption>
  </figure>
</template>

<style scoped>
.flow-wrap {
  margin: 24px 0;
  padding: 20px 18px 16px;
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
}

.flow-wrap svg {
  width: 100%;
  max-width: 680px;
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
</style>
