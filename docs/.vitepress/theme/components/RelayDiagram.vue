<template>
  <div class="relay-wrap" aria-label="第③块与第⑤块只是未是接力结构">
    <div class="relay-row">
      <span class="rl-num">③</span>
      <div class="rl-pair">
        <span class="rl-clause">只是 <strong class="nyn-fei">是非之非</strong></span>
        <span class="rl-sep">，</span>
        <span class="rl-clause">未是 <strong class="nyn-shi">非是非非之是</strong></span>
      </div>
    </div>

    <div class="relay-bridge">
      <span class="rl-arrow">↓</span>
      <span>④ 两破（破是犹非、破非即是）说明怎么走到这里</span>
    </div>

    <div class="relay-row">
      <span class="rl-num">⑤</span>
      <div class="rl-pair">
        <span class="rl-clause">只是 <strong class="nyn-shi">非是非非之是</strong></span>
        <span class="rl-sep">，</span>
        <span class="rl-clause">未是 <strong class="nyn-bu-true">不非不不非、不是不不是</strong></span>
      </div>
    </div>

    <div class="relay-chain">
      中心词接力：
      <span class="nyn-fei">非</span>
      <span class="rl-ch-arr">→</span>
      <span class="nyn-shi">是</span>
      <span class="rl-ch-arr">→</span>
      <span class="nyn-bu-true">不</span>
    </div>
  </div>
</template>

<style scoped>
.relay-wrap {
  margin: 18px 0 24px;
  padding: 18px 16px;
  background: var(--nyn-surface);
  border: 1px solid var(--nyn-hair);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.relay-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 12px;
  background: var(--nyn-bg);
  border: 1px solid var(--nyn-hair);
  border-radius: 6px;
}

.rl-num {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--nyn-faint);
  flex-shrink: 0;
}

.rl-pair {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 2px;
  font-size: 15.5px;
  line-height: 1.8;
}

.rl-clause {
  white-space: nowrap;
}

.relay-bridge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--nyn-muted);
  padding: 2px 4px;
  text-align: center;
}

.rl-arrow {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
  color: var(--nyn-accent);
}

.relay-chain {
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px dashed var(--nyn-hair-strong);
  text-align: center;
  font-size: 13.5px;
  color: var(--nyn-muted);
}

.rl-ch-arr {
  margin: 0 8px;
  color: var(--nyn-faint);
  font-family: var(--vp-font-family-mono);
}

@media (max-width: 420px) {
  .relay-wrap {
    padding: 14px 12px;
  }
  .rl-pair {
    font-size: 14.5px;
  }
  .rl-clause {
    white-space: normal;
  }
}
</style>
