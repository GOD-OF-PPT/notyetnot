<template>
  <figure class="flow-wrap" aria-label="表态楼梯流程图：实线循环在是非轴内，唯虚线指向第4级">
    <svg viewBox="0 0 580 580" role="img" aria-label="永嘉明其是非表态楼梯流程图">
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

      <!-- A: 心起一念 -->
      <rect x="220" y="10" width="170" height="40" rx="20" fill="var(--nyn-bg)" stroke="var(--nyn-hair-strong)" stroke-width="1.4" />
      <text x="305" y="36" text-anchor="middle" font-size="16" font-weight="600" fill="var(--nyn-ink)">心起一念</text>
      <line x1="305" y1="50" x2="305" y2="76" stroke="var(--nyn-muted)" stroke-width="1.6" marker-end="url(#fl-arr)" />

      <!-- B: 对 有、无 表态 -->
      <rect x="195" y="78" width="220" height="44" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-ink)" stroke-width="1.5" />
      <text x="305" y="106" text-anchor="middle" font-size="16" font-weight="600" fill="var(--nyn-ink)">对「有、无」表态</text>

      <!-- 分支到第1级 -->
      <path d="M 240 122 L 175 158" fill="none" stroke="var(--nyn-shi)" stroke-width="1.6" marker-end="url(#fl-arr)" />
      <text x="190" y="140" font-size="14" font-weight="600" fill="var(--nyn-shi)">肯定</text>

      <path d="M 370 122 L 435 158" fill="none" stroke="var(--nyn-fei)" stroke-width="1.6" marker-end="url(#fl-arr)" />
      <text x="415" y="140" font-size="14" font-weight="600" fill="var(--nyn-fei)">否定</text>

      <!-- C & D: 第1级 -->
      <rect x="58" y="160" width="234" height="48" rx="8" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi-border)" stroke-width="1.4" />
      <text x="175" y="190" text-anchor="middle" font-size="15" fill="var(--nyn-ink)">第 1 级 · 是有/是无 (+1)</text>

      <rect x="318" y="160" width="234" height="48" rx="8" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei-border)" stroke-width="1.4" />
      <text x="435" y="190" text-anchor="middle" font-size="15" fill="var(--nyn-ink)">第 1 级 · 非有/非无 (−1)</text>

      <!-- 汇聚到 G: 第2级 -->
      <path d="M 175 208 L 270 242" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 435 208 L 340 242" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="115" y="244" width="380" height="48" rx="8" fill="var(--nyn-fei-bg)" stroke="var(--nyn-fei)" stroke-width="1.5" />
      <text x="305" y="274" text-anchor="middle" font-size="15.5" font-weight="600" fill="var(--nyn-ink)">第 2 级 · 用四个「不」去破：是非之非 (−1)</text>

      <!-- 分支到两破 -->
      <path d="M 240 292 L 175 324" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 370 292 L 435 324" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="58" y="326" width="234" height="46" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-fei-border)" stroke-width="1.4" />
      <text x="175" y="355" text-anchor="middle" font-size="14.5" fill="var(--nyn-ink)">双非破两是 → 犹是非 (−1)</text>

      <rect x="318" y="326" width="234" height="46" rx="8" fill="var(--nyn-card)" stroke="var(--nyn-shi-border)" stroke-width="1.4" />
      <text x="435" y="355" text-anchor="middle" font-size="14.5" fill="var(--nyn-ink)">双非破两非 → 即是是 (+1)</text>

      <!-- 汇聚到 H: 第3级 -->
      <path d="M 175 372 L 270 404" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />
      <path d="M 435 372 L 340 404" fill="none" stroke="var(--nyn-muted)" stroke-width="1.5" marker-end="url(#fl-arr)" />

      <rect x="95" y="406" width="420" height="48" rx="8" fill="var(--nyn-shi-bg)" stroke="var(--nyn-shi)" stroke-width="1.5" />
      <text x="305" y="436" text-anchor="middle" font-size="15.5" font-weight="600" fill="var(--nyn-ink)">第 3 级 · 主张「既非是也非非」：非是非非之是 (+1)</text>

      <!-- 实线回环：再用一层否定去破？ -->
      <path d="M 95 430 L 22 430 L 22 100 L 188 100" fill="none" stroke="var(--nyn-shi)" stroke-width="2" marker-end="url(#fl-arr-shi)" />
      <rect x="6" y="218" width="32" height="150" rx="6" fill="var(--nyn-bg)" stroke="var(--nyn-shi-border)" stroke-width="1" />
      <text x="22" y="293" text-anchor="middle" font-size="14" font-weight="600" fill="var(--nyn-shi)" writing-mode="tb">再破一次仍入环</text>

      <!-- 唯一虚线到第4级 -->
      <line x1="305" y1="454" x2="305" y2="510" stroke="var(--nyn-bu)" stroke-width="1.8" stroke-dasharray="5 5" marker-end="url(#fl-arr-dash)" />
      <text x="318" y="488" font-size="14" fill="var(--nyn-muted)">神清虑静，心不起表态（虚线）</text>

      <!-- J: 第4级 -->
      <rect x="105" y="514" width="400" height="52" rx="26" fill="var(--nyn-bg)" stroke="var(--nyn-bu)" stroke-width="1.8" stroke-dasharray="6 4" />
      <text x="305" y="546" text-anchor="middle" font-size="16" font-weight="600" fill="var(--nyn-muted)">第 4 级 · 不非不不非、不是不不是 = 0</text>
    </svg>
    <figcaption class="flow-cap">
      实线是“用表态去处理表态”，走多少圈都还在左环里；通向第 4 级的只有一条<strong>虚线</strong>——它不是“破”出来的，而是心里不再起表态。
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
